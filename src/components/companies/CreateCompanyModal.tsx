"use client";

import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  Box,
} from "@mui/material";
import { CompanyDTO } from "@/types/company";

export default function CreateCompanyModal({
  open,
  onClose,
  onCreate,
  error,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (data: any) => Promise<void>;
  error?: string;
}) {
  const [form, setForm] = useState<CompanyDTO>({
    name: "",
    email: "",
    phone: "",
    country: "",
  });

  const errorEmail: boolean =
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && form.email.length != 0;
  const errorPhone: boolean =
    !/^[0-9+()\-\s]{6,20}$/.test(form.phone) && form.phone.length != 0;

  const valid: boolean =
    !errorEmail &&
    !errorPhone &&
    form.name.length > 0 &&
    form.email.length > 0 &&
    form.phone.length > 0 &&
    form.country.length > 0;

  function resetForm(): void {
    setForm({
      name: "",
      email: "",
      phone: "",
      country: "",
    });
  }

  function handleCreate(): void {
    onCreate(form).then(() => {
      resetForm();
      onClose();
    });
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Création d'une entreprise</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "grid", gap: 2, mt: 1 }}>
          <TextField
            key={"name"}
            label={"Nom"}
            required={true}
            value={form["name"] ?? ""}
            onChange={(e) => setForm({ ...form, ["name"]: e.target.value })}
          />
          <TextField
            key={"email"}
            label={"Email"}
            required={true}
            value={form["email"] ?? ""}
            error={errorEmail}
            helperText={errorEmail ? "Email invalide" : ""}
            onChange={(e) => setForm({ ...form, ["email"]: e.target.value })}
          />
          <TextField
            key={"phone"}
            label={"Téléphone"}
            required={true}
            value={form["phone"] ?? ""}
            error={errorPhone}
            helperText={errorPhone ? "Téléphone invalide" : ""}
            onChange={(e) => setForm({ ...form, ["phone"]: e.target.value })}
          />
          <TextField
            key={"country"}
            label={"Pays"}
            value={form["country"] ?? ""}
            required={true}
            onChange={(e) => setForm({ ...form, ["country"]: e.target.value })}
          />
          {error && <Typography color="error">{error}</Typography>}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button
          variant="contained"
          onClick={handleCreate}
          disabled={!valid}
        >
          Créer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
