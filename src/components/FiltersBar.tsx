"use client";

import {
  Box,
  Button,
  MenuItem,
  TextField,
  InputAdornment,
  IconButton,
  Divider,
} from "@mui/material";
import { Close, Add } from "@mui/icons-material";

export default function FiltersBar({
  type,
  query,
  setQuery,
  searchQuery,
  sort,
  setSort,
  order,
  setOrder,
  onReload,
  onImport,
  onCreate,
}: {
  type: "companies" | "persons";
  query: string;
  setQuery: (query: string) => void;
  searchQuery: (query?: string) => Promise<void>;
  sort: string;
  setSort: (sort: string) => void;
  order: string;
  setOrder: (order: string) => void;
  onReload: () => void;
  onImport: () => Promise<void>;
  onCreate: () => void;
}) {
  const sortOptions: { value: string; label: string }[] = getOptions();

  function getOptions(): { value: string; label: string }[] {
    if (type === "companies") {
      return [
        { value: "name", label: "Nom" },
        { value: "email", label: "Email" },
      ];
    } else {
      return [
        { value: "lastName", label: "Nom de famille" },
        { value: "firstName", label: "Prénom" },
        { value: "email", label: "Email" },
      ];
    }
  }

  function handleQuery(query: string): void {
    setQuery(query);
    if (query.length > 2 || query.length === 0) {
      console.log("searching with query:", query);
      searchQuery(query);
    }
  }

  function clearSearch(): void {
    setQuery("");
    searchQuery("");
  }

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
        alignItems: "center",
        mb: 2,
      }}
    >
      <TextField
        label="Recherche"
        value={query}
        onChange={(e) => handleQuery(e.target.value)}
        size="small"
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={"erease search"}
                  onClick={clearSearch}
                  edge="end"
                >
                  {query.length >= 1 && <Close />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      <Divider orientation="vertical" flexItem />
      <TextField
        label="Critère"
        select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        size="small"
      >
        {sortOptions.map((option: { value: string; label: string }) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Ordre"
        select
        value={order}
        onChange={(e) => setOrder(e.target.value)}
        size="small"
      >
        <MenuItem value="asc">Croissant</MenuItem>
        <MenuItem value="desc">Décroissant</MenuItem>
      </TextField>
      <Button variant="outlined" onClick={onReload}>
        Appliquer tri
      </Button>
      <Divider orientation="vertical" flexItem />
      <Button variant="contained" onClick={onImport}>
        Importer (FakerAPI)
      </Button>
      <Button
        color="success"
        startIcon={<Add />}
        variant="contained"
        onClick={onCreate}
      >
        Ajouter
      </Button>
    </Box>
  );
}
