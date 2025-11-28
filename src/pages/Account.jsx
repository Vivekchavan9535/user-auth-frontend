import { useContext } from "react";
import userContext from "../context/userContext";

export default function Account() {
  const { user } = useContext(userContext);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-lg font-medium text-gray-600 animate-pulse">
          Loading account details...
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          Account Details
        </h1>
        <div className="space-y-4 text-gray-700">
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Username</span>
            <span>{user.username}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Email</span>
            <span>{user.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Role</span>
            <span className="capitalize">{user.role}</span>
          </div>
        </div>
        <button className="mt-8 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
          Edit Profile
        </button>
      </div>
    </div>
  );
}
