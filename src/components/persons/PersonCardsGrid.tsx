"use client";

import {
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { Person } from "@/types/person";

export default function PersonCardsGrid({
  persons,
  onOpen,
}: {
  persons: Person[];
  onOpen: (person: Person) => void;
}) {
  return (
    <Grid container spacing={2}>
      {persons.map((person) => (
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={person.id}>
          <Card sx={{ borderRadius: 3 }}>
            <CardActionArea onClick={() => onOpen(person)}>
              <CardContent>
                <Typography variant="h6" noWrap>
                  {`${person.firstName} ${person.lastName}`}
                </Typography>
                <Typography variant="body2" sx={{ opacpersony: 0.8 }} noWrap>
                  {person.email ?? "-"}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
