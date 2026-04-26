import axios from "axios";
import type { Vendor } from "../types/vendor";

const BASE_URL = "/sap/opu/odata/sap/ZVENDOR_ODATA_SRV";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true
});

let csrfToken = "";

export const fetchCSRFToken = async () => {
  const res = await api.get("/VendorSet?$format=json", {
    headers: { "x-csrf-token": "Fetch" }
  });

  csrfToken = res.headers["x-csrf-token"];
};

export const getVendors = async (): Promise<Vendor[]> => {
  const res = await api.get("/VendorSet?$format=json");
  return res.data.d.results;
};

// export const createVendor = async (data: Vendor) => {
//   if (!csrfToken) await fetchCSRFToken();

//   // Get existing vendors to generate unique VendorId
//   const existing = await getVendors();
//   const maxId = existing.reduce((max, v) => {
//     const id = parseInt(v.VendorId) || 0;
//     return id > max ? id : max;
//   }, 0);

//   const payload: Vendor = {
//     ...data,
//     VendorId: String(maxId + 1),
//   };

//   return api.post("/VendorSet", payload, {
//     headers: {
//       "x-csrf-token": csrfToken,
//       "Content-Type": "application/json",
//     },
//   });
// };

// export const createVendor = async (data: Vendor) => {
//   if (!csrfToken) await fetchCSRFToken();

//   const payload: Vendor = {
//     ...data,
//     VendorId: data.VendorId || String(Date.now()).slice(-8),
//   };

//   return api.post("/VendorSet", payload, {
//     headers: {
//       "x-csrf-token": csrfToken,
//       "Content-Type": "application/json",
//     },
//   });
// };

export const createVendor = async (data: Vendor) => {
  if (!csrfToken) await fetchCSRFToken();

  const existing = await getVendors();
  const maxId = existing.reduce((max, v) => {
    const id = parseInt(v.VendorId) || 0;
    return id > max ? id : max;
  }, 0);

  const payload: Vendor = {
    ...data,
    VendorId: String(maxId + 1),
  };

  return api.post("/VendorSet", payload, {
    headers: {
      "x-csrf-token": csrfToken,
      "Content-Type": "application/json",
    },
  });
};