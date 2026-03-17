import React from "react";

export default function Login() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="bg-white p-8 rounded shadow-md w-80">

        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border p-2 mb-3 rounded"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full border p-2 mb-3 rounded"
        />

        <button 
        className="w-full bg-blue-600 text-white p-2 rounded">
          Login
        </button>

        <p className="text-center mt-3 text-sm">
          Don't have account? <span className="text-blue-600 cursor-pointer">Sign Up</span>
        </p>

      </div>

    </div>
  );
}