"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { useAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login, register } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const errorMail: boolean =
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length != 0;
  const [password, setPassword] = useState<string>("");
  const errorPassword: boolean = password.length < 6 && password.length != 0;
  const valid: boolean =
    !errorMail && !errorPassword && email.length > 0 && password.length > 0;
  const [error, setError] = useState<string | null>(null);

  async function logUser(): Promise<void> {
    setError(null);
    try {
      await login(email, password);
      router.push("/?type=persons");
    } catch (e: any) {
      setError(e?.response?.data?.detail ?? "Erreur login");
    }
  }

  async function registerUser(): Promise<void> {
    setError(null);
    try {
      await register(email, password);
      await logUser();
    } catch (e: any) {
      setError(e?.response?.data?.detail ?? "Ereur à la création du compte");
    }
  }

  return (
    <Box
      sx={{ minHeight: "100vh", display: "grid", placeItems: "center", p: 2 }}
    >
      <Card sx={{ width: 420, borderRadius: 3 }}>
        <CardContent sx={{ display: "grid", gap: 2 }}>
          <Typography variant="h5">Connexion</Typography>
          <TextField
            label="Email"
            placeholder="demo@example.com"
            value={email}
            error={!!errorMail}
            helperText={
              errorMail && "Respectez le format email standard *@*.*"
            }
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Mot de passe"
            type="password"
            value={password}
            error={!!errorPassword}
            helperText={
              errorPassword && "Le mot de passe doit faire 6 caractères minimum"
            }
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <Typography color="error">{error}</Typography>}
          <Button variant="contained" disabled={!valid} onClick={logUser}>
            Se connecter
          </Button>
          <Button variant="outlined" disabled={!valid} onClick={registerUser}>
            Créer un compte
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
