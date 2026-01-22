import { Address } from "./address";

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
  OTHER = "OTHER",
}

export type Person = {
  id: number;
  firstName: string;
  lastName: string;
  gender: Gender;
  email: string;
  phone: string;
  address: Address;
};

export type PersonDTO = {
  firstName: string;
  lastName: string;
  gender: Gender;
  email: string;
  phone: string;
};
