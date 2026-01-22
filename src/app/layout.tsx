import React from "react";
import { CssBaseline } from "@mui/material";
import { AuthProvider } from "@/lib/auth";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          <CssBaseline />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
