import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-context-B4MmmFkd.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as Copy, J as Car, P as DollarSign, V as CircleAlert, X as Calendar, c as TrendingUp, f as Share2, h as Plus, r as Wallet } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as formatBRL } from "./format-DcWmc8NM.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as format, c as endOfMonth, d as startOfDay, s as startOfMonth } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-CmJSM34F.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DashboardPage() {
	const { isAdmin } = useAuth();
	const { data: stats } = useQuery({
		queryKey: ["dashboard-stats"],
		queryFn: async () => {
			const now = /* @__PURE__ */ new Date();
			const monthStart = startOfMonth(now).toISOString();
			const monthEnd = endOfMonth(now).toISOString();
			const todayStart = startOfDay(now).toISOString();
			const monthStartDate = format(startOfMonth(now), "yyyy-MM-dd");
			const [orders, todayApts, monthOrders, clients, expenses, receivable] = await Promise.all([
				supabase.from("service_orders").select("id, amount, status, created_at").gte("created_at", monthStart).lte("created_at", monthEnd),
				supabase.from("appointments").select("id").gte("starts_at", todayStart),
				supabase.from("service_orders").select("amount").gte("created_at", monthStart).lte("created_at", monthEnd).eq("status", "concluido"),
				supabase.from("clients").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("expenses").select("amount").gte("expense_date", monthStartDate),
				supabase.from("service_orders").select("amount").eq("payment_method", "pendente").not("status", "eq", "cancelado")
			]);
			const revenue = (monthOrders.data ?? []).reduce((s, o) => s + Number(o.amount ?? 0), 0);
			const completedCount = (orders.data ?? []).filter((o) => o.status === "concluido").length;
			const ticket = completedCount ? revenue / completedCount : 0;
			const expensesTotal = (expenses.data ?? []).reduce((s, e) => s + Number(e.amount ?? 0), 0);
			const receivableTotal = (receivable.data ?? []).reduce((s, o) => s + Number(o.amount ?? 0), 0);
			return {
				revenue,
				completedCount,
				ticket,
				clientsCount: clients.count ?? 0,
				todayApts: todayApts.data?.length ?? 0,
				expensesTotal,
				receivableTotal,
				result: revenue - expensesTotal
			};
		}
	});
	const { data: todayAppointments } = useQuery({
		queryKey: ["today-appointments"],
		queryFn: async () => {
			const start = startOfDay(/* @__PURE__ */ new Date()).toISOString();
			const end = new Date(startOfDay(/* @__PURE__ */ new Date()).getTime() + 864e5).toISOString();
			const { data } = await supabase.from("appointments").select("id, title, starts_at, status, clients(name), vehicles(model, plate)").gte("starts_at", start).lt("starts_at", end).not("status", "eq", "cancelado").order("starts_at");
			return data ?? [];
		}
	});
	const { data: activeOrders } = useQuery({
		queryKey: ["active-orders"],
		queryFn: async () => {
			const { data } = await supabase.from("service_orders").select("id, order_number, service_name, status, amount, created_at, clients(name), vehicles(model, brand, plate)").in("status", [
				"pendente",
				"confirmado",
				"em_andamento"
			]).order("created_at", { ascending: false }).limit(6);
			return data ?? [];
		}
	});
	const [ordersTab, setOrdersTab] = (0, import_react.useState)("andamento");
	const { data: budgetOrders } = useQuery({
		queryKey: ["budget-orders"],
		queryFn: async () => {
			const { data } = await supabase.from("service_orders").select("id, order_number, service_name, status, amount, created_at, clients(name), vehicles(model, brand, plate)").eq("status", "orcamento").order("created_at", { ascending: false }).limit(20);
			return data ?? [];
		},
		enabled: ordersTab === "orcamentos"
	});
	const listedOrders = ordersTab === "andamento" ? activeOrders : budgetOrders;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "page-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl md:text-3xl font-display font-bold",
						children: "Painel Geral"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-1 text-sm",
						children: "Visão completa do estúdio hoje"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "page-actions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "w-full sm:w-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/ordens",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-2" }), "Nova OS"]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicBookingLinkCard, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-5",
				children: [
					isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Faturamento / Mês",
						value: formatBRL(stats?.revenue ?? 0),
						icon: DollarSign,
						accent: true
					}),
					isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Ticket Médio",
						value: formatBRL(stats?.ticket ?? 0),
						icon: TrendingUp
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Concluídos no Mês",
						value: String(stats?.completedCount ?? 0),
						icon: Car
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Agendados Hoje",
						value: String(stats?.todayApts ?? 0),
						icon: Calendar
					})
				]
			}),
			isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-5 mb-8 md:mb-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "A receber",
						value: formatBRL(stats?.receivableTotal ?? 0),
						icon: CircleAlert
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Despesas / Mês",
						value: formatBRL(stats?.expensesTotal ?? 0),
						icon: Wallet
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Resultado / Mês",
						value: formatBRL(stats?.result ?? 0),
						icon: TrendingUp,
						accent: (stats?.result ?? 0) >= 0
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-12 gap-6 md:gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "col-span-12 lg:col-span-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 bg-secondary/40 border border-border rounded-lg p-1 overflow-x-auto max-w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setOrdersTab("andamento"),
									className: `px-3 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap transition-colors ${ordersTab === "andamento" ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground"}`,
									children: "Em andamento"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setOrdersTab("orcamentos"),
									className: `px-3 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap transition-colors ${ordersTab === "orcamentos" ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground"}`,
									children: "Orçamentos"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/ordens",
								className: "text-xs font-semibold text-primary self-start sm:self-auto shrink-0",
								children: "Ver todas →"
							})]
						}),
						(!listedOrders || listedOrders.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-card/50 border border-border rounded-xl p-8 md:p-10 text-center text-muted-foreground text-sm",
							children: ordersTab === "andamento" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Nenhuma ordem em andamento.",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/ordens",
									className: "text-primary font-medium",
									children: "Crie a primeira"
								}),
								"."
							] }) : "Nenhum orçamento registrado ainda."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: listedOrders?.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card/50 p-4 rounded-xl border border-border flex items-center gap-3 md:gap-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "size-12 md:size-14 rounded-lg bg-secondary border border-border shrink-0 grid place-items-center text-xs font-mono text-muted-foreground",
										children: ["#", String(o.order_number).padStart(4, "0")]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-start mb-1 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-semibold truncate text-sm md:text-base",
												children: o.vehicles ? `${o.vehicles.brand ?? ""} ${o.vehicles.model ?? ""}`.trim() : "Veículo não vinculado"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: o.status })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs md:text-sm text-muted-foreground truncate",
											children: [
												o.clients?.name ?? "—",
												" · ",
												o.service_name,
												o.vehicles?.plate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "ml-2 font-mono text-xs",
													children: o.vehicles.plate
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-right shrink-0 hidden sm:block min-w-20",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold font-display",
											children: formatBRL(Number(o.amount))
										})
									})
								]
							}, o.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "col-span-12 lg:col-span-4 space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card p-5 md:p-6 rounded-2xl border border-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-center mb-4 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base md:text-lg font-display font-bold",
									children: "Agenda de hoje"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/agenda",
									className: "text-xs text-primary font-semibold shrink-0",
									children: "Ver agenda"
								})]
							}),
							(!todayAppointments || todayAppointments.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground py-4 text-center",
								children: "Nenhum agendamento pra hoje."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: todayAppointments?.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 p-2.5 rounded-lg bg-secondary/40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-mono font-bold text-primary shrink-0 w-11",
											children: new Date(a.starts_at).toLocaleTimeString("pt-BR", {
												hour: "2-digit",
												minute: "2-digit"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium truncate",
												children: a.clients?.name ?? a.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground truncate",
												children: a.vehicles?.model ?? a.title
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: a.status })
									]
								}, a.id))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card p-5 md:p-6 rounded-2xl border border-border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base md:text-lg font-display font-bold mb-4",
							children: "Atalhos rápidos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLink, {
									to: "/agenda",
									label: "Abrir agenda"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLink, {
									to: "/clientes",
									label: "Cadastrar cliente"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLink, {
									to: "/veiculos",
									label: "Cadastrar veículo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLink, {
									to: "/galeria",
									label: "Ver galeria antes/depois"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickLink, {
									to: "/financeiro",
									label: "Conferir financeiro"
								})
							]
						})]
					})]
				})]
			})
		]
	});
}
function StatCard({ label, value, icon: Icon, accent }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `p-4 md:p-5 rounded-xl border ${accent ? "bg-primary/10 border-primary/30" : "bg-card border-border"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between mb-2 gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] md:text-xs font-semibold text-muted-foreground uppercase tracking-wider leading-tight",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `size-4 shrink-0 ${accent ? "text-primary" : "text-muted-foreground"}` })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-lg md:text-2xl font-display font-bold leading-tight break-words",
			children: value
		})]
	});
}
function QuickLink({ to, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "flex items-center justify-between p-3 rounded-lg bg-secondary/40 hover:bg-secondary text-sm font-medium transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-primary",
			children: "→"
		})]
	});
}
function StatusPill({ status }) {
	const map = {
		orcamento: "border-warning/40 text-warning",
		pendente: "border-muted-foreground/30 text-muted-foreground",
		confirmado: "border-info/40 text-info",
		em_andamento: "border-primary/40 text-primary",
		concluido: "border-success/40 text-success",
		cancelado: "border-destructive/40 text-destructive"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `px-2 py-0.5 border text-[10px] font-bold rounded-full uppercase tracking-tighter shrink-0 ${map[status] ?? map.pendente}`,
		children: {
			orcamento: "Orçamento",
			pendente: "Pendente",
			confirmado: "Confirmado",
			em_andamento: "Em andamento",
			concluido: "Concluído",
			cancelado: "Cancelado"
		}[status] ?? status
	});
}
function PublicBookingLinkCard() {
	const url = typeof window !== "undefined" ? `${window.location.origin}/agendar` : "/agendar";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 md:mb-8 bg-card border border-border rounded-xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "size-11 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-5 text-primary" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold text-sm",
					children: "Link público de agendamento"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground break-all",
					children: [
						"Compartilhe com clientes:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground font-mono",
							children: url
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2 w-full sm:w-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					className: "flex-1 sm:flex-none",
					onClick: () => {
						navigator.clipboard.writeText(url);
						toast.success("Link copiado!");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5 mr-1.5" }), " Copiar"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "sm",
					className: "flex-1 sm:flex-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/agendar",
						target: "_blank",
						rel: "noreferrer",
						children: "Abrir"
					})
				})]
			})
		]
	});
}
//#endregion
export { StatusPill, DashboardPage as component };
