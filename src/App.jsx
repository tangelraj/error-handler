// src/App.jsx
import React from "react";
import withLoadingAndError from "./hoc/withLoadingAndError";
import UserList from "./components/UserList";

const fetchUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  return await response.json();
};

const UserListWithHandler = withLoadingAndError(UserList, fetchUsers);

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <UserListWithHandler />
    </div>
  );
}
