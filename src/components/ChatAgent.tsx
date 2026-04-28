// import { useState } from "react";
// import { getVendors } from "../services/api";
// import type { Vendor } from "../types/vendor";

// function ChatAgent() {
//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState<Vendor[]>([]);
//   const [searched, setSearched] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const search = async () => {
//     if (!query.trim()) return;
//     setLoading(true);
//     setSearched(true);
//     try {
//       const vendors = await getVendors();
//       const filtered = vendors.filter((v) =>
//         v.VendorName.toLowerCase() === query.toLowerCase()
//       );
//       setResults(filtered);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKeyDown = (e: React.KeyboardEvent) => {
//     if (e.key === "Enter") search();
//   };

//   return (
//     <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
//       <div className="mb-6">
//         <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Search</span>
//         <h2 className="text-2xl font-bold text-slate-100 mt-1">Chat Agent</h2>
//       </div>

//       <div className="flex gap-3">
//         <input
//           type="text"
//           placeholder="Search vendor by name..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onKeyDown={handleKeyDown}
//           className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
//         />
//         <button
//           onClick={search}
//           disabled={loading}
//           className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-slate-100 font-bold px-6 py-3 rounded-lg transition-colors border border-slate-600"
//         >
//           {loading ? "..." : "Search"}
//         </button>
//       </div>

//       {searched && (
//         <div className="mt-6">
//           {results.length === 0 ? (
//             <p className="text-slate-500 text-sm">No vendors found matching "{query}".</p>
//           ) : (
//             <div className="space-y-2">
//               <p className="text-slate-500 text-xs mb-3">{results.length} result{results.length !== 1 ? "s" : ""} found</p>
//               {results.map((v) => (
//                 <div
//                   key={v.VendorId}
//                   className="flex items-center gap-4 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3"
//                 >
//                   <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">
//                     {v.VendorName.charAt(0).toUpperCase()}
//                   </div>
//                   <div>
//                     <p className="text-slate-100 font-medium text-sm">{v.VendorName}</p>
//                     <p className="text-slate-500 text-xs">{v.Email}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </section>
//   );
// }

// export default ChatAgent;



//===============================



// import { useState, useRef, useEffect } from "react";
// import { getVendors } from "../services/api";
// import type { Vendor } from "../types/vendor";

// interface Message {
//   id: number;
//   role: "bot" | "user";
//   text: string;
//   results?: Vendor[];
// }

// let msgId = 0;

// function ChatAgent() {
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       id: msgId++,
//       role: "bot",
//       text: "Hello! I'm your Vendor Portal assistant. Search for a vendor by name and I'll show you their details. You can type an exact name or a partial name.",
//     },
//   ]);
//   const [query, setQuery] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [inputFocused, setInputFocused] = useState(false);
//   const bottomRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const search = async () => {
//     const q = query.trim();
//     if (!q) return;

//     const userMsg: Message = { id: msgId++, role: "user", text: q };
//     setMessages((prev) => [...prev, userMsg]);
//     setQuery("");
//     setLoading(true);

//     try {
//       const vendors = await getVendors();
//       // Partial, case-insensitive match across name, email, company code
//       const filtered = vendors.filter(
//         (v) =>
//           v.VendorName.toLowerCase().includes(q.toLowerCase()) ||
//           v.Email.toLowerCase().includes(q.toLowerCase()) ||
//           v.CompanyCode.toLowerCase().includes(q.toLowerCase())
//       );

//       let text = "";
//       if (filtered.length === 0) {
//         text = `No vendors found matching "${q}". Try a different name or company code.`;
//       } else {
//         text = `Found ${filtered.length} vendor${filtered.length !== 1 ? "s" : ""} matching "${q}":`;
//       }

//       const botMsg: Message = {
//         id: msgId++,
//         role: "bot",
//         text,
//         results: filtered.length > 0 ? filtered : undefined,
//       };
//       setMessages((prev) => [...prev, botMsg]);
//     } catch {
//       setMessages((prev) => [
//         ...prev,
//         { id: msgId++, role: "bot", text: "Something went wrong while fetching vendors. Please try again." },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKey = (e: React.KeyboardEvent) => {
//     if (e.key === "Enter") search();
//   };

//   return (
//     <div
//       style={{
//         background: "#161b22",
//         border: "1px solid rgba(255,255,255,0.07)",
//         borderRadius: "16px",
//         overflow: "hidden",
//         display: "flex",
//         flexDirection: "column",
//       }}
//     >
//       {/* Messages */}
//       <div
//         style={{
//           padding: "24px",
//           minHeight: "360px",
//           maxHeight: "460px",
//           overflowY: "auto",
//           display: "flex",
//           flexDirection: "column",
//           gap: "16px",
//         }}
//       >
//         {messages.map((m) => (
//           <div key={m.id} style={{ display: "flex", gap: "12px", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
//             {/* Avatar */}
//             <div
//               style={{
//                 width: "32px",
//                 height: "32px",
//                 borderRadius: "8px",
//                 flexShrink: 0,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontSize: "12px",
//                 fontWeight: 600,
//                 ...(m.role === "bot"
//                   ? { background: "rgba(45,186,135,0.1)", color: "#2dba87", border: "1px solid rgba(45,186,135,0.2)" }
//                   : { background: "rgba(56,139,253,0.1)", color: "#388bfd", border: "1px solid rgba(56,139,253,0.2)" }),
//               }}
//             >
//               {m.role === "bot" ? "VP" : "U"}
//             </div>

//             {/* Bubble + Results */}
//             <div style={{ maxWidth: "75%", display: "flex", flexDirection: "column", gap: "8px" }}>
//               <div
//                 style={{
//                   padding: "12px 16px",
//                   borderRadius: "12px",
//                   fontSize: "14px",
//                   lineHeight: 1.65,
//                   ...(m.role === "bot"
//                     ? { background: "#1c2333", color: "#e6edf3" }
//                     : { background: "rgba(45,186,135,0.08)", color: "#e6edf3", border: "1px solid rgba(45,186,135,0.15)" }),
//                 }}
//               >
//                 {m.text}
//               </div>

//               {/* Vendor result cards */}
//               {m.results && m.results.length > 0 && (
//                 <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
//                   {m.results.map((v) => (
//                     <div
//                       key={v.VendorId}
//                       style={{
//                         background: "#0d1117",
//                         border: "1px solid rgba(255,255,255,0.07)",
//                         borderRadius: "10px",
//                         padding: "12px 14px",
//                         display: "flex",
//                         alignItems: "center",
//                         gap: "12px",
//                       }}
//                     >
//                       <div
//                         style={{
//                           width: "34px",
//                           height: "34px",
//                           borderRadius: "8px",
//                           background: "rgba(45,186,135,0.1)",
//                           border: "1px solid rgba(45,186,135,0.2)",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           fontSize: "12px",
//                           fontWeight: 600,
//                           color: "#2dba87",
//                           flexShrink: 0,
//                         }}
//                       >
//                         {v.VendorName.charAt(0).toUpperCase()}
//                       </div>
//                       <div style={{ flex: 1, minWidth: 0 }}>
//                         <p style={{ fontSize: "13px", fontWeight: 500, color: "#e6edf3", margin: 0 }}>{v.VendorName}</p>
//                         <p style={{ fontSize: "12px", color: "#8b949e", margin: 0 }}>{v.Email}</p>
//                       </div>
//                       <div style={{ textAlign: "right", flexShrink: 0 }}>
//                         {v.CompanyCode && (
//                           <p style={{ fontSize: "11px", fontFamily: "monospace", color: "#8b949e", margin: "0 0 3px" }}>{v.CompanyCode}</p>
//                         )}
//                         {v.Status && (
//                           <span
//                             style={{
//                               fontSize: "10px",
//                               fontWeight: 500,
//                               padding: "2px 8px",
//                               borderRadius: "20px",
//                               ...(v.Status === "Active"
//                                 ? { background: "rgba(45,186,135,0.1)", color: "#2dba87" }
//                                 : v.Status.includes("Pending")
//                                 ? { background: "rgba(210,153,34,0.1)", color: "#d29922" }
//                                 : { background: "rgba(139,148,158,0.1)", color: "#8b949e" }),
//                             }}
//                           >
//                             {v.Status}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}

//         {/* Typing indicator */}
//         {loading && (
//           <div style={{ display: "flex", gap: "12px" }}>
//             <div
//               style={{
//                 width: "32px",
//                 height: "32px",
//                 borderRadius: "8px",
//                 flexShrink: 0,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontSize: "12px",
//                 fontWeight: 600,
//                 background: "rgba(45,186,135,0.1)",
//                 color: "#2dba87",
//                 border: "1px solid rgba(45,186,135,0.2)",
//               }}
//             >
//               VP
//             </div>
//             <div
//               style={{
//                 padding: "14px 18px",
//                 borderRadius: "12px",
//                 background: "#1c2333",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "5px",
//               }}
//             >
//               {[0, 0.2, 0.4].map((delay, i) => (
//                 <span
//                   key={i}
//                   style={{
//                     width: "6px",
//                     height: "6px",
//                     borderRadius: "50%",
//                     background: "#8b949e",
//                     display: "inline-block",
//                     animation: `bounce 1.2s ${delay}s infinite`,
//                   }}
//                 />
//               ))}
//             </div>
//           </div>
//         )}

//         <div ref={bottomRef} />
//       </div>

//       {/* Input Row */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: "12px",
//           padding: "16px 20px",
//           borderTop: "1px solid rgba(255,255,255,0.07)",
//           background: "#0d1117",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Search vendor by name, email, or company code..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onKeyDown={handleKey}
//           onFocus={() => setInputFocused(true)}
//           onBlur={() => setInputFocused(false)}
//           disabled={loading}
//           style={{
//             flex: 1,
//             background: "#161b22",
//             border: `1px solid ${inputFocused ? "rgba(45,186,135,0.4)" : "rgba(255,255,255,0.07)"}`,
//             borderRadius: "8px",
//             padding: "11px 16px",
//             fontSize: "14px",
//             color: "#e6edf3",
//             fontFamily: "'DM Sans', sans-serif",
//             outline: "none",
//             transition: "border-color 0.15s",
//           }}
//         />
//         <button
//           onClick={search}
//           disabled={loading || !query.trim()}
//           style={{
//             background: loading || !query.trim() ? "rgba(45,186,135,0.4)" : "#2dba87",
//             color: "#0d1117",
//             border: "none",
//             borderRadius: "8px",
//             padding: "11px 22px",
//             fontSize: "14px",
//             fontWeight: 600,
//             cursor: loading || !query.trim() ? "not-allowed" : "pointer",
//             fontFamily: "'DM Sans', sans-serif",
//             whiteSpace: "nowrap",
//             transition: "opacity 0.15s",
//           }}
//         >
//           Send →
//         </button>
//       </div>

//       <style>{`
//         @keyframes bounce {
//           0%, 60%, 100% { transform: translateY(0); }
//           30% { transform: translateY(-5px); }
//         }
//       `}</style>
//     </div>
//   );
// }

// export default ChatAgent;

//==========================================================

// import { useState, useRef, useEffect } from "react";
// import { getVendors } from "../services/api";
// import type { Vendor } from "../types/vendor";

// interface Message {
//   id: number;
//   role: "bot" | "user";
//   text: string;
//   results?: Vendor[];
// }

// let msgId = 0;

// function ChatAgent() {
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       id: msgId++,
//       role: "bot",
//       text: "Hello! I'm your Vendor Portal assistant. Search for a vendor by name and I'll show you their details. You can type an exact name or a partial name.",
//     },
//   ]);
//   const [query, setQuery] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [inputFocused, setInputFocused] = useState(false);
//   const bottomRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const search = async () => {
//     const q = query.trim();
//     if (!q) return;

//     const userMsg: Message = { id: msgId++, role: "user", text: q };
//     setMessages((prev) => [...prev, userMsg]);
//     setQuery("");
//     setLoading(true);

//     try {
//       const vendors = await getVendors();
//       // Partial, case-insensitive match across name, email, company code
//       const filtered = vendors.filter(
//         (v) =>
//           v.VendorName.toLowerCase().includes(q.toLowerCase()) ||
//           v.Email.toLowerCase().includes(q.toLowerCase()) ||
//           v.CompanyCode.toLowerCase().includes(q.toLowerCase())
//       );

//       let text = "";
//       if (filtered.length === 0) {
//         text = `No vendors found matching "${q}". Try a different name or company code.`;
//       } else {
//         text = `Found ${filtered.length} vendor${filtered.length !== 1 ? "s" : ""} matching "${q}":`;
//       }

//       const botMsg: Message = {
//         id: msgId++,
//         role: "bot",
//         text,
//         results: filtered.length > 0 ? filtered : undefined,
//       };
//       setMessages((prev) => [...prev, botMsg]);
//     } catch {
//       setMessages((prev) => [
//         ...prev,
//         { id: msgId++, role: "bot", text: "Something went wrong while fetching vendors. Please try again." },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKey = (e: React.KeyboardEvent) => {
//     if (e.key === "Enter") search();
//   };

//   return (
//     <div
//       style={{
//         background: "#161b22",
//         border: "1px solid rgba(255,255,255,0.07)",
//         borderRadius: "16px",
//         overflow: "hidden",
//         display: "flex",
//         flexDirection: "column",
//       }}
//     >
//       {/* Messages */}
//       <div
//         style={{
//           padding: "24px",
//           minHeight: "360px",
//           maxHeight: "460px",
//           overflowY: "auto",
//           display: "flex",
//           flexDirection: "column",
//           gap: "16px",
//         }}
//       >
//         {messages.map((m) => (
//           <div key={m.id} style={{ display: "flex", gap: "12px", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
//             {/* Avatar */}
//             <div
//               style={{
//                 width: "32px",
//                 height: "32px",
//                 borderRadius: "8px",
//                 flexShrink: 0,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontSize: "12px",
//                 fontWeight: 600,
//                 ...(m.role === "bot"
//                   ? { background: "rgba(45,186,135,0.1)", color: "#2dba87", border: "1px solid rgba(45,186,135,0.2)" }
//                   : { background: "rgba(56,139,253,0.1)", color: "#388bfd", border: "1px solid rgba(56,139,253,0.2)" }),
//               }}
//             >
//               {m.role === "bot" ? "VP" : "U"}
//             </div>

//             {/* Bubble + Results */}
//             <div style={{ maxWidth: "75%", display: "flex", flexDirection: "column", gap: "8px" }}>
//               <div
//                 style={{
//                   padding: "12px 16px",
//                   borderRadius: "12px",
//                   fontSize: "14px",
//                   lineHeight: 1.65,
//                   ...(m.role === "bot"
//                     ? { background: "#1c2333", color: "#e6edf3" }
//                     : { background: "rgba(45,186,135,0.08)", color: "#e6edf3", border: "1px solid rgba(45,186,135,0.15)" }),
//                 }}
//               >
//                 {m.text}
//               </div>

//               {/* Vendor result cards */}
//               {m.results && m.results.length > 0 && (
//                 <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
//                   {m.results.map((v) => (
//                     <div
//                       key={v.VendorId}
//                       style={{
//                         background: "#0d1117",
//                         border: "1px solid rgba(255,255,255,0.07)",
//                         borderRadius: "10px",
//                         padding: "12px 14px",
//                         display: "flex",
//                         alignItems: "center",
//                         gap: "12px",
//                       }}
//                     >
//                       <div
//                         style={{
//                           width: "34px",
//                           height: "34px",
//                           borderRadius: "8px",
//                           background: "rgba(45,186,135,0.1)",
//                           border: "1px solid rgba(45,186,135,0.2)",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           fontSize: "12px",
//                           fontWeight: 600,
//                           color: "#2dba87",
//                           flexShrink: 0,
//                         }}
//                       >
//                         {v.VendorName.charAt(0).toUpperCase()}
//                       </div>
//                       <div style={{ flex: 1, minWidth: 0 }}>
//                         <p style={{ fontSize: "13px", fontWeight: 500, color: "#e6edf3", margin: 0 }}>{v.VendorName}</p>
//                         <p style={{ fontSize: "12px", color: "#8b949e", margin: 0 }}>{v.Email}</p>
//                       </div>
//                       <div style={{ textAlign: "right", flexShrink: 0 }}>
//                         {v.CompanyCode && (
//                           <p style={{ fontSize: "11px", fontFamily: "monospace", color: "#8b949e", margin: "0 0 3px" }}>{v.CompanyCode}</p>
//                         )}
//                         {v.Status && (
//                           <span
//                             style={{
//                               fontSize: "10px",
//                               fontWeight: 500,
//                               padding: "2px 8px",
//                               borderRadius: "20px",
//                               ...(v.Status === "A"
//                                 ? { background: "rgba(45,186,135,0.1)", color: "#2dba87" }
//                                 : v.Status === "B"
//                                 ? { background: "rgba(248,81,73,0.1)", color: "#f85149" }
//                                 : { background: "rgba(139,148,158,0.1)", color: "#8b949e" }),
//                             }}
//                           >
//                             {{ A: "Active", I: "Inactive", B: "Blocked" }[v.Status] ?? v.Status}
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}

//         {/* Typing indicator */}
//         {loading && (
//           <div style={{ display: "flex", gap: "12px" }}>
//             <div
//               style={{
//                 width: "32px",
//                 height: "32px",
//                 borderRadius: "8px",
//                 flexShrink: 0,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontSize: "12px",
//                 fontWeight: 600,
//                 background: "rgba(45,186,135,0.1)",
//                 color: "#2dba87",
//                 border: "1px solid rgba(45,186,135,0.2)",
//               }}
//             >
//               VP
//             </div>
//             <div
//               style={{
//                 padding: "14px 18px",
//                 borderRadius: "12px",
//                 background: "#1c2333",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "5px",
//               }}
//             >
//               {[0, 0.2, 0.4].map((delay, i) => (
//                 <span
//                   key={i}
//                   style={{
//                     width: "6px",
//                     height: "6px",
//                     borderRadius: "50%",
//                     background: "#8b949e",
//                     display: "inline-block",
//                     animation: `bounce 1.2s ${delay}s infinite`,
//                   }}
//                 />
//               ))}
//             </div>
//           </div>
//         )}

//         <div ref={bottomRef} />
//       </div>

//       {/* Input Row */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: "12px",
//           padding: "16px 20px",
//           borderTop: "1px solid rgba(255,255,255,0.07)",
//           background: "#0d1117",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Search vendor by name, email, or company code..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onKeyDown={handleKey}
//           onFocus={() => setInputFocused(true)}
//           onBlur={() => setInputFocused(false)}
//           disabled={loading}
//           style={{
//             flex: 1,
//             background: "#161b22",
//             border: `1px solid ${inputFocused ? "rgba(45,186,135,0.4)" : "rgba(255,255,255,0.07)"}`,
//             borderRadius: "8px",
//             padding: "11px 16px",
//             fontSize: "14px",
//             color: "#e6edf3",
//             fontFamily: "'DM Sans', sans-serif",
//             outline: "none",
//             transition: "border-color 0.15s",
//           }}
//         />
//         <button
//           onClick={search}
//           disabled={loading || !query.trim()}
//           style={{
//             background: loading || !query.trim() ? "rgba(45,186,135,0.4)" : "#2dba87",
//             color: "#0d1117",
//             border: "none",
//             borderRadius: "8px",
//             padding: "11px 22px",
//             fontSize: "14px",
//             fontWeight: 600,
//             cursor: loading || !query.trim() ? "not-allowed" : "pointer",
//             fontFamily: "'DM Sans', sans-serif",
//             whiteSpace: "nowrap",
//             transition: "opacity 0.15s",
//           }}
//         >
//           Send →
//         </button>
//       </div>

//       <style>{`
//         @keyframes bounce {
//           0%, 60%, 100% { transform: translateY(0); }
//           30% { transform: translateY(-5px); }
//         }
//       `}</style>
//     </div>
//   );
// }

// export default ChatAgent;


import { useState, useRef, useEffect } from "react";
import { getVendors } from "../services/api";
import type { Vendor } from "../types/vendor";

interface Message {
  id: number;
  role: "bot" | "user";
  text: string;
  vendors?: Vendor[];
  isError?: boolean;
}

let msgId = 0;

const STATUS_LABEL: Record<string, string> = { A: "Active", I: "Inactive", B: "Blocked" };

function statusChipStyle(status: string): React.CSSProperties {
  switch (status) {
    case "A": return { background: "rgba(45,186,135,0.12)", color: "#2dba87", border: "1px solid rgba(45,186,135,0.25)" };
    case "I": return { background: "rgba(139,148,158,0.12)", color: "#8b949e", border: "1px solid rgba(139,148,158,0.2)" };
    case "B": return { background: "rgba(248,81,73,0.12)", color: "#f85149", border: "1px solid rgba(248,81,73,0.25)" };
    default:  return { background: "rgba(139,148,158,0.12)", color: "#8b949e", border: "1px solid rgba(139,148,158,0.2)" };
  }
}

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase();
}

/* ── Vendor Detail Card (in chat) ── */
function VendorCard({ v }: { v: Vendor }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{
      background: "#0d1117",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "12px",
      overflow: "hidden",
      transition: "border-color 0.15s",
    }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
    >
      {/* Card header */}
      <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: "36px", height: "36px", borderRadius: "9px", flexShrink: 0,
          background: "rgba(45,186,135,0.1)", border: "1px solid rgba(45,186,135,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "12px", fontWeight: 700, color: "#2dba87",
        }}>
          {initials(v.VendorName)}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#e6edf3", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {v.VendorName}
          </p>
          <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#8b949e", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {v.Email}
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <span style={{ fontSize: "10px", fontWeight: 500, padding: "3px 8px", borderRadius: "20px", ...statusChipStyle(v.Status) }}>
            {STATUS_LABEL[v.Status] ?? v.Status}
          </span>
          <button
            onClick={() => setExpanded((x) => !x)}
            style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "6px", width: "26px", height: "26px",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "#8b949e", transition: "all 0.15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#e6edf3"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#8b949e"; }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "12px 14px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 16px" }}>
          {[
            { label: "Vendor ID",    value: v.VendorId,          mono: true },
            { label: "Company Code", value: v.CompanyCode || "—", mono: true },
            { label: "Phone",        value: v.PhoneNumber  || "—" },
            { label: "GST Number",   value: v.GstNumber    || "—", mono: true },
            { label: "PAN Number",   value: v.PanNumber    || "—", mono: true },
            { label: "Address",      value: v.Address      || "—", full: true },
          ].map((f) => (
            <div key={f.label} style={{ gridColumn: (f as any).full ? "1 / -1" : "auto" }}>
              <p style={{ margin: "0 0 3px", fontSize: "10px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8b949e" }}>
                {f.label}
              </p>
              <p style={{ margin: 0, fontSize: "12px", color: "#e6edf3", fontFamily: f.mono ? "monospace" : "'DM Sans', sans-serif", wordBreak: "break-all" }}>
                {f.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Suggested prompts ── */
const SUGGESTIONS = [
  "How many active vendors do we have?",
  "Show me all blocked vendors",
  "Which vendor has GST number starting with 27?",
  "List vendors with abc@gmail.com",
  "Give me a summary of all vendors",
];

/* ── Main Component ── */
function ChatAgent() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: msgId++,
      role: "bot",
      text: "Hi! I'm your AI-powered Vendor Assistant. Ask me anything about your vendors — I can find records, filter by status, summarise data, or answer detailed questions.",
    },
  ]);
  const [query, setQuery]           = useState("");
  const [loading, setLoading]       = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    const q = text.trim();
    if (!q || loading) return;

    setQuery("");
    setShowSuggestions(false);

    // Add user message
    setMessages((prev) => [...prev, { id: msgId++, role: "user", text: q }]);
    setLoading(true);

    try {
      // Fetch all vendors to give AI full context
      const vendors = await getVendors();

      const vendorContext = JSON.stringify(
        vendors.map((v) => ({
          id: v.VendorId,
          name: v.VendorName,
          email: v.Email,
          phone: v.PhoneNumber,
          gst: v.GstNumber,
          pan: v.PanNumber,
          companyCode: v.CompanyCode,
          address: v.Address,
          status: STATUS_LABEL[v.Status] ?? v.Status,
        })),
        null,
        2
      );

      const systemPrompt = `You are an intelligent assistant for a Vendor Portal system. You have access to the complete vendor database below.

VENDOR DATABASE:
${vendorContext}

Your job:
- Answer questions about vendors accurately using the data above
- If asked to find/show/list vendors, always end your response with a JSON block listing the matching vendor IDs
- Format: <vendors>[1,2,3]</vendors> (use the numeric vendor id values)
- For summary/count questions, just answer in plain text — no vendor block needed
- Keep answers concise, helpful, and professional
- If no vendors match, say so clearly
- Never make up data that isn't in the database`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [{ role: "user", content: q }],
        }),
      });

      const data = await response.json();
      const raw: string = data.content?.map((c: any) => c.text || "").join("") ?? "";

      // Extract vendor IDs from <vendors>[...]</vendors> tag if present
      const vendorMatch = raw.match(/<vendors>(\[.*?\])<\/vendors>/s);
      let matchedVendors: Vendor[] = [];
      let displayText = raw.replace(/<vendors>.*?<\/vendors>/s, "").trim();

      if (vendorMatch) {
        try {
          const ids: string[] = JSON.parse(vendorMatch[1]).map(String);
          matchedVendors = vendors.filter((v) => ids.includes(String(v.VendorId)));
        } catch {
          // ignore parse error
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: msgId++,
          role: "bot",
          text: displayText,
          vendors: matchedVendors.length > 0 ? matchedVendors : undefined,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: msgId++,
          role: "bot",
          text: "Sorry, I couldn't process your request. Please check your connection and try again.",
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(query);
    }
  };

  return (
    <div style={{ background: "#161b22", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", overflow: "hidden", display: "flex", flexDirection: "column" }}>

      {/* Chat messages */}
      <div style={{ padding: "24px", minHeight: "400px", maxHeight: "520px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>

        {messages.map((m) => (
          <div key={m.id} style={{ display: "flex", gap: "12px", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
            {/* Avatar */}
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "11px", fontWeight: 700,
              ...(m.role === "bot"
                ? { background: "rgba(45,186,135,0.1)", color: "#2dba87", border: "1px solid rgba(45,186,135,0.2)" }
                : { background: "rgba(56,139,253,0.1)", color: "#388bfd", border: "1px solid rgba(56,139,253,0.2)" }),
            }}>
              {m.role === "bot" ? "AI" : "U"}
            </div>

            {/* Bubble + vendor cards */}
            <div style={{ maxWidth: "78%", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{
                padding: "12px 16px", borderRadius: "12px", fontSize: "14px", lineHeight: 1.7,
                ...(m.role === "bot"
                  ? { background: m.isError ? "rgba(248,81,73,0.08)" : "#1c2333", color: "#e6edf3", border: m.isError ? "1px solid rgba(248,81,73,0.2)" : "none" }
                  : { background: "rgba(45,186,135,0.08)", color: "#e6edf3", border: "1px solid rgba(45,186,135,0.15)" }),
              }}>
                {/* Render newlines */}
                {m.text.split("\n").map((line, i) => (
                  <span key={i}>{line}{i < m.text.split("\n").length - 1 && <br />}</span>
                ))}
              </div>

              {/* Vendor cards */}
              {m.vendors && m.vendors.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <p style={{ margin: "0 0 4px", fontSize: "11px", color: "#8b949e", fontWeight: 500 }}>
                    {m.vendors.length} vendor{m.vendors.length !== 1 ? "s" : ""} found — click ↓ to expand details
                  </p>
                  {m.vendors.map((v) => <VendorCard key={v.VendorId} v={v} />)}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {loading && (
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, background: "rgba(45,186,135,0.1)", color: "#2dba87", border: "1px solid rgba(45,186,135,0.2)" }}>AI</div>
            <div style={{ padding: "14px 18px", borderRadius: "12px", background: "#1c2333", display: "flex", alignItems: "center", gap: "5px" }}>
              {[0, 0.18, 0.36].map((delay, i) => (
                <span key={i} style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#8b949e", display: "inline-block", animation: `bounce 1.1s ${delay}s infinite` }} />
              ))}
            </div>
          </div>
        )}

        {/* Suggested prompts (only on first load) */}
        {showSuggestions && messages.length === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <p style={{ margin: 0, fontSize: "11px", color: "#8b949e", fontWeight: 500 }}>Try asking:</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  style={{
                    background: "#1c2333", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "20px", padding: "7px 14px",
                    fontSize: "12px", color: "#8b949e", cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(45,186,135,0.35)"; e.currentTarget.style.color = "#2dba87"; e.currentTarget.style.background = "rgba(45,186,135,0.06)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#8b949e"; e.currentTarget.style.background = "#1c2333"; }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 20px", borderTop: "1px solid rgba(255,255,255,0.07)", background: "#0d1117" }}>
        <input
          type="text"
          placeholder="Ask anything about your vendors..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKey}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
          disabled={loading}
          style={{
            flex: 1, background: "#161b22",
            border: `1px solid ${inputFocused ? "rgba(45,186,135,0.4)" : "rgba(255,255,255,0.07)"}`,
            borderRadius: "8px", padding: "11px 16px", fontSize: "14px",
            color: "#e6edf3", fontFamily: "'DM Sans', sans-serif",
            outline: "none", transition: "border-color 0.15s",
          }}
        />
        <button
          onClick={() => sendMessage(query)}
          disabled={loading || !query.trim()}
          style={{
            background: loading || !query.trim() ? "rgba(45,186,135,0.35)" : "#2dba87",
            color: "#0d1117", border: "none", borderRadius: "8px",
            padding: "11px 20px", fontSize: "14px", fontWeight: 600,
            cursor: loading || !query.trim() ? "not-allowed" : "pointer",
            fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap",
            display: "flex", alignItems: "center", gap: "6px", transition: "background 0.15s",
          }}
        >
          {loading ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: "spin 1s linear infinite" }}>
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
          ) : (
            <>Send <span>→</span></>
          )}
        </button>
      </div>

      <style>{`
        @keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-5px)} }
        @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      `}</style>
    </div>
  );
}

export default ChatAgent;