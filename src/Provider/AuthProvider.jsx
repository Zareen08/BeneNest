import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import axios from "axios"; // use axios for JWT request
import { auth } from "../firebase/firebase.init";

const gProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const signInWithG = () => {
    setLoading(true);
    return signInWithPopup(auth, gProvider);
  };

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logOut = async () => {
    setLoading(true);
    localStorage.removeItem("bene_token"); // Remove JWT token on logout
    await signOut(auth);
    setUser(null);
    setLoading(false);
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser?.email) {
        try {
          const res = await fetch(
            `https://scholarship-server-tan.vercel.app/users/${currentUser.email}`
          );

          if (!res.ok) {
            throw new Error("Failed to fetch user data");
          }

          const dbUser = await res.json();

          setUser({
            email: currentUser.email,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL,
            uid: currentUser.uid,
            role: dbUser.role || "user",
          });

          // Request JWT token from backend by sending email
          const jwtRes = await axios.post(
            "https://scholarship-server-tan.vercel.app/jwt",
            { email: currentUser.email }
          );

          if (jwtRes.status === 200 && jwtRes.data?.token) {
            localStorage.setItem("bene_token", jwtRes.data.token);
          }
        } catch (err) {
          console.error("❌ Failed to fetch user or role or JWT:", err);

          // Fallback user data without role or JWT
          setUser({
            email: currentUser.email,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL,
            uid: currentUser.uid,
            role: "user",
          });
          localStorage.removeItem("bene_token");
        } finally {
          setLoading(false);
        }
      } else {
        setUser(null);
        localStorage.removeItem("bene_token"); 
        setLoading(false);
      }
    });

    return () => unSubscribe();
  }, []);

  const authInfo = {
    loading,
    user,
    createUser,
    signInUser,
    signInWithG,
    logOut,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
