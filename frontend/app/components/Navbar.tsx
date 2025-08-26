"use client"

import * as React from "react";
import {UserButton} from "@clerk/nextjs";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-transparent text-white flex items-center justify-between p-4 border-2 border-red-400 rounded-lg">
        <div>
            <h1>Blog Application</h1>
        </div>
        <div>
            <UserButton />
        </div>
    </nav>
  );
}
export default Navbar;