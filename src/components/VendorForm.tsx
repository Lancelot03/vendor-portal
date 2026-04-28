// import { useState } from "react";
// import { createVendor } from "../services/api";
// import type { Vendor } from "../types/vendor";

// const emptyForm: Vendor = {
//   VendorId: "",
//   VendorName: "",
//   Email: "",
//   PhoneNumber: "",
//   GstNumber: "",
//   PanNumber: "",
//   CompanyCode: "",
//   Address: "",
//   Status: "",
// };

// function VendorForm() {
//   const [form, setForm] = useState<Vendor>(emptyForm);
//   const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

//   const set = (field: keyof Vendor) => (e: React.ChangeEvent<HTMLInputElement>) =>
//     setForm((prev) => ({ ...prev, [field]: e.target.value }));

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setStatus("loading");
//     try {
//       await createVendor(form);
//       setStatus("success");
//       setForm(emptyForm);
//       setTimeout(() => setStatus("idle"), 3000);
//     } catch {
//       setStatus("error");
//       setTimeout(() => setStatus("idle"), 3000);
//     }
//   };

//   const fields: { label: string; field: keyof Vendor; type?: string }[] = [
//     //{ label: "Vendor ID", field: "VendorId" },
//     { label: "Vendor Name", field: "VendorName" },
//     { label: "Email", field: "Email", type: "email" },
//     { label: "Phone Number", field: "PhoneNumber" },
//     { label: "GST Number", field: "GstNumber" },
//     { label: "PAN Number", field: "PanNumber" },
//     { label: "Company Code", field: "CompanyCode" },
//     { label: "Address", field: "Address" },
//     { label: "Status", field: "Status" },
//   ];

//   return (
//     <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
//       <div className="mb-6">
//         <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">New Entry</span>
//         <h2 className="text-2xl font-bold text-slate-100 mt-1">Register Vendor</h2>
//       </div>

//       <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         {fields.map(({ label, field, type }) => (
//           <input
//             key={field}
//             type={type ?? "text"}
//             placeholder={label}
//             value={form[field]}
//             onChange={set(field)}
//             className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
//           />
//         ))}

//         <div className="sm:col-span-2">
//           <button
//             type="submit"
//             disabled={status === "loading"}
//             className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-800 disabled:cursor-not-allowed text-slate-950 font-bold px-10 py-3 rounded-lg transition-colors"
//           >
//             {status === "loading" ? "Saving..." : "Submit"}
//           </button>

//           {status === "success" && (
//             <p className="mt-3 text-emerald-400 text-sm">✓ Vendor registered successfully.</p>
//           )}
//           {status === "error" && (
//             <p className="mt-3 text-red-400 text-sm">✗ Something went wrong. Please try again.</p>
//           )}
//         </div>
//       </form>
//     </section>
//   );
// }

// export default VendorForm;

//=======================


// import { useState } from "react";
// import { createVendor } from "../services/api";
// import type { Vendor } from "../types/vendor";

// const emptyForm: Vendor = {
//   VendorId: "",
//   VendorName: "",
//   Email: "",
//   PhoneNumber: "",
//   GstNumber: "",
//   PanNumber: "",
//   CompanyCode: "",
//   Address: "",
//   Status: "",
// };

// const inputStyle = {
//   background: "#0d1117",
//   border: "1px solid rgba(255,255,255,0.08)",
//   borderRadius: "8px",
//   padding: "11px 14px",
//   fontSize: "14px",
//   color: "#e6edf3",
//   fontFamily: "'DM Sans', sans-serif",
//   outline: "none",
//   width: "100%",
//   transition: "border-color 0.15s",
// };

// const labelStyle = {
//   fontSize: "12px",
//   fontWeight: 500,
//   color: "#8b949e",
//   marginBottom: "6px",
//   display: "block",
// };

// function FormInput({
//   label,
//   type = "text",
//   placeholder,
//   value,
//   onChange,
// }: {
//   label: string;
//   type?: string;
//   placeholder?: string;
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
// }) {
//   const [focused, setFocused] = useState(false);
//   return (
//     <div>
//       <label style={labelStyle}>{label}</label>
//       <input
//         type={type}
//         placeholder={placeholder ?? label}
//         value={value}
//         onChange={onChange}
//         onFocus={() => setFocused(true)}
//         onBlur={() => setFocused(false)}
//         style={{
//           ...inputStyle,
//           borderColor: focused ? "#2dba87" : "rgba(255,255,255,0.08)",
//           boxShadow: focused ? "0 0 0 3px rgba(45,186,135,0.1)" : "none",
//         }}
//       />
//     </div>
//   );
// }

// function FormSelect({
//   label,
//   value,
//   onChange,
// }: {
//   label: string;
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
// }) {
//   const [focused, setFocused] = useState(false);
//   return (
//     <div>
//       <label style={labelStyle}>{label}</label>
//       <select
//         value={value}
//         onChange={onChange}
//         onFocus={() => setFocused(true)}
//         onBlur={() => setFocused(false)}
//         style={{
//           ...inputStyle,
//           borderColor: focused ? "#2dba87" : "rgba(255,255,255,0.08)",
//           boxShadow: focused ? "0 0 0 3px rgba(45,186,135,0.1)" : "none",
//           cursor: "pointer",
//           appearance: "none",
//           backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238b949e' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
//           backgroundRepeat: "no-repeat",
//           backgroundPosition: "right 14px center",
//           paddingRight: "36px",
//         }}
//       >
//         <option value="">Select status...</option>
//         <option value="Active">Active</option>
//         <option value="Pending">Pending Review</option>
//         <option value="Inactive">Inactive</option>
//       </select>
//     </div>
//   );
// }

// function SectionLabel({ children }: { children: React.ReactNode }) {
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", marginTop: "28px" }}>
//       <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8b949e" }}>
//         {children}
//       </span>
//       <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
//     </div>
//   );
// }

// function VendorForm() {
//   const [form, setForm] = useState<Vendor>(emptyForm);
//   const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

//   const set = (field: keyof Vendor) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
//     setForm((prev) => ({ ...prev, [field]: e.target.value }));

//   const handleSubmit = async () => {
//     setStatus("loading");
//     try {
//       await createVendor(form);
//       setStatus("success");
//       setForm(emptyForm);
//       setTimeout(() => setStatus("idle"), 3000);
//     } catch {
//       setStatus("error");
//       setTimeout(() => setStatus("idle"), 3000);
//     }
//   };

//   return (
//     <div
//       style={{
//         background: "#161b22",
//         border: "1px solid rgba(255,255,255,0.07)",
//         borderRadius: "16px",
//         padding: "36px",
//       }}
//     >
//       <SectionLabel>Basic Information</SectionLabel>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
//         <FormInput label="Vendor Name" placeholder="e.g. Tata Consultancy Services" value={form.VendorName} onChange={set("VendorName")} />
//         <FormInput label="Email Address" type="email" placeholder="vendor@company.com" value={form.Email} onChange={set("Email")} />
//         <FormInput label="Phone Number" placeholder="+91 98765 43210" value={form.PhoneNumber} onChange={set("PhoneNumber")} />
//         <FormInput label="Company Code" placeholder="e.g. TCS001" value={form.CompanyCode} onChange={set("CompanyCode")} />
//       </div>

//       <SectionLabel>Tax & Compliance</SectionLabel>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
//         <FormInput label="GST Number" placeholder="27AAAAA0000A1Z5" value={form.GstNumber} onChange={set("GstNumber")} />
//         <FormInput label="PAN Number" placeholder="AAAAA0000A" value={form.PanNumber} onChange={set("PanNumber")} />
//       </div>

//       <SectionLabel>Location & Status</SectionLabel>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
//         <div style={{ gridColumn: "1 / -1" }}>
//           <FormInput label="Address" placeholder="Full business address" value={form.Address} onChange={set("Address")} />
//         </div>
//         <FormSelect label="Status" value={form.Status} onChange={set("Status")} />
//       </div>

//       {/* Footer */}
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "12px", marginTop: "32px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
//         {status === "success" && (
//           <span style={{ fontSize: "13px", color: "#2dba87", display: "flex", alignItems: "center", gap: "6px" }}>
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
//             Vendor registered successfully
//           </span>
//         )}
//         {status === "error" && (
//           <span style={{ fontSize: "13px", color: "#f85149", display: "flex", alignItems: "center", gap: "6px" }}>
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
//             Something went wrong
//           </span>
//         )}
//         <button
//           onClick={() => setForm(emptyForm)}
//           style={{
//             background: "transparent",
//             color: "#8b949e",
//             border: "1px solid rgba(255,255,255,0.08)",
//             borderRadius: "8px",
//             padding: "11px 22px",
//             fontSize: "14px",
//             cursor: "pointer",
//             fontFamily: "'DM Sans', sans-serif",
//             transition: "all 0.15s",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.color = "#e6edf3";
//             e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.color = "#8b949e";
//             e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
//           }}
//         >
//           Clear
//         </button>
//         <button
//           onClick={handleSubmit}
//           disabled={status === "loading"}
//           style={{
//             background: status === "loading" ? "rgba(45,186,135,0.5)" : "#2dba87",
//             color: "#0d1117",
//             border: "none",
//             borderRadius: "8px",
//             padding: "11px 28px",
//             fontSize: "14px",
//             fontWeight: 600,
//             cursor: status === "loading" ? "not-allowed" : "pointer",
//             fontFamily: "'DM Sans', sans-serif",
//             transition: "opacity 0.15s",
//             display: "flex",
//             alignItems: "center",
//             gap: "8px",
//           }}
//         >
//           {status === "loading" ? (
//             <>
//               <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: "spin 1s linear infinite" }}>
//                 <path d="M21 12a9 9 0 1 1-6.219-8.56" />
//               </svg>
//               Saving...
//             </>
//           ) : (
//             "Register Vendor"
//           )}
//         </button>
//       </div>
//       <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
//     </div>
//   );
// }

// export default VendorForm;


// import { useState } from "react";
// import { createVendor } from "../services/api";
// import type { Vendor } from "../types/vendor";

// const emptyForm: Vendor = {
//   VendorId: "",
//   VendorName: "",
//   Email: "",
//   PhoneNumber: "",
//   GstNumber: "",
//   PanNumber: "",
//   CompanyCode: "",
//   Address: "",
//   Status: "",
// };

// const inputStyle = {
//   background: "#0d1117",
//   border: "1px solid rgba(255,255,255,0.08)",
//   borderRadius: "8px",
//   padding: "11px 14px",
//   fontSize: "14px",
//   color: "#e6edf3",
//   fontFamily: "'DM Sans', sans-serif",
//   outline: "none",
//   width: "100%",
//   transition: "border-color 0.15s",
// };

// const labelStyle = {
//   fontSize: "12px",
//   fontWeight: 500,
//   color: "#8b949e",
//   marginBottom: "6px",
//   display: "block",
// };

// function FormInput({
//   label,
//   type = "text",
//   placeholder,
//   value,
//   onChange,
// }: {
//   label: string;
//   type?: string;
//   placeholder?: string;
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
// }) {
//   const [focused, setFocused] = useState(false);
//   return (
//     <div>
//       <label style={labelStyle}>{label}</label>
//       <input
//         type={type}
//         placeholder={placeholder ?? label}
//         value={value}
//         onChange={onChange}
//         onFocus={() => setFocused(true)}
//         onBlur={() => setFocused(false)}
//         style={{
//           ...inputStyle,
//           borderColor: focused ? "#2dba87" : "rgba(255,255,255,0.08)",
//           boxShadow: focused ? "0 0 0 3px rgba(45,186,135,0.1)" : "none",
//         }}
//       />
//     </div>
//   );
// }

// function FormSelect({
//   label,
//   value,
//   onChange,
// }: {
//   label: string;
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
// }) {
//   const [focused, setFocused] = useState(false);
//   return (
//     <div>
//       <label style={labelStyle}>{label}</label>
//       <select
//         value={value}
//         onChange={onChange}
//         onFocus={() => setFocused(true)}
//         onBlur={() => setFocused(false)}
//         style={{
//           ...inputStyle,
//           borderColor: focused ? "#2dba87" : "rgba(255,255,255,0.08)",
//           boxShadow: focused ? "0 0 0 3px rgba(45,186,135,0.1)" : "none",
//           cursor: "pointer",
//           appearance: "none",
//           backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238b949e' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
//           backgroundRepeat: "no-repeat",
//           backgroundPosition: "right 14px center",
//           paddingRight: "36px",
//         }}
//       >
//         <option value="">Select status...</option>
//         <option value="A">Active</option>
//         <option value="I">Inactive</option>
//         <option value="B">Blocked</option>
//       </select>
//     </div>
//   );
// }

// function SectionLabel({ children }: { children: React.ReactNode }) {
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", marginTop: "28px" }}>
//       <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8b949e" }}>
//         {children}
//       </span>
//       <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
//     </div>
//   );
// }

// function VendorForm() {
//   const [form, setForm] = useState<Vendor>(emptyForm);
//   const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

//   const set = (field: keyof Vendor) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
//     setForm((prev) => ({ ...prev, [field]: e.target.value }));

//   const handleSubmit = async () => {
//     setStatus("loading");
//     try {
//       await createVendor(form);
//       setStatus("success");
//       setForm(emptyForm);
//       setTimeout(() => setStatus("idle"), 3000);
//     } catch {
//       setStatus("error");
//       setTimeout(() => setStatus("idle"), 3000);
//     }
//   };

//   return (
//     <div
//       style={{
//         background: "#161b22",
//         border: "1px solid rgba(255,255,255,0.07)",
//         borderRadius: "16px",
//         padding: "36px",
//       }}
//     >
//       <SectionLabel>Basic Information</SectionLabel>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
//         <FormInput label="Vendor Name" placeholder="e.g. Tata Consultancy Services" value={form.VendorName} onChange={set("VendorName")} />
//         <FormInput label="Email Address" type="email" placeholder="vendor@company.com" value={form.Email} onChange={set("Email")} />
//         <FormInput label="Phone Number" placeholder="+91 98765 43210" value={form.PhoneNumber} onChange={set("PhoneNumber")} />
//         <FormInput label="Company Code" placeholder="e.g. TCS001" value={form.CompanyCode} onChange={set("CompanyCode")} />
//       </div>

//       <SectionLabel>Tax & Compliance</SectionLabel>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
//         <FormInput label="GST Number" placeholder="27AAAAA0000A1Z5" value={form.GstNumber} onChange={set("GstNumber")} />
//         <FormInput label="PAN Number" placeholder="AAAAA0000A" value={form.PanNumber} onChange={set("PanNumber")} />
//       </div>

//       <SectionLabel>Location & Status</SectionLabel>
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
//         <div style={{ gridColumn: "1 / -1" }}>
//           <FormInput label="Address" placeholder="Full business address" value={form.Address} onChange={set("Address")} />
//         </div>
//         <FormSelect label="Status" value={form.Status} onChange={set("Status")} />
//       </div>

//       {/* Footer */}
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "12px", marginTop: "32px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
//         {status === "success" && (
//           <span style={{ fontSize: "13px", color: "#2dba87", display: "flex", alignItems: "center", gap: "6px" }}>
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
//             Vendor registered successfully
//           </span>
//         )}
//         {status === "error" && (
//           <span style={{ fontSize: "13px", color: "#f85149", display: "flex", alignItems: "center", gap: "6px" }}>
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
//             Something went wrong
//           </span>
//         )}
//         <button
//           onClick={() => setForm(emptyForm)}
//           style={{
//             background: "transparent",
//             color: "#8b949e",
//             border: "1px solid rgba(255,255,255,0.08)",
//             borderRadius: "8px",
//             padding: "11px 22px",
//             fontSize: "14px",
//             cursor: "pointer",
//             fontFamily: "'DM Sans', sans-serif",
//             transition: "all 0.15s",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.color = "#e6edf3";
//             e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.color = "#8b949e";
//             e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
//           }}
//         >
//           Clear
//         </button>
//         <button
//           onClick={handleSubmit}
//           disabled={status === "loading"}
//           style={{
//             background: status === "loading" ? "rgba(45,186,135,0.5)" : "#2dba87",
//             color: "#0d1117",
//             border: "none",
//             borderRadius: "8px",
//             padding: "11px 28px",
//             fontSize: "14px",
//             fontWeight: 600,
//             cursor: status === "loading" ? "not-allowed" : "pointer",
//             fontFamily: "'DM Sans', sans-serif",
//             transition: "opacity 0.15s",
//             display: "flex",
//             alignItems: "center",
//             gap: "8px",
//           }}
//         >
//           {status === "loading" ? (
//             <>
//               <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: "spin 1s linear infinite" }}>
//                 <path d="M21 12a9 9 0 1 1-6.219-8.56" />
//               </svg>
//               Saving...
//             </>
//           ) : (
//             "Register Vendor"
//           )}
//         </button>
//       </div>
//       <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
//     </div>
//   );
// }

// export default VendorForm;

import { useState } from "react";
import { createVendor } from "../services/api";
import type { Vendor } from "../types/vendor";

const emptyForm: Vendor = {
  VendorId: "",
  VendorName: "",
  Email: "",
  PhoneNumber: "",
  GstNumber: "",
  PanNumber: "",
  CompanyCode: "",
  Address: "",
  Status: "",
};

type Errors = Partial<Record<keyof Vendor, string>>;

// const REQUIRED: (keyof Vendor)[] = [
//   "VendorName", "Email", "PhoneNumber", "GstNumber", "PanNumber", "CompanyCode", "Address", "Status",
// ];

function validate(form: Vendor): Errors {
  const errors: Errors = {};
  if (!form.VendorName.trim())   errors.VendorName   = "Vendor name is required";
  if (!form.Email.trim())        errors.Email        = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.Email)) errors.Email = "Enter a valid email";
  if (!form.PhoneNumber.trim())  errors.PhoneNumber  = "Phone number is required";
  if (!form.GstNumber.trim())    errors.GstNumber    = "GST number is required";
  if (!form.PanNumber.trim())    errors.PanNumber    = "PAN number is required";
  if (!form.CompanyCode.trim())  errors.CompanyCode  = "Company code is required";
  if (!form.Address.trim())      errors.Address      = "Address is required";
  if (!form.Status)              errors.Status       = "Please select a status";
  return errors;
}

const inputBase: React.CSSProperties = {
  background: "#0d1117",
  borderRadius: "8px",
  padding: "11px 14px",
  fontSize: "14px",
  color: "#e6edf3",
  fontFamily: "'DM Sans', sans-serif",
  outline: "none",
  width: "100%",
  transition: "border-color 0.15s, box-shadow 0.15s",
};

const labelStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: 500,
  color: "#8b949e",
  marginBottom: "6px",
  display: "flex",
  alignItems: "center",
  gap: "4px",
};

function RequiredStar() {
  return <span style={{ color: "#f85149", fontSize: "13px", lineHeight: 1 }}>*</span>;
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p style={{ margin: "5px 0 0", fontSize: "11px", color: "#f85149", display: "flex", alignItems: "center", gap: "4px" }}>
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      {msg}
    </p>
  );
}

function FormInput({
  label, type = "text", placeholder, value, onChange, error, required,
}: {
  label: string; type?: string; placeholder?: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={labelStyle}>{label}{required && <RequiredStar />}</label>
      <input
        type={type} placeholder={placeholder ?? label} value={value} onChange={onChange}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          ...inputBase,
          border: `1px solid ${error ? "#f85149" : focused ? "#2dba87" : "rgba(255,255,255,0.08)"}`,
          boxShadow: error ? "0 0 0 3px rgba(248,81,73,0.1)" : focused ? "0 0 0 3px rgba(45,186,135,0.1)" : "none",
        }}
      />
      <FieldError msg={error} />
    </div>
  );
}

function FormSelect({
  label, value, onChange, error, required,
}: {
  label: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  error?: string; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={labelStyle}>{label}{required && <RequiredStar />}</label>
      <select
        value={value} onChange={onChange}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          ...inputBase,
          border: `1px solid ${error ? "#f85149" : focused ? "#2dba87" : "rgba(255,255,255,0.08)"}`,
          boxShadow: error ? "0 0 0 3px rgba(248,81,73,0.1)" : focused ? "0 0 0 3px rgba(45,186,135,0.1)" : "none",
          cursor: "pointer",
          appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238b949e' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
          paddingRight: "36px",
        }}
      >
        <option value="">Select status...</option>
        <option value="A">Active</option>
        <option value="I">Inactive</option>
        <option value="B">Blocked</option>
      </select>
      <FieldError msg={error} />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", marginTop: "28px" }}>
      <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8b949e" }}>
        {children}
      </span>
      <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.07)" }} />
    </div>
  );
}

function VendorForm() {
  const [form, setForm]       = useState<Vendor>(emptyForm);
  const [errors, setErrors]   = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const set = (field: keyof Vendor) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const updated = { ...form, [field]: e.target.value };
    setForm(updated);
    // Live-clear individual error once user fixes it
    if (touched) setErrors(validate(updated));
  };

  const handleSubmit = async () => {
    setTouched(true);
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Scroll to first error smoothly
      const firstErrorEl = document.querySelector("[data-error='true']") as HTMLElement;
      firstErrorEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setErrors({});
    setSubmitStatus("loading");
    try {
      await createVendor(form);
      setSubmitStatus("success");
      setForm(emptyForm);
      setTouched(false);
      setTimeout(() => setSubmitStatus("idle"), 3500);
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }
  };

  const handleClear = () => {
    setForm(emptyForm);
    setErrors({});
    setTouched(false);
    setSubmitStatus("idle");
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div style={{ background: "#161b22", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "36px" }}>

      {/* Validation summary banner */}
      {touched && errorCount > 0 && (
        <div style={{
          background: "rgba(248,81,73,0.08)", border: "1px solid rgba(248,81,73,0.25)",
          borderRadius: "10px", padding: "12px 16px", marginBottom: "24px",
          display: "flex", alignItems: "center", gap: "10px",
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f85149" strokeWidth="2" style={{ flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span style={{ fontSize: "13px", color: "#f85149" }}>
            Please fill in all required fields ({errorCount} field{errorCount !== 1 ? "s" : ""} missing)
          </span>
        </div>
      )}

      <SectionLabel>Basic Information</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
        <div data-error={!!errors.VendorName || undefined}>
          <FormInput label="Vendor Name" placeholder="e.g. Tata Consultancy Services" value={form.VendorName} onChange={set("VendorName")} error={errors.VendorName} required />
        </div>
        <div data-error={!!errors.Email || undefined}>
          <FormInput label="Email Address" type="email" placeholder="vendor@company.com" value={form.Email} onChange={set("Email")} error={errors.Email} required />
        </div>
        <div data-error={!!errors.PhoneNumber || undefined}>
          <FormInput label="Phone Number" placeholder="+91 98765 43210" value={form.PhoneNumber} onChange={set("PhoneNumber")} error={errors.PhoneNumber} required />
        </div>
        <div data-error={!!errors.CompanyCode || undefined}>
          <FormInput label="Company Code" placeholder="e.g. TCS001" value={form.CompanyCode} onChange={set("CompanyCode")} error={errors.CompanyCode} required />
        </div>
      </div>

      <SectionLabel>Tax & Compliance</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
        <div data-error={!!errors.GstNumber || undefined}>
          <FormInput label="GST Number" placeholder="27AAAAA0000A1Z5" value={form.GstNumber} onChange={set("GstNumber")} error={errors.GstNumber} required />
        </div>
        <div data-error={!!errors.PanNumber || undefined}>
          <FormInput label="PAN Number" placeholder="AAAAA0000A" value={form.PanNumber} onChange={set("PanNumber")} error={errors.PanNumber} required />
        </div>
      </div>

      <SectionLabel>Location & Status</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
        <div style={{ gridColumn: "1 / -1" }} data-error={!!errors.Address || undefined}>
          <FormInput label="Address" placeholder="Full business address" value={form.Address} onChange={set("Address")} error={errors.Address} required />
        </div>
        <div data-error={!!errors.Status || undefined}>
          <FormSelect label="Status" value={form.Status} onChange={set("Status")} error={errors.Status} required />
        </div>
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "12px", marginTop: "32px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        {submitStatus === "success" && (
          <span style={{ fontSize: "13px", color: "#2dba87", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            Vendor registered successfully
          </span>
        )}
        {submitStatus === "error" && (
          <span style={{ fontSize: "13px", color: "#f85149", display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Something went wrong. Try again.
          </span>
        )}
        <button
          onClick={handleClear}
          style={{ background: "transparent", color: "#8b949e", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", padding: "11px 22px", fontSize: "14px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s" }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "#e6edf3"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "#8b949e"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
        >
          Clear
        </button>
        <button
          onClick={handleSubmit}
          disabled={submitStatus === "loading"}
          style={{
            background: submitStatus === "loading" ? "rgba(45,186,135,0.5)" : "#2dba87",
            color: "#0d1117", border: "none", borderRadius: "8px", padding: "11px 28px",
            fontSize: "14px", fontWeight: 600,
            cursor: submitStatus === "loading" ? "not-allowed" : "pointer",
            fontFamily: "'DM Sans', sans-serif", transition: "opacity 0.15s",
            display: "flex", alignItems: "center", gap: "8px",
          }}
        >
          {submitStatus === "loading" ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: "spin 1s linear infinite" }}>
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Saving...
            </>
          ) : "Register Vendor"}
        </button>
      </div>
      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  );
}

export default VendorForm;
