import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

const AnalyticsChart = () => {
  const [scholarshipStats, setScholarshipStats] = useState([]);
  const [userStats, setUserStats] = useState([]);

  useEffect(() => {
    fetchScholarshipStats();
    fetchUserStats();
  }, []);

  
  const fetchScholarshipStats = async () => {
    try {
      const res = await fetch("https://scholarship-server-tan.vercel.app/applications");
      const apps = await res.json();

     
      const counts = {};
      apps.forEach((a) => {
        counts[a.scholarshipName] = (counts[a.scholarshipName] || 0) + 1;
      });

      const formatted = Object.keys(counts).map((name) => ({
        name,
        Applications: counts[name],
      }));

      setScholarshipStats(formatted);
    } catch (err) {
      console.error("Failed to load stats", err);
    }
  };

  
  const fetchUserStats = async () => {
    try {
      const res = await fetch("https://scholarship-server-tan.vercel.app/users");
      const users = await res.json();

      const counts = { user: 0, moderator: 0, admin: 0 };
      users.forEach((u) => {
        counts[u.role] = (counts[u.role] || 0) + 1;
      });

      const formatted = Object.keys(counts).map((role) => ({
        name: role,
        value: counts[role],
      }));

      setUserStats(formatted);
    } catch (err) {
      console.error("Failed to load user stats", err);
    }
  };

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h2 className="text-3xl font-bold text-teal-700 mb-6">📊 Admin Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        
        <div className="p-4 border rounded shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Applications per Scholarship</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scholarshipStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Applications" fill="#3db34b" />
            </BarChart>
          </ResponsiveContainer>
        </div>

       
        <div className="p-4 border rounded shadow-sm">
          <h3 className="text-xl font-semibold mb-4">User Role Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userStats}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {userStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsChart;
