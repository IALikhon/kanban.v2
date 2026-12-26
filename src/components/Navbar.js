'use client'
import Link from "next/link";
import React from "react";

export default function Navbar() {

    const logOut = () => {
        console.log('object')
    }
  return (
    <nav className="border-b">
      <div className="m-2 flex justify-end">
        <Link
          href={"/sign-in"}
          className="p-2 mr-2 bg-blue-600 hover:bg-blue-500 rounded-md"
        >
          Sign In
        </Link>
        <Link
          href={"/sign-up"}
          className="p-2 mr-2 bg-green-600 hover:bg-green-500 rounded-md"
        >
          Sign Up
        </Link>

        {/* Log Out */}

        <button
        onClick={logOut}
        className="p-2 mr-2 bg-red-600 hover:bg-red-500 rounded-md">
          Log Out
        </button>
      </div>
    </nav>
  );
}
