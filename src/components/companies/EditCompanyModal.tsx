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
} from "@mui/material";
import { Company, CompanyDTO } from "@/types/company";

export default function EditCompanyModal({
  open,
  onClose,
  company,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  company: Company | null;
  onSave: (data: any) => void;
}) {
  const [form, setForm] = useState<CompanyDTO>(
    company != null
      ? {
          name: company.name,
          email: company.email,
          phone: company.phone,
          country: company.country,
        }
      : {
          name: "",
          email: "",
          phone: "",
          country: "",
        }
  );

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

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Édition entreprise</DialogTitle>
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
            error={errorEmail}
            helperText={errorEmail ? "Email invalide" : ""}
            value={form["email"] ?? ""}
            onChange={(e) => setForm({ ...form, ["email"]: e.target.value })}
          />
          <TextField
            key={"phone"}
            label={"Téléphone"}
            required={true}
            error={errorPhone}
            helperText={errorPhone ? "Téléphone invalide" : ""}
            value={form["phone"] ?? ""}
            onChange={(e) => setForm({ ...form, ["phone"]: e.target.value })}
          />
          <TextField
            key={"country"}
            label={"Pays"}
            required={true}
            value={form["country"] ?? ""}
            onChange={(e) => setForm({ ...form, ["country"]: e.target.value })}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button
          variant="contained"
          onClick={() => onSave(form)}
          disabled={!company || !valid}
        >
          Enregistrer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
