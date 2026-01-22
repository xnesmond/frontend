"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

export default function DeleteCompanyModal({
  open,
  onClose,
  companyName,
  companyId,
  onDelete,
}: {
  open: boolean;
  onClose: () => void;
  companyName: string | null;
  companyId: number | null;
  onDelete: (id: number) => void;
}) {
  function handleDelete(): void {
    if (companyId !== null) {
      onDelete(companyId);
    }
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Supprimer l'entreprise</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Êtes-vous sûr de vouloir supprimer l'entreprise "{companyName}" ?
          Cette action est irréversible.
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
