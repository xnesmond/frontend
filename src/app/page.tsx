import { Suspense } from "react";
import { Box, CircularProgress } from "@mui/material";
import HomeClient from "@/components/HomeClient";

export default function Page() {
  return (
    <Suspense
      fallback={
        <Box sx={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
          <CircularProgress />
        </Box>
      }
    >
      <HomeClient />
    </Suspense>
  );
}
