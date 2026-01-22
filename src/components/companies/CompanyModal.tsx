"use client";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

import { Company } from "@/types/company";

export default function CompanyModal({
  open,
  onClose,
  company,
  onEdit,
  onDelete,
}: {
  open: boolean;
  onClose: () => void;
  company: Company | null;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Détails</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "grid", gap: 1 }}>
          <Box key={"name"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Entreprise"}
            </Typography>
            <Typography variant="body2">{company?.name}</Typography>
          </Box>
          <Box key={"email"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Email"}
            </Typography>
            <Typography variant="body2">{company?.email}</Typography>
          </Box>
          <Box key={"phone"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Téléphone"}
            </Typography>
            <Typography variant="body2">{company?.phone}</Typography>
          </Box>
          <Box key={"country"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Pays"}
            </Typography>
            <Typography variant="body2">{company?.country}</Typography>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Fermer</Button>
        <Button variant="contained" onClick={onEdit} disabled={!company}>
          Éditer
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={onDelete}
          disabled={!company}
        >
          Supprimer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
