"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Feed from "./components/Feed";
import Widgets from "./components/Widgets";

export default function Home() {
  return (
    <div className="flex min-h-screen max-w-7xl mx-auto">
      <Sidebar />
      <Feed />
      <Widgets />
    </div>
  );
}
