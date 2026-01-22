"use client";

import { useEffect, useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";

import AppShell from "@/components/AppShell";
import FiltersBar from "@/components/FiltersBar";
import PersonCardsGrid from "./persons/PersonCardsGrid";
import CompanyCardsGrid from "./companies/CompanyCardsGrid";
import EditPersonModal from "./persons/EditPersonModal";
import EditCompanyModal from "./companies/EditCompanyModal";
import CreateCompanyModal from "./companies/CreateCompanyModal";
import CreatePersonModal from "./persons/CreatePersonModal";
import PersonModal from "./persons/PersonModal";
import CompanyModal from "./companies/CompanyModal";
import DeleteCompanyModal from "./companies/DeleteCompanyModal";
import DeletePersonModal from "./persons/DeletePersonModal";

import { useAuth } from "@/lib/auth";
import { objectsApi } from "@/lib/api";
import { Company, CompanyDTO } from "@/types/company";
import { Person } from "@/types/person";

export default function HomePage() {
  const { session } = useAuth();
  const router = useRouter();
  const params = useSearchParams();

  const type = useMemo(
    () => (params.get("type") === "companies" ? "companies" : "persons"),
    [params]
  );

  const [companies, setCompanies] = useState<Company[]>([]);
  const [persons, setPersons] = useState<Person[]>([]);
  const [q, setQ] = useState<string>("");
  const [sort, setSort] = useState<string>(
    type === "companies" ? "name" : "lastName"
  );
  const [order, setOrder] = useState<string>("asc");

  const [companySelected, setCompanySelected] = useState<Company | null>(null);
  const [openCompanyDetails, setOpenCompanyDetails] = useState<boolean>(false);
  const [openCompanyEdit, setOpenCompanyEdit] = useState<boolean>(false);
  const [openCreateCompany, setOpenCreateCompany] = useState<boolean>(false);
  const [errorCreateCompany, setErrorCreateCompany] = useState<
    string | undefined
  >(undefined);
  const [deleteCompanyConfirm, setDeleteCompanyConfirm] =
    useState<boolean>(false);

  const [personSelected, setPersonSelected] = useState<Person | null>(null);
  const [openPersonDetails, setOpenPersonDetails] = useState<boolean>(false);
  const [openPersonEdit, setOpenPersonEdit] = useState<boolean>(false);
  const [openCreatePerson, setOpenCreatePerson] = useState<boolean>(false);
  const [errorCreatePerson, setErrorCreatePerson] = useState<
    string | undefined
  >(undefined);
  const [deletePersonConfirm, setDeletePersonConfirm] =
    useState<boolean>(false);

  useEffect(() => {
    if (!session) router.push("/login");
  }, [session, router]);

  useEffect(() => {
    setSort(type === "companies" ? "name" : "lastName");
    setOrder("asc");
    setQ("");
  }, [type]);

  useEffect(() => {
    if (session) {
      fetchCompanies();
      fetchPersons();
    }
  }, [session, type]);

  async function load(): Promise<void> {
    if (type === "companies") {
      await fetchCompanies();
    } else {
      await fetchPersons();
    }
  }

  async function searchQuery(query: string = ""): Promise<void> {
    if (type === "companies") {
      const { data }: { data: Company[] } = await objectsApi.get(
        "/api/companies",
        { params: { q: query, sort, order } }
      );
      setCompanies(data);
    } else {
      const { data }: { data: Person[] } = await objectsApi.get(
        "/api/persons",
        {
          params: { q: query, sort, order },
        }
      );
      setPersons(data);
    }
  }

  async function fetchCompanies(): Promise<void> {
    const { data }: { data: Company[] } = await objectsApi.get(
      "/api/companies",
      { params: { q, sort, order } }
    );
    setCompanies(data);
  }

  async function fetchPersons(): Promise<void> {
    const { data }: { data: Person[] } = await objectsApi.get("/api/persons", {
      params: { q, sort, order },
    });
    setPersons(data);
  }

  async function onImport(): Promise<void> {
    await objectsApi.post(`/api/import/${type}`);
    await load();
  }

  async function onCreate(): Promise<void> {
    if (type === "companies") {
      setOpenCreateCompany(true);
    } else {
      setOpenCreatePerson(true);
    }
  }

  async function createCompany(form: CompanyDTO): Promise<void> {
    const payload = { ...form };
    try {
      await objectsApi.post(`/api/companies`, payload);
    } catch (e: any) {
      setErrorCreateCompany(
        e?.response?.data?.detail ?? "Erreur création entreprise"
      );
      return;
    }
    await load();
    setOpenCreateCompany(false);
  }

  async function createPerson(form: Person): Promise<void> {
    const payload = { ...form };
    try {
      await objectsApi.post(`/api/persons`, payload);
    } catch (e: any) {
      setErrorCreatePerson(
        e?.response?.data?.detail ?? "Erreur création personne"
      );
      return;
    }
    await load();
    setOpenCreatePerson(false);
  }

  async function saveCompany(form: CompanyDTO): Promise<void> {
    const payload = { ...form };
    await objectsApi.put(`/api/companies/${companySelected!.id}`, payload);
    setOpenCompanyEdit(false);
    await load();
  }

  async function savePerson(form: Person): Promise<void> {
    const payload = { ...form };
    await objectsApi.put(`/api/persons/${personSelected!.id}`, payload);
    setOpenPersonEdit(false);
    await load();
  }

  async function deleteCompany(id: number): Promise<void> {
    await objectsApi.delete(`/api/companies/${id}`);
    await load();
  }

  async function deletePerson(id: number): Promise<void> {
    await objectsApi.delete(`/api/persons/${id}`);
    await load();
  }

  return (
    <AppShell>
      <Typography variant="h5" sx={{ mb: 2 }}>
        {type === "companies" ? "Entreprises" : "Personnes"}
      </Typography>

      <FiltersBar
        type={type}
        query={q}
        setQuery={setQ}
        searchQuery={searchQuery}
        sort={sort}
        setSort={setSort}
        order={order}
        setOrder={setOrder}
        onReload={load}
        onImport={onImport}
        onCreate={onCreate}
      />

      <Box sx={{ mb: 2 }}>
        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          Pensez à appliquer les filtres après modification.
        </Typography>
      </Box>

      {type === "companies" ? (
        <CompanyCardsGrid
          companies={companies}
          onOpen={(company: Company) => {
            setCompanySelected(company);
            setOpenCompanyDetails(true);
          }}
        />
      ) : (
        <PersonCardsGrid
          persons={persons}
          onOpen={(person: Person) => {
            setPersonSelected(person);
            setOpenPersonDetails(true);
          }}
        />
      )}

      <CompanyModal
        key={companySelected?.id}
        open={openCompanyDetails}
        onClose={() => setOpenCompanyDetails(false)}
        company={companySelected}
        onEdit={() => {
          setOpenCompanyEdit(true);
          setOpenCompanyDetails(false);
        }}
        onDelete={() => setDeleteCompanyConfirm(true)}
      />

      <EditCompanyModal
        key={companySelected?.id}
        open={openCompanyEdit}
        onClose={() => setOpenCompanyEdit(false)}
        company={companySelected}
        onSave={saveCompany}
      />

      <CreateCompanyModal
        open={openCreateCompany}
        onClose={() => setOpenCreateCompany(false)}
        onCreate={createCompany}
        error={errorCreateCompany}
      />

      <DeleteCompanyModal
        open={deleteCompanyConfirm}
        onClose={() => setDeleteCompanyConfirm(false)}
        companyId={companySelected?.id || null}
        companyName={companySelected?.name || null}
        onDelete={async () => {
          await deleteCompany(companySelected!.id);
          setDeleteCompanyConfirm(false);
          setOpenCompanyDetails(false);
        }}
      />

      <PersonModal
        key={personSelected?.id}
        open={openPersonDetails}
        onClose={() => setOpenPersonDetails(false)}
        person={personSelected}
        onEdit={() => {
          setOpenPersonEdit(true);
          setOpenPersonDetails(false);
        }}
        onDelete={() => setDeletePersonConfirm(true)}
      />

      <CreatePersonModal
        open={openCreatePerson}
        onClose={() => setOpenCreatePerson(false)}
        onCreate={createPerson}
        error={errorCreatePerson}
      />

      <EditPersonModal
        key={personSelected?.id}
        open={openPersonEdit}
        onClose={() => setOpenPersonEdit(false)}
        person={personSelected}
        onSave={savePerson}
      />

      <DeletePersonModal
        open={deletePersonConfirm}
        onClose={() => setDeletePersonConfirm(false)}
        personId={personSelected?.id || null}
        name={`${personSelected?.firstName} ${personSelected?.lastName}`}
        onDelete={async () => {
          await deletePerson(personSelected!.id);
          setDeletePersonConfirm(false);
          setOpenPersonDetails(false);
        }}
      />
    </AppShell>
  );
}
