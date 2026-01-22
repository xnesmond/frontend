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
import { Female, Male, } from "@mui/icons-material";

import { Gender, Person } from "@/types/person";

export default function PersonModal({
  open,
  onClose,
  person,
  onEdit,
  onDelete,
}: {
  open: boolean;
  onClose: () => void;
  person: Person | null;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Détails</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "grid", gap: 1 }}>
          <Box key={"firstname"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Prénom"}
            </Typography>
            <Typography variant="body2">{person?.firstName}</Typography>
          </Box>
          <Box key={"lastname"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Nom"}
            </Typography>
            <Typography variant="body2">{person?.lastName}</Typography>
          </Box>
          <Box key={"email"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Email"}
            </Typography>
            <Typography variant="body2">{person?.email}</Typography>
          </Box>
          <Box key={"phone"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Téléphone"}
            </Typography>
            <Typography variant="body2">{person?.phone}</Typography>
          </Box>
          <Box key={"gender"}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {"Genre"}
            </Typography>
            <Typography
              variant="body2"
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              {person?.gender === Gender.MALE && <Male />}
              {person?.gender === Gender.FEMALE && <Female />}
              {person?.gender === Gender.OTHER && "non précisé"}
            </Typography>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Fermer</Button>
        <Button variant="contained" onClick={onEdit} disabled={!person}>
          Éditer
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={onDelete}
          disabled={!person}
        >
          Supprimer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
