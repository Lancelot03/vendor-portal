// import { useEffect, useState } from "react";
// import { getVendors } from "../services/api";
// import type { Vendor } from "../types/vendor";

// function VendorTable() {
//   const [vendors, setVendors] = useState<Vendor[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     getVendors()
//       .then(setVendors)
//       .catch(console.error)
//       .finally(() => setLoading(false));
//   }, []);

//   return (
//     <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
//       <div className="mb-6 flex items-center justify-between">
//         <div>
//           <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Directory</span>
//           <h2 className="text-2xl font-bold text-slate-100 mt-1">Vendor List</h2>
//         </div>
//         <span className="bg-slate-800 text-slate-400 text-xs font-mono px-3 py-1 rounded-full border border-slate-700">
//           {vendors.length} records
//         </span>
//       </div>

//       {loading ? (
//         <div className="text-slate-500 text-sm py-8 text-center">Loading vendors...</div>
//       ) : vendors.length === 0 ? (
//         <div className="text-slate-500 text-sm py-8 text-center">No vendors registered yet.</div>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead>
//               <tr className="border-b border-slate-800">
//                 <th className="text-left text-xs uppercase tracking-widest text-slate-500 pb-3 pr-6">ID</th>
//                 <th className="text-left text-xs uppercase tracking-widest text-slate-500 pb-3 pr-6">Name</th>
//                 <th className="text-left text-xs uppercase tracking-widest text-slate-500 pb-3">Email</th>
//               </tr>
//             </thead>
//             <tbody>
//               {vendors.map((v, i) => (
//                 <tr
//                   key={v.VendorId}
//                   className={`border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors ${
//                     i % 2 === 0 ? "" : "bg-slate-800/20"
//                   }`}
//                 >
//                   <td className="py-3 pr-6 text-slate-500 font-mono text-xs">{v.VendorId}</td>
//                   <td className="py-3 pr-6 text-slate-100 font-medium">{v.VendorName}</td>
//                   <td className="py-3 text-slate-400">{v.Email}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </section>
//   );
// }

// export default VendorTable;



//==============================



// import { useEffect, useState } from "react";
// import { getVendors } from "../services/api";
// import type { Vendor } from "../types/vendor";

// function initials(name: string) {
//   return name
//     .split(" ")
//     .map((w) => w[0])
//     .join("")
//     .substring(0, 2)
//     .toUpperCase();
// }

// function statusStyle(status: string): React.CSSProperties {
//   switch (status) {
//     case "Active":
//       return {
//         background: "rgba(45,186,135,0.1)",
//         color: "#2dba87",
//         border: "1px solid rgba(45,186,135,0.25)",
//       };
//     case "Pending":
//     case "Pending Review":
//       return {
//         background: "rgba(210,153,34,0.1)",
//         color: "#d29922",
//         border: "1px solid rgba(210,153,34,0.25)",
//       };
//     default:
//       return {
//         background: "rgba(139,148,158,0.1)",
//         color: "#8b949e",
//         border: "1px solid rgba(139,148,158,0.2)",
//       };
//   }
// }

// function VendorTable() {
//   const [vendors, setVendors] = useState<Vendor[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [searchFocused, setSearchFocused] = useState(false);

//   useEffect(() => {
//     getVendors()
//       .then(setVendors)
//       .catch(console.error)
//       .finally(() => setLoading(false));
//   }, []);

//   const filtered = vendors.filter(
//     (v) =>
//       v.VendorName.toLowerCase().includes(search.toLowerCase()) ||
//       v.Email.toLowerCase().includes(search.toLowerCase()) ||
//       v.CompanyCode.toLowerCase().includes(search.toLowerCase())
//   );

//   const active = vendors.filter((v) => v.Status === "Active").length;
//   const pending = vendors.filter((v) => v.Status === "Pending" || v.Status === "Pending Review").length;

//   return (
//     <div>
//       {/* Stats Row */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginBottom: "24px" }}>
//         {[
//           { label: "Total Vendors", value: vendors.length, color: "#2dba87" },
//           { label: "Active", value: active, color: "#388bfd" },
//           { label: "Pending Review", value: pending, color: "#d29922" },
//         ].map((s) => (
//           <div
//             key={s.label}
//             style={{
//               background: "#161b22",
//               border: "1px solid rgba(255,255,255,0.07)",
//               borderRadius: "12px",
//               padding: "18px 20px",
//             }}
//           >
//             <p style={{ fontSize: "11px", color: "#8b949e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
//               {s.label}
//             </p>
//             <p style={{ fontSize: "28px", fontWeight: 700, color: s.color, fontFamily: "'Syne', sans-serif" }}>
//               {loading ? "—" : s.value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* Toolbar */}
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "10px",
//             background: "#161b22",
//             border: `1px solid ${searchFocused ? "rgba(45,186,135,0.4)" : "rgba(255,255,255,0.07)"}`,
//             borderRadius: "8px",
//             padding: "9px 14px",
//             width: "280px",
//             transition: "border-color 0.15s",
//           }}
//         >
//           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8b949e" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
//           </svg>
//           <input
//             type="text"
//             placeholder="Search vendor, email, code..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onFocus={() => setSearchFocused(true)}
//             onBlur={() => setSearchFocused(false)}
//             style={{
//               background: "none",
//               border: "none",
//               outline: "none",
//               fontSize: "13px",
//               color: "#e6edf3",
//               fontFamily: "'DM Sans', sans-serif",
//               width: "100%",
//             }}
//           />
//         </div>
//         <span
//           style={{
//             fontSize: "12px",
//             fontWeight: 500,
//             color: "#8b949e",
//             background: "#161b22",
//             border: "1px solid rgba(255,255,255,0.07)",
//             borderRadius: "20px",
//             padding: "5px 14px",
//           }}
//         >
//           {filtered.length} record{filtered.length !== 1 ? "s" : ""}
//         </span>
//       </div>

//       {/* Table */}
//       <div
//         style={{
//           background: "#161b22",
//           border: "1px solid rgba(255,255,255,0.07)",
//           borderRadius: "16px",
//           overflow: "hidden",
//         }}
//       >
//         {loading ? (
//           <div style={{ padding: "60px", textAlign: "center", color: "#8b949e", fontSize: "14px" }}>
//             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ margin: "0 auto 12px", display: "block", animation: "spin 1s linear infinite" }}>
//               <path d="M21 12a9 9 0 1 1-6.219-8.56" />
//             </svg>
//             Loading vendors...
//           </div>
//         ) : filtered.length === 0 ? (
//           <div style={{ padding: "60px", textAlign: "center", color: "#8b949e", fontSize: "14px" }}>
//             {search ? `No vendors match "${search}"` : "No vendors registered yet."}
//           </div>
//         ) : (
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr style={{ background: "#1c2333", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
//                 {["ID", "Vendor", "Email", "Company Code", "Status", ""].map((h) => (
//                   <th
//                     key={h}
//                     style={{
//                       textAlign: "left",
//                       fontSize: "11px",
//                       fontWeight: 600,
//                       letterSpacing: "0.1em",
//                       textTransform: "uppercase",
//                       color: "#8b949e",
//                       padding: "13px 20px",
//                     }}
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.map((v, i) => (
//                 <VendorRow key={v.VendorId} vendor={v} isLast={i === filtered.length - 1} />
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//       <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
//     </div>
//   );
// }

// function VendorRow({ vendor: v, isLast }: { vendor: Vendor; isLast: boolean }) {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <tr
//       style={{
//         borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.05)",
//         background: hovered ? "#1c2333" : "transparent",
//         transition: "background 0.15s",
//       }}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//     >
//       <td style={{ padding: "14px 20px", fontSize: "12px", color: "#8b949e", fontFamily: "monospace" }}>
//         #{v.VendorId}
//       </td>
//       <td style={{ padding: "14px 20px" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//           <div
//             style={{
//               width: "32px",
//               height: "32px",
//               borderRadius: "8px",
//               background: "rgba(45,186,135,0.1)",
//               border: "1px solid rgba(45,186,135,0.2)",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               fontSize: "12px",
//               fontWeight: 600,
//               color: "#2dba87",
//               flexShrink: 0,
//             }}
//           >
//             {initials(v.VendorName)}
//           </div>
//           <div>
//             <p style={{ fontSize: "14px", fontWeight: 500, color: "#e6edf3", margin: 0 }}>{v.VendorName}</p>
//           </div>
//         </div>
//       </td>
//       <td style={{ padding: "14px 20px", fontSize: "13px", color: "#8b949e" }}>{v.Email}</td>
//       <td style={{ padding: "14px 20px", fontSize: "13px", color: "#8b949e", fontFamily: "monospace" }}>
//         {v.CompanyCode || "—"}
//       </td>
//       <td style={{ padding: "14px 20px" }}>
//         <span
//           style={{
//             fontSize: "11px",
//             fontWeight: 500,
//             padding: "4px 10px",
//             borderRadius: "20px",
//             display: "inline-block",
//             ...statusStyle(v.Status),
//           }}
//         >
//           {v.Status || "Unknown"}
//         </span>
//       </td>
//       <td style={{ padding: "14px 20px" }}>
//         <button
//           style={{
//             background: "none",
//             border: "1px solid rgba(255,255,255,0.08)",
//             borderRadius: "6px",
//             padding: "5px 12px",
//             fontSize: "12px",
//             color: "#8b949e",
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
//           View
//         </button>
//       </td>
//     </tr>
//   );
// }

// export default VendorTable;




// import { useEffect, useState } from "react";
// import { getVendors } from "../services/api";
// import type { Vendor } from "../types/vendor";

// function initials(name: string) {
//   return name
//     .split(" ")
//     .map((w) => w[0])
//     .join("")
//     .substring(0, 2)
//     .toUpperCase();
// }

// function statusStyle(status: string): React.CSSProperties {
//   switch (status) {
//     case "A":
//       return {
//         background: "rgba(45,186,135,0.1)",
//         color: "#2dba87",
//         border: "1px solid rgba(45,186,135,0.25)",
//       };
//     case "I":
//       return {
//         background: "rgba(139,148,158,0.1)",
//         color: "#8b949e",
//         border: "1px solid rgba(139,148,158,0.2)",
//       };
//     case "B":
//       return {
//         background: "rgba(248,81,73,0.1)",
//         color: "#f85149",
//         border: "1px solid rgba(248,81,73,0.25)",
//       };
//     default:
//       return {
//         background: "rgba(139,148,158,0.1)",
//         color: "#8b949e",
//         border: "1px solid rgba(139,148,158,0.2)",
//       };
//   }
// }

// function VendorTable() {
//   const [vendors, setVendors] = useState<Vendor[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [searchFocused, setSearchFocused] = useState(false);

//   useEffect(() => {
//     getVendors()
//       .then(setVendors)
//       .catch(console.error)
//       .finally(() => setLoading(false));
//   }, []);

//   const filtered = vendors.filter(
//     (v) =>
//       v.VendorName.toLowerCase().includes(search.toLowerCase()) ||
//       v.Email.toLowerCase().includes(search.toLowerCase()) ||
//       v.CompanyCode.toLowerCase().includes(search.toLowerCase())
//   );

//   const active = vendors.filter((v) => v.Status === "A").length;
//   const blocked = vendors.filter((v) => v.Status === "B").length;

//   return (
//     <div>
//       {/* Stats Row */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginBottom: "24px" }}>
//         {[
//           { label: "Total Vendors", value: vendors.length, color: "#2dba87" },
//           { label: "Active", value: active, color: "#388bfd" },
//           { label: "Blocked", value: blocked, color: "#f85149" },
//         ].map((s) => (
//           <div
//             key={s.label}
//             style={{
//               background: "#161b22",
//               border: "1px solid rgba(255,255,255,0.07)",
//               borderRadius: "12px",
//               padding: "18px 20px",
//             }}
//           >
//             <p style={{ fontSize: "11px", color: "#8b949e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
//               {s.label}
//             </p>
//             <p style={{ fontSize: "28px", fontWeight: 700, color: s.color, fontFamily: "'Syne', sans-serif" }}>
//               {loading ? "—" : s.value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* Toolbar */}
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "10px",
//             background: "#161b22",
//             border: `1px solid ${searchFocused ? "rgba(45,186,135,0.4)" : "rgba(255,255,255,0.07)"}`,
//             borderRadius: "8px",
//             padding: "9px 14px",
//             width: "280px",
//             transition: "border-color 0.15s",
//           }}
//         >
//           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8b949e" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
//           </svg>
//           <input
//             type="text"
//             placeholder="Search vendor, email, code..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onFocus={() => setSearchFocused(true)}
//             onBlur={() => setSearchFocused(false)}
//             style={{
//               background: "none",
//               border: "none",
//               outline: "none",
//               fontSize: "13px",
//               color: "#e6edf3",
//               fontFamily: "'DM Sans', sans-serif",
//               width: "100%",
//             }}
//           />
//         </div>
//         <span
//           style={{
//             fontSize: "12px",
//             fontWeight: 500,
//             color: "#8b949e",
//             background: "#161b22",
//             border: "1px solid rgba(255,255,255,0.07)",
//             borderRadius: "20px",
//             padding: "5px 14px",
//           }}
//         >
//           {filtered.length} record{filtered.length !== 1 ? "s" : ""}
//         </span>
//       </div>

//       {/* Table */}
//       <div
//         style={{
//           background: "#161b22",
//           border: "1px solid rgba(255,255,255,0.07)",
//           borderRadius: "16px",
//           overflow: "hidden",
//         }}
//       >
//         {loading ? (
//           <div style={{ padding: "60px", textAlign: "center", color: "#8b949e", fontSize: "14px" }}>
//             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ margin: "0 auto 12px", display: "block", animation: "spin 1s linear infinite" }}>
//               <path d="M21 12a9 9 0 1 1-6.219-8.56" />
//             </svg>
//             Loading vendors...
//           </div>
//         ) : filtered.length === 0 ? (
//           <div style={{ padding: "60px", textAlign: "center", color: "#8b949e", fontSize: "14px" }}>
//             {search ? `No vendors match "${search}"` : "No vendors registered yet."}
//           </div>
//         ) : (
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr style={{ background: "#1c2333", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
//                 {["ID", "Vendor", "Email", "Company Code", "Status", ""].map((h) => (
//                   <th
//                     key={h}
//                     style={{
//                       textAlign: "left",
//                       fontSize: "11px",
//                       fontWeight: 600,
//                       letterSpacing: "0.1em",
//                       textTransform: "uppercase",
//                       color: "#8b949e",
//                       padding: "13px 20px",
//                     }}
//                   >
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.map((v, i) => (
//                 <VendorRow key={v.VendorId} vendor={v} isLast={i === filtered.length - 1} />
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//       <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
//     </div>
//   );
// }

// function VendorRow({ vendor: v, isLast }: { vendor: Vendor; isLast: boolean }) {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <tr
//       style={{
//         borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.05)",
//         background: hovered ? "#1c2333" : "transparent",
//         transition: "background 0.15s",
//       }}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//     >
//       <td style={{ padding: "14px 20px", fontSize: "12px", color: "#8b949e", fontFamily: "monospace" }}>
//         #{v.VendorId}
//       </td>
//       <td style={{ padding: "14px 20px" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
//           <div
//             style={{
//               width: "32px",
//               height: "32px",
//               borderRadius: "8px",
//               background: "rgba(45,186,135,0.1)",
//               border: "1px solid rgba(45,186,135,0.2)",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               fontSize: "12px",
//               fontWeight: 600,
//               color: "#2dba87",
//               flexShrink: 0,
//             }}
//           >
//             {initials(v.VendorName)}
//           </div>
//           <div>
//             <p style={{ fontSize: "14px", fontWeight: 500, color: "#e6edf3", margin: 0 }}>{v.VendorName}</p>
//           </div>
//         </div>
//       </td>
//       <td style={{ padding: "14px 20px", fontSize: "13px", color: "#8b949e" }}>{v.Email}</td>
//       <td style={{ padding: "14px 20px", fontSize: "13px", color: "#8b949e", fontFamily: "monospace" }}>
//         {v.CompanyCode || "—"}
//       </td>
//       <td style={{ padding: "14px 20px" }}>
//         <span
//           style={{
//             fontSize: "11px",
//             fontWeight: 500,
//             padding: "4px 10px",
//             borderRadius: "20px",
//             display: "inline-block",
//             ...statusStyle(v.Status),
//           }}
//         >
//           {{ A: "Active", I: "Inactive", B: "Blocked" }[v.Status] ?? v.Status ?? "Unknown"}
//         </span>
//       </td>
//       <td style={{ padding: "14px 20px" }}>
//         <button
//           style={{
//             background: "none",
//             border: "1px solid rgba(255,255,255,0.08)",
//             borderRadius: "6px",
//             padding: "5px 12px",
//             fontSize: "12px",
//             color: "#8b949e",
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
//           View
//         </button>
//       </td>
//     </tr>
//   );
// }

// export default VendorTable;




import { useEffect, useState } from "react";
import { getVendors } from "../services/api";
import type { Vendor } from "../types/vendor";

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase();
}

const STATUS_LABEL: Record<string, string> = { A: "Active", I: "Inactive", B: "Blocked" };

function statusStyle(status: string): React.CSSProperties {
  switch (status) {
    case "A": return { background: "rgba(45,186,135,0.1)", color: "#2dba87", border: "1px solid rgba(45,186,135,0.25)" };
    case "I": return { background: "rgba(139,148,158,0.1)", color: "#8b949e", border: "1px solid rgba(139,148,158,0.2)" };
    case "B": return { background: "rgba(248,81,73,0.1)", color: "#f85149", border: "1px solid rgba(248,81,73,0.25)" };
    default:  return { background: "rgba(139,148,158,0.1)", color: "#8b949e", border: "1px solid rgba(139,148,158,0.2)" };
  }
}

/* ── Vendor Detail Modal ── */
function VendorModal({ vendor: v, onClose }: { vendor: Vendor; onClose: () => void }) {
  const statusColor = ({ A: "#2dba87", I: "#8b949e", B: "#f85149" } as Record<string,string>)[v.Status] ?? "#8b949e";

  const fields: { label: string; value: string; mono?: boolean; full?: boolean }[] = [
    { label: "Vendor ID",    value: v.VendorId,           mono: true },
    { label: "Company Code", value: v.CompanyCode || "—", mono: true },
    { label: "Email",        value: v.Email },
    { label: "Phone",        value: v.PhoneNumber  || "—" },
    { label: "GST Number",   value: v.GstNumber    || "—", mono: true },
    { label: "PAN Number",   value: v.PanNumber    || "—", mono: true },
    { label: "Address",      value: v.Address      || "—", full: true },
  ];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.15s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#161b22",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "20px",
          width: "100%",
          maxWidth: "500px",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
          animation: "slideUp 0.2s ease",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div style={{ padding: "28px 28px 22px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: "rgba(45,186,135,0.1)", border: "1px solid rgba(45,186,135,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "17px", fontWeight: 700, color: "#2dba87", flexShrink: 0,
              }}>
                {initials(v.VendorName)}
              </div>
              <div>
                <h2 style={{ margin: "0 0 8px", fontSize: "19px", fontWeight: 800, color: "#e6edf3", fontFamily: "'Syne', sans-serif", letterSpacing: "-0.4px" }}>
                  {v.VendorName}
                </h2>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 500, padding: "4px 12px", borderRadius: "20px", ...statusStyle(v.Status) }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: statusColor, display: "inline-block" }} />
                  {STATUS_LABEL[v.Status] ?? v.Status}
                </span>
              </div>
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", width: "34px", height: "34px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#8b949e", flexShrink: 0, transition: "all 0.15s" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.09)"; e.currentTarget.style.color = "#e6edf3"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "#8b949e"; }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>

          {/* Accent bar */}
          <div style={{ height: "2px", borderRadius: "2px", marginTop: "20px", background: `linear-gradient(90deg, ${statusColor}60, ${statusColor}10, transparent)` }} />
        </div>

        {/* Fields grid */}
        <div style={{ padding: "8px 28px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            {fields.map((f) => (
              <div
                key={f.label}
                style={{
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  gridColumn: f.full ? "1 / -1" : "auto",
                  paddingRight: f.full ? "0" : "16px",
                }}
              >
                <p style={{ margin: "0 0 5px", fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8b949e" }}>
                  {f.label}
                </p>
                <p style={{ margin: 0, fontSize: "13px", fontWeight: 500, color: "#e6edf3", fontFamily: f.mono ? "monospace" : "'DM Sans', sans-serif", wordBreak: "break-all", lineHeight: 1.5 }}>
                  {f.value}
                </p>
              </div>
            ))}
          </div>

          {/* Footer hint */}
          <p style={{ margin: "18px 0 0", fontSize: "11px", color: "#8b949e", textAlign: "center" }}>
            Click outside or press <kbd style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "4px", padding: "1px 6px", fontSize: "10px" }}>Esc</kbd> to close
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px) scale(0.97) } to { opacity: 1; transform: translateY(0) scale(1) } }
      `}</style>
    </div>
  );
}

/* ── Main Table ── */
function VendorTable() {
  const [vendors, setVendors]             = useState<Vendor[]>([]);
  const [loading, setLoading]             = useState(true);
  const [search, setSearch]               = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [selected, setSelected]           = useState<Vendor | null>(null);

  useEffect(() => {
    getVendors().then(setVendors).catch(console.error).finally(() => setLoading(false));
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const filtered = vendors.filter((v) =>
    v.VendorName.toLowerCase().includes(search.toLowerCase()) ||
    v.Email.toLowerCase().includes(search.toLowerCase()) ||
    v.CompanyCode.toLowerCase().includes(search.toLowerCase())
  );

  const active  = vendors.filter((v) => v.Status === "A").length;
  const blocked = vendors.filter((v) => v.Status === "B").length;

  return (
    <div>
      {selected && <VendorModal vendor={selected} onClose={() => setSelected(null)} />}

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginBottom: "24px" }}>
        {[
          { label: "Total Vendors", value: vendors.length, color: "#2dba87" },
          { label: "Active",        value: active,         color: "#388bfd" },
          { label: "Blocked",       value: blocked,        color: "#f85149" },
        ].map((s) => (
          <div key={s.label} style={{ background: "#161b22", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "18px 20px" }}>
            <p style={{ fontSize: "11px", color: "#8b949e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>{s.label}</p>
            <p style={{ fontSize: "28px", fontWeight: 700, color: s.color, fontFamily: "'Syne', sans-serif" }}>{loading ? "—" : s.value}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "#161b22", border: `1px solid ${searchFocused ? "rgba(45,186,135,0.4)" : "rgba(255,255,255,0.07)"}`, borderRadius: "8px", padding: "9px 14px", width: "280px", transition: "border-color 0.15s" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8b949e" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input type="text" placeholder="Search vendor, email, code..." value={search} onChange={(e) => setSearch(e.target.value)} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
            style={{ background: "none", border: "none", outline: "none", fontSize: "13px", color: "#e6edf3", fontFamily: "'DM Sans', sans-serif", width: "100%" }}
          />
        </div>
        <span style={{ fontSize: "12px", fontWeight: 500, color: "#8b949e", background: "#161b22", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "5px 14px" }}>
          {filtered.length} record{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Table */}
      <div style={{ background: "#161b22", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: "60px", textAlign: "center", color: "#8b949e", fontSize: "14px" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ margin: "0 auto 12px", display: "block", animation: "spin 1s linear infinite" }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            Loading vendors...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: "60px", textAlign: "center", color: "#8b949e", fontSize: "14px" }}>
            {search ? `No vendors match "${search}"` : "No vendors registered yet."}
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#1c2333", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                {["ID", "Vendor", "Email", "Company Code", "Status", ""].map((h) => (
                  <th key={h} style={{ textAlign: "left", fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8b949e", padding: "13px 20px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((v, i) => (
                <VendorRow key={v.VendorId} vendor={v} isLast={i === filtered.length - 1} onView={() => setSelected(v)} />
              ))}
            </tbody>
          </table>
        )}
      </div>
      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  );
}

/* ── Table Row ── */
function VendorRow({ vendor: v, isLast, onView }: { vendor: Vendor; isLast: boolean; onView: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <tr
      style={{ borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.05)", background: hovered ? "#1c2333" : "transparent", transition: "background 0.15s" }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    >
      <td style={{ padding: "14px 20px", fontSize: "12px", color: "#8b949e", fontFamily: "monospace" }}>#{v.VendorId}</td>
      <td style={{ padding: "14px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(45,186,135,0.1)", border: "1px solid rgba(45,186,135,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 600, color: "#2dba87", flexShrink: 0 }}>
            {initials(v.VendorName)}
          </div>
          <p style={{ fontSize: "14px", fontWeight: 500, color: "#e6edf3", margin: 0 }}>{v.VendorName}</p>
        </div>
      </td>
      <td style={{ padding: "14px 20px", fontSize: "13px", color: "#8b949e" }}>{v.Email}</td>
      <td style={{ padding: "14px 20px", fontSize: "13px", color: "#8b949e", fontFamily: "monospace" }}>{v.CompanyCode || "—"}</td>
      <td style={{ padding: "14px 20px" }}>
        <span style={{ fontSize: "11px", fontWeight: 500, padding: "4px 10px", borderRadius: "20px", display: "inline-block", ...statusStyle(v.Status) }}>
          {STATUS_LABEL[v.Status] ?? v.Status ?? "Unknown"}
        </span>
      </td>
      <td style={{ padding: "14px 20px" }}>
        <button
          onClick={onView}
          style={{ background: "none", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "6px", padding: "5px 12px", fontSize: "12px", color: "#8b949e", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s" }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "#2dba87"; e.currentTarget.style.borderColor = "rgba(45,186,135,0.35)"; e.currentTarget.style.background = "rgba(45,186,135,0.06)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "#8b949e"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.background = "none"; }}
        >
          View
        </button>
      </td>
    </tr>
  );
}

export default VendorTable;