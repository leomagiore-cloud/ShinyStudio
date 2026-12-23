import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as Bell, B as CircleCheck, C as LoaderCircle, Q as CalendarClock, T as KeyRound, x as Mail, z as CircleX } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { r as formatDateTime } from "./format-DcWmc8NM.mjs";
import { n as confirmOnlineBooking, t as cancelOnlineBooking } from "./confirm-booking-CDqKaWO0.mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notificacoes-DOtlxCbv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TYPE_ICON = {
	agendamento_online: CalendarClock,
	email_alterado: Mail,
	senha_alterada: KeyRound
};
function NotificacoesPage() {
	const qc = useQueryClient();
	const [tab, setTab] = (0, import_react.useState)("lembretes");
	const [actingId, setActingId] = (0, import_react.useState)(null);
	const { data: notifications, isLoading } = useQuery({
		queryKey: ["notifications"],
		queryFn: async () => {
			const { data, error } = await supabase.from("notifications").select("*, appointments(id, status, starts_at, ends_at, title, client_id, vehicle_id)").order("created_at", { ascending: false }).limit(200);
			if (error) throw error;
			return data ?? [];
		},
		refetchInterval: 3e4
	});
	const handleConfirm = async (appt) => {
		setActingId(appt.id);
		try {
			await confirmOnlineBooking(appt);
			toast.success("Agendamento confirmado e O.S criada!");
			qc.invalidateQueries({ queryKey: ["notifications"] });
			qc.invalidateQueries({ queryKey: ["appointments"] });
			qc.invalidateQueries({ queryKey: ["orders"] });
		} catch (e) {
			toast.error(e.message ?? "Erro ao confirmar");
		} finally {
			setActingId(null);
		}
	};
	const handleCancel = async (appt) => {
		setActingId(appt.id);
		try {
			await cancelOnlineBooking(appt.id);
			toast.success("Agendamento cancelado");
			qc.invalidateQueries({ queryKey: ["notifications"] });
			qc.invalidateQueries({ queryKey: ["appointments"] });
		} catch (e) {
			toast.error(e.message ?? "Erro ao cancelar");
		} finally {
			setActingId(null);
		}
	};
	const lembretes = (notifications ?? []).filter((n) => n.type === "agendamento_online" && n.appointments?.status === "pendente");
	const list = tab === "lembretes" ? lembretes : notifications ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 md:p-8 max-w-3xl mx-auto space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-3xl font-display font-bold flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-7 text-primary" }), "Notificações"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mt-1",
				children: "Agendamentos pendentes e histórico de eventos do sistema."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2 border-b border-border",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setTab("lembretes"),
					className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "lembretes" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`,
					children: ["Lembretes ", lembretes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-1 text-destructive",
						children: [
							"(",
							lembretes.length,
							")"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setTab("historico"),
					className: `px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === "historico" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`,
					children: "Histórico"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [
					isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Carregando..."
					}),
					!isLoading && list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground py-8 text-center",
						children: tab === "lembretes" ? "Nenhum agendamento online aguardando confirmação." : "Nenhuma notificação ainda."
					}),
					list.map((n) => {
						const Icon = TYPE_ICON[n.type] ?? Bell;
						const isOnlineBooking = n.type === "agendamento_online";
						const status = n.appointments?.status;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-card border border-border rounded-xl p-4 flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "size-9 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-sm",
											children: n.title
										}), isOnlineBooking && status && status !== "pendente" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-[10px] px-2 py-0.5 rounded-full font-semibold flex items-center gap-1 ${status === "cancelado" ? "bg-destructive/15 text-destructive" : "bg-success/15 text-success"}`,
											children: [status === "cancelado" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }), status === "cancelado" ? "Cancelado" : "Confirmado"]
										})]
									}),
									n.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-0.5",
										children: n.body
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-muted-foreground/70 mt-1",
										children: formatDateTime(n.created_at)
									}),
									isOnlineBooking && status === "pendente" && n.appointments && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												disabled: actingId === n.appointments.id,
												onClick: () => handleConfirm(n.appointments),
												children: [actingId === n.appointments.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5 mr-1" }), "Confirmar"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "outline",
												disabled: actingId === n.appointments.id,
												onClick: () => handleCancel(n.appointments),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3.5 mr-1" }), "Cancelar"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/agenda",
												className: "text-xs font-semibold text-primary hover:underline ml-1",
												children: "Ver na agenda →"
											})
										]
									})
								]
							})]
						}, n.id);
					})
				]
			})
		]
	});
}
//#endregion
export { NotificacoesPage as component };
