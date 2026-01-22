"use client";

import {
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { Company } from "@/types/company";

export default function CompanyCardsGrid({
  companies,
  onOpen,
}: {
  companies: Company[];
  onOpen: (company: Company) => void;
}) {
  return (
    <Grid container spacing={2}>
      {companies.map((company) => (
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={company.id}>
          <Card sx={{ borderRadius: 3 }}>
            <CardActionArea onClick={() => onOpen(company)}>
              <CardContent>
                <Typography variant="h6" noWrap>
                  {company.name}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }} noWrap>
                  {company.email ?? "-"}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }} noWrap>
                  {company.country ?? "-"}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
