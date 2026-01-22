import axios from "axios";

export const authApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_AUTH_URL,
});

export const objectsApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_OBJECTS_URL,
});

export function setObjectsToken(token: string | null) {
  if (token) {
    objectsApi.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete objectsApi.defaults.headers.common["Authorization"];
  }
}
