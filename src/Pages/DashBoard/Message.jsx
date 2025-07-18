import React, { useEffect, useState } from "react";
import { FiMail, FiUser, FiMessageSquare } from "react-icons/fi";
import { FaRegNewspaper } from "react-icons/fa";

const Message = () => {
  const [messages, setMessages] = useState([]);
  const [newsletter, setNewsletter] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [loadingNewsletter, setLoadingNewsletter] = useState(true);

 
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch("https://scholarship-server-tan.vercel.app/contacts");
        const data = await res.json();
        setMessages(data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      } finally {
        setLoadingMessages(false);
      }
    };
    fetchMessages();
  }, []);

  
  useEffect(() => {
    const fetchNewsletter = async () => {
      try {
        const res = await fetch("https://scholarship-server-tan.vercel.app/newsletter");
        const data = await res.json();
        setNewsletter(data);
      } catch (error) {
        console.error("Error fetching newsletter emails:", error);
      } finally {
        setLoadingNewsletter(false);
      }
    };
    fetchNewsletter();
  }, []);

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 space-y-16">
     
      <div>
        <h1 className="text-3xl font-bold mb-6 text-teal-700">Messages</h1>
        <p className="text-gray-600 mb-8">
          Here are all the messages sent from the contact page.
        </p>

        {loadingMessages ? (
          <p className="text-gray-500">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="text-gray-500">No messages found.</p>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg._id || msg.id}
                className="bg-white shadow-md rounded-xl p-4 border-l-4 border-teal-600"
              >
                <div className="flex items-center gap-2 mb-2">
                  <FiUser className="text-teal-600" />
                  <span className="font-medium text-gray-800">{msg.name}</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <FiMail className="text-teal-600" />
                  <span className="text-gray-600">{msg.email}</span>
                </div>
                <div className="flex items-start gap-2">
                  <FiMessageSquare className="text-teal-600 mt-1" />
                  <p className="text-gray-700 whitespace-pre-wrap">{msg.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    
      <div>
        <h2 className="text-3xl font-bold mb-6 text-teal-700 flex items-center gap-2">
          <FaRegNewspaper className="text-teal-600" /> Newsletter Subscribers
        </h2>
        <p className="text-gray-600 mb-8">
          Below is the list of email addresses subscribed to our newsletter.
        </p>

        {loadingNewsletter ? (
          <p className="text-gray-500">Loading subscribers...</p>
        ) : newsletter.length === 0 ? (
          <p className="text-gray-500">No newsletter subscribers found.</p>
        ) : (
          <div className="bg-white shadow-md rounded-xl p-6">
            <ul className="list-disc list-inside space-y-2">
              {newsletter.map((item) => (
                <li key={item._id || item.id} className="text-gray-800">
                  {item.email}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;
