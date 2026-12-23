import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { G as ChevronDown, K as Check, m as Search, t as X } from "../_libs/lucide-react.mjs";
import { t as formatBRL } from "./format-DcWmc8NM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ServiceMultiSelect-AqxypEbb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Verifica se existe conflito de horário entre agendamentos e ordens de serviço em andamento.
* Um agendamento novo não pode coincidir com outro agendamento nem com uma OS que já está
* ocupando aquele horário (e vice-versa).
*/
async function checkScheduleConflict(opts) {
	const startsIso = opts.startsAt.toISOString();
	const endsIso = opts.endsAt.toISOString();
	let apptQuery = supabase.from("appointments").select("id, title").not("status", "eq", "cancelado").lt("starts_at", endsIso).gt("ends_at", startsIso).limit(1);
	if (opts.excludeAppointmentId) apptQuery = apptQuery.neq("id", opts.excludeAppointmentId);
	const { data: apptConflicts, error: apptErr } = await apptQuery;
	if (apptErr) throw new Error(apptErr.message);
	if (apptConflicts && apptConflicts.length > 0) return {
		conflict: true,
		reason: `Já existe um agendamento (${apptConflicts[0].title}) nesse horário.`
	};
	let osQuery = supabase.from("service_orders").select("id, service_name, order_number").not("status", "in", "(cancelado,concluido)").not("starts_at", "is", null).lt("starts_at", endsIso).gt("ends_at", startsIso).limit(1);
	if (opts.excludeOrderId) osQuery = osQuery.neq("id", opts.excludeOrderId);
	const { data: osConflicts, error: osErr } = await osQuery;
	if (osErr) throw new Error(osErr.message);
	if (osConflicts && osConflicts.length > 0) return {
		conflict: true,
		reason: `A equipe já está ocupada com a OS #${String(osConflicts[0].order_number).padStart(4, "0")} (${osConflicts[0].service_name}) nesse horário.`
	};
	return { conflict: false };
}
function ServiceMultiSelect({ services, selectedIds, onToggle, placeholder = "Selecione os serviços" }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		function onClick(e) {
			if (ref.current && !ref.current.contains(e.target)) setOpen(false);
		}
		document.addEventListener("mousedown", onClick);
		return () => document.removeEventListener("mousedown", onClick);
	}, []);
	const filtered = (services ?? []).filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));
	const selected = (services ?? []).filter((s) => selectedIds.includes(s.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		ref,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setOpen((o) => !o),
				className: "w-full flex items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm h-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: selected.length ? "" : "text-muted-foreground",
					children: selected.length ? `${selected.length} serviço${selected.length > 1 ? "s" : ""} selecionado${selected.length > 1 ? "s" : ""}` : placeholder
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4 shrink-0 opacity-50" })]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute z-30 mt-1 w-full rounded-md border border-border bg-popover shadow-lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-2 border-b border-border flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-muted-foreground shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						autoFocus: true,
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Buscar serviço...",
						className: "w-full bg-transparent text-sm outline-none"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-56 overflow-y-auto py-1",
					children: [filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-3 py-2 text-xs text-muted-foreground",
						children: "Nenhum serviço encontrado."
					}), filtered.map((s) => {
						const active = selectedIds.includes(s.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onToggle(s.id),
							className: "w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary/60 text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `size-4 shrink-0 rounded border flex items-center justify-center ${active ? "bg-primary border-primary" : "border-input"}`,
									children: active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3 text-primary-foreground" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex-1 truncate",
									children: s.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground shrink-0",
									children: formatBRL(Number(s.price))
								})
							]
						}, s.id);
					})]
				})]
			}),
			selected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5 mt-2",
				children: selected.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs pl-2.5 pr-1.5 py-1 rounded-full bg-secondary/60 border border-border flex items-center gap-1",
					children: [s.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onToggle(s.id),
						className: "text-muted-foreground hover:text-destructive",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3" })
					})]
				}, s.id))
			})
		]
	});
}
//#endregion
export { checkScheduleConflict as n, ServiceMultiSelect as t };
