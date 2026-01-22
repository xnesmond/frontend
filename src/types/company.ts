import { Address } from "./address";

export type Company = {
    id: number;
    name: string;
    email: string
    phone: string;
    country: string;
    addressIds: number[];
    addresses: Address [] | null;
}

export type CompanyDTO = {
    name: string;
    email: string;
    phone: string;
    country: string;
}