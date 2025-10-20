// src/components/UserList.jsx
import React from "react";

const UserList = ({ data }) => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-center mb-6">User List</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {data.map((user) => (
          <div
            key={user.id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold text-blue-600">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
