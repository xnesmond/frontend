"use client";

import React from "react";
import { Box } from "@mui/material";
import HeaderBar from "./HeaderBar";
import SideNav from "./SideNav";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ minHeight: "100vh", display: "grid", gridTemplateRows: "64px 1fr" }}>
      <HeaderBar />
      <Box sx={{ display: "grid", gridTemplateColumns: "260px 1fr" }}>
        <SideNav />
        <Box sx={{ p: 2 }}>{children}</Box>
      </Box>
    </Box>
  );
}
