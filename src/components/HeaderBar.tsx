"use client";

import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function HeaderBar() {
  const { session, logout } = useAuth();
  const router = useRouter();

  return (
    <AppBar position="static" elevation={1}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">Objects Manager</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography variant="body2">
            {session ? `Connecté : ${session.email}` : "Non connecté"}
          </Typography>
          {session ? (
            <Button color="inherit" onClick={() => { logout(); router.push("/login"); }}>
              Déconnexion
            </Button>
          ) : (
            <Button color="inherit" onClick={() => router.push("/login")}>
              Connexion
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
