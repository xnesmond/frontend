"use client";

import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Box,
  Select,
  MenuItem,
} from "@mui/material";
import { Gender, Person, PersonDTO } from "@/types/person";

export default function EditPersonModal({
  open,
  onClose,
  person,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  person: Person | null;
  onSave: (data: any) => void;
}) {
  const [form, setForm] = useState<PersonDTO>(
    person != null
      ? {
          firstName: person.firstName,
          lastName: person.lastName,
          email: person.email,
          gender: person.gender,
          phone: person.phone,
        }
      : {
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          gender: Gender.OTHER,
        }
  );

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

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Édition Personnes</DialogTitle>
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
            error={errorEmail}
            helperText={errorEmail ? "Email invalide" : ""}
            value={form["email"] ?? ""}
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
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button
          variant="contained"
          onClick={() => onSave(form)}
          disabled={!person || !valid}
        >
          Enregistrer modifications
        </Button>
      </DialogActions>
    </Dialog>
  );
}
