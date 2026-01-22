"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

export default function DeletePersonModal({
  open,
  onClose,
  name,
  personId,
  onDelete,
}: {
  open: boolean;
  onClose: () => void;
  name: string | null;
  personId: number | null;
  onDelete: (id: number) => void;
}) {
  function handleDelete(): void {
    if (personId !== null) {
      onDelete(personId);
    }
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Supprimer la personne</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Êtes-vous sûr de vouloir supprimer "{name}" ? Cette action est
          irréversible.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button variant="contained" color="error" onClick={handleDelete}>
          Supprimer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
