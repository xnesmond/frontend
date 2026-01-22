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
  Select,
  MenuItem,
} from "@mui/material";
import { PersonDTO, Gender } from "@/types/person";

export default function CreatePersonModal({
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
  const [form, setForm] = useState<PersonDTO>({
    firstName: "",
    lastName: "",
    gender: Gender.OTHER,
    email: "",
    phone: "",
  });

  const errorEmail: boolean =
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && form.email.length != 0;
  const errorPhone: boolean =
    !/^[0-9+()\-\s]{6,20}$/.test(form.phone) && form.phone.length != 0;

  const valid: boolean =
    !errorEmail &&
    !errorPhone &&
    form.firstName.length > 0 &&
    form.lastName.length > 0 &&
    form.email.length > 0 &&
    form.phone.length > 0;

  function resetForm(): void {
    setForm({
      firstName: "",
      lastName: "",
      gender: Gender.OTHER,
      email: "",
      phone: "",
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
      <DialogTitle>Création d'une personne</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "grid", gap: 2, mt: 1 }}>
          <TextField
            key={"firstName"}
            label={"Prénom"}
            required={true}
            value={form["firstName"] ?? ""}
            onChange={(e) =>
              setForm({ ...form, ["firstName"]: e.target.value })
            }
          />
          <TextField
            key={"lastName"}
            label={"Nom"}
            required={true}
            value={form["lastName"] ?? ""}
            onChange={(e) => setForm({ ...form, ["lastName"]: e.target.value })}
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
          <Select
            value={form.gender}
            required={true}
            label="Genre"
            onChange={(e) => setForm({ ...form, ["gender"]: e.target.value })}
          >
            <MenuItem value={Gender.MALE}>Homme</MenuItem>
            <MenuItem value={Gender.FEMALE}>Femme</MenuItem>
            <MenuItem value={Gender.OTHER}>Autre</MenuItem>
          </Select>
          {error && <Typography color="error">{error}</Typography>}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button onClick={handleCreate} disabled={!valid} variant="contained">
          Créer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
