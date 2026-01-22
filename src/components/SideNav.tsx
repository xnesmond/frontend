"use client";

import Link from "next/link";
import { Box, List, ListItemButton, ListItemText } from "@mui/material";
import { useSearchParams } from "next/navigation";

export default function SideNav() {
  const params = useSearchParams();
  const type = params.get("type") ?? "persons";

  return (
    <Box sx={{ borderRight: "1px solid rgba(0,0,0,0.12)", p: 1 }}>
      <List>
        <ListItemButton component={Link} href="/?type=persons" selected={type === "persons"}>
          <ListItemText primary="Personnes" />
        </ListItemButton>
        <ListItemButton component={Link} href="/?type=companies" selected={type === "companies"}>
          <ListItemText primary="Entreprises" />
        </ListItemButton>
      </List>
    </Box>
  );
}
