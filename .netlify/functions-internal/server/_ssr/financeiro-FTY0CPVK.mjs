import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-context-B4MmmFkd.mjs";
import { n as StatusPill } from "./dashboard-CbfOYUvi.mjs";
import { C as LoaderCircle, _ as Pencil, h as Plus, l as TrendingDown, r as Wallet, u as Trash2 } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogFooter, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as formatDate, t as formatBRL } from "./format-DcWmc8NM.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as literalType, l as stringType, o as objectType, r as coerce } from "../_libs/zod.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as format, c as endOfMonth, d as startOfDay, f as startOfWeek, i as subDays, r as parseISO, s as startOfMonth, t as ptBR } from "../_libs/date-fns.mjs";
import { a as CartesianGrid, c as Cell, i as XAxis, l as ResponsiveContainer, n as BarChart, o as Bar, r as YAxis, s as Pie, t as PieChart, u as Tooltip } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/financeiro-FTY0CPVK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var labels = {
	dinheiro: "Dinheiro",
	pix: "PIX",
	cartao_credito: "Cartão crédito",
	cartao_debito: "Cartão débito",
	transferencia: "Transferência",
	convenio: "Convênio",
	pendente: "A receber"
};
var METHOD_COLORS = {
	dinheiro: "#22c55e",
	pix: "#06b6d4",
	cartao_credito: "#e11d48",
	cartao_debito: "#f97316",
	transferencia: "#a855f7",
	convenio: "#eab308",
	pendente: "#6b7280"
};
var PERIODS = [
	{
		value: "7",
		label: "Últimos 7 dias"
	},
	{
		value: "30",
		label: "Últimos 30 dias"
	},
	{
		value: "90",
		label: "Últimos 90 dias"
	},
	{
		value: "all",
		label: "Tudo"
	}
];
var EXPENSE_CATEGORIES = [
	"Gasolina",
	"Produtos",
	"Energia",
	"Aluguel",
	"Funcionário",
	"Manutenção",
	"Marketing",
	"Impostos",
	"Outros"
];
var expenseSchema = objectType({
	amount: coerce.number().positive("Valor deve ser maior que zero"),
	category: stringType().min(1),
	description: stringType().trim().max(500).optional().or(literalType("")),
	expense_date: stringType().min(1)
});
function FinanceiroPage() {
	const [tab, setTab] = (0, import_react.useState)("receitas");
	const [period, setPeriod] = (0, import_react.useState)("30");
	const [methodFilter, setMethodFilter] = (0, import_react.useState)("all");
	const { data: orders } = useQuery({
		queryKey: ["finance-orders"],
		queryFn: async () => (await supabase.from("service_orders").select("*, clients(name)").order("created_at", { ascending: false }).limit(500)).data ?? []
	});
	const now = /* @__PURE__ */ new Date();
	const dayStart = startOfDay(now).getTime();
	const weekStart = startOfWeek(now, { weekStartsOn: 1 }).getTime();
	const monthStart = startOfMonth(now).getTime();
	const periodStart = period === "all" ? 0 : startOfDay(subDays(now, Number(period) - 1)).getTime();
	const concluded = orders?.filter((o) => o.status === "concluido") ?? [];
	const sum = (list) => list.reduce((s, o) => s + Number(o.amount ?? 0), 0);
	const today = sum(concluded.filter((o) => new Date(o.completed_at ?? o.created_at).getTime() >= dayStart));
	const week = sum(concluded.filter((o) => new Date(o.completed_at ?? o.created_at).getTime() >= weekStart));
	const month = sum(concluded.filter((o) => new Date(o.completed_at ?? o.created_at).getTime() >= monthStart));
	const receivable = orders?.filter((o) => o.payment_method === "pendente" && o.status !== "cancelado") ?? [];
	sum(receivable);
	const periodConcluded = (0, import_react.useMemo)(() => concluded.filter((o) => {
		if (new Date(o.completed_at ?? o.created_at).getTime() < periodStart) return false;
		if (methodFilter !== "all" && o.payment_method !== methodFilter) return false;
		return true;
	}), [
		concluded,
		periodStart,
		methodFilter
	]);
	sum(periodConcluded);
	const byMethod = (0, import_react.useMemo)(() => {
		const map = {};
		for (const o of periodConcluded) {
			const m = o.payment_method ?? "pendente";
			map[m] = (map[m] ?? 0) + Number(o.amount ?? 0);
		}
		return Object.entries(map).map(([method, total]) => ({
			method,
			label: labels[method] ?? method,
			total
		})).sort((a, b) => b.total - a.total);
	}, [periodConcluded]);
	const byDay = (0, import_react.useMemo)(() => {
		const map = {};
		for (const o of periodConcluded) {
			const day = format(parseISO(o.completed_at ?? o.created_at), "dd/MM");
			map[day] = (map[day] ?? 0) + Number(o.amount ?? 0);
		}
		return Object.entries(map).map(([day, total]) => ({
			day,
			total
		}));
	}, [periodConcluded]);
	const filteredHistory = (0, import_react.useMemo)(() => (orders ?? []).filter((o) => methodFilter === "all" || o.payment_method === methodFilter), [orders, methodFilter]);
	const qc = useQueryClient();
	const { user } = useAuth();
	const [expenseMonth, setExpenseMonth] = (0, import_react.useState)(() => format(/* @__PURE__ */ new Date(), "yyyy-MM"));
	const [expenseOpen, setExpenseOpen] = (0, import_react.useState)(false);
	const [editingExpense, setEditingExpense] = (0, import_react.useState)(null);
	const [expenseForm, setExpenseForm] = (0, import_react.useState)({
		amount: "",
		category: "Produtos",
		description: "",
		expense_date: format(/* @__PURE__ */ new Date(), "yyyy-MM-dd")
	});
	const expenseRange = (0, import_react.useMemo)(() => {
		const base = parseISO(`${expenseMonth}-01`);
		return {
			from: format(startOfMonth(base), "yyyy-MM-dd"),
			to: format(endOfMonth(base), "yyyy-MM-dd")
		};
	}, [expenseMonth]);
	const { data: expenses = [], isLoading: expensesLoading } = useQuery({
		queryKey: [
			"expenses",
			expenseRange.from,
			expenseRange.to
		],
		queryFn: async () => {
			const { data, error } = await supabase.from("expenses").select("*").gte("expense_date", expenseRange.from).lte("expense_date", expenseRange.to).order("expense_date", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const expensesTotal = (0, import_react.useMemo)(() => expenses.reduce((s, e) => s + Number(e.amount), 0), [expenses]);
	const expensesByCategory = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const e of expenses) map.set(e.category, (map.get(e.category) ?? 0) + Number(e.amount));
		return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
	}, [expenses]);
	const monthResult = month - expensesTotal;
	const openCreateExpense = () => {
		setEditingExpense(null);
		setExpenseForm({
			amount: "",
			category: "Produtos",
			description: "",
			expense_date: format(/* @__PURE__ */ new Date(), "yyyy-MM-dd")
		});
		setExpenseOpen(true);
	};
	const openEditExpense = (e) => {
		setEditingExpense(e);
		setExpenseForm({
			amount: String(e.amount),
			category: e.category,
			description: e.description ?? "",
			expense_date: e.expense_date
		});
		setExpenseOpen(true);
	};
	const saveExpense = useMutation({
		mutationFn: async () => {
			const parsed = expenseSchema.parse({
				amount: expenseForm.amount.replace(",", "."),
				category: expenseForm.category,
				description: expenseForm.description,
				expense_date: expenseForm.expense_date
			});
			const payload = {
				amount: parsed.amount,
				category: parsed.category,
				description: parsed.description || null,
				expense_date: parsed.expense_date,
				created_by: user?.id ?? null,
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			};
			if (editingExpense) {
				const { error } = await supabase.from("expenses").update(payload).eq("id", editingExpense.id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("expenses").insert(payload);
				if (error) throw error;
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["expenses"] });
			toast.success(editingExpense ? "Despesa atualizada" : "Despesa cadastrada");
			setExpenseOpen(false);
		},
		onError: (e) => toast.error(e.message ?? "Erro ao salvar")
	});
	const removeExpense = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("expenses").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["expenses"] });
			toast.success("Despesa excluída");
		},
		onError: (e) => toast.error(e.message ?? "Erro ao excluir")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-8 max-w-[1600px] mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "flex flex-wrap items-center justify-between gap-4 mb-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-display font-bold",
					children: "Financeiro"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-1",
					children: "Receitas, despesas e resultado do estúdio"
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1 p-1 rounded-xl bg-secondary/40 border border-border w-fit mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab("receitas"),
					className: `px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${tab === "receitas" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
					children: "Receitas"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab("despesas"),
					className: `px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${tab === "despesas" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
					children: "Despesas"
				})]
			}),
			tab === "receitas" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: period,
						onValueChange: setPeriod,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-44",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PERIODS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: p.value,
							children: p.label
						}, p.value)) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: methodFilter,
						onValueChange: setMethodFilter,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-44",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "Todas as formas"
						}), Object.entries(labels).map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: k,
							children: v
						}, k))] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Hoje",
							value: formatBRL(today)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Esta semana",
							value: formatBRL(week)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Este mês (receita)",
							value: formatBRL(month),
							accent: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Despesas do mês",
							value: formatBRL(expensesTotal)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Resultado do mês",
							value: formatBRL(monthResult),
							sub: monthResult >= 0 ? "Lucro" : "Prejuízo",
							accent: monthResult >= 0
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-5 gap-5 mb-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "lg:col-span-3 bg-card border border-border rounded-xl p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-bold mb-4",
							children: "Faturamento por dia"
						}), byDay.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground py-12 text-center",
							children: "Sem dados concluídos nesse período."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 260,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: byDay,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "hsl(var(--border))",
										vertical: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "day",
										tick: {
											fontSize: 11,
											fill: "hsl(var(--muted-foreground))"
										},
										axisLine: false,
										tickLine: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										tick: {
											fontSize: 11,
											fill: "hsl(var(--muted-foreground))"
										},
										axisLine: false,
										tickLine: false,
										tickFormatter: (v) => `R$${v}`,
										width: 55
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										formatter: (v) => [formatBRL(v), "Faturamento"],
										contentStyle: {
											background: "hsl(var(--card))",
											border: "1px solid hsl(var(--border))",
											borderRadius: 8,
											fontSize: 12
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "total",
										fill: "#e11d48",
										radius: [
											4,
											4,
											0,
											0
										]
									})
								]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "lg:col-span-2 bg-card border border-border rounded-xl p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-bold mb-4",
							children: "Por forma de pagamento"
						}), byMethod.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground py-12 text-center",
							children: "Sem dados nesse período."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: 180,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
								data: byMethod,
								dataKey: "total",
								nameKey: "label",
								innerRadius: 45,
								outerRadius: 75,
								paddingAngle: 2,
								children: byMethod.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: METHOD_COLORS[entry.method] ?? "#999" }, entry.method))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								formatter: (v) => formatBRL(v),
								contentStyle: {
									background: "hsl(var(--card))",
									border: "1px solid hsl(var(--border))",
									borderRadius: 8,
									fontSize: 12
								}
							})] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5 mt-2",
							children: byMethod.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-2 rounded-full",
										style: { background: METHOD_COLORS[m.method] ?? "#999" }
									}), m.label]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: formatBRL(m.total)
								})]
							}, m.method))
						})] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mb-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display font-bold text-lg mb-4",
						children: "Contas a receber"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-card border border-border rounded-xl overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm min-w-[480px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-secondary/40 text-xs uppercase tracking-wider text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left p-4",
										children: "OS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left p-4",
										children: "Cliente"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-left p-4",
										children: "Serviço"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "text-right p-4",
										children: "Valor"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
								className: "divide-y divide-border",
								children: [receivable.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 4,
									className: "p-8 text-center text-muted-foreground",
									children: "Tudo em dia!"
								}) }), receivable.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-white/5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "p-4 font-mono text-xs",
											children: ["#", String(o.order_number).padStart(4, "0")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-4",
											children: o.clients?.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-4 text-muted-foreground",
											children: o.service_name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-4 text-right font-display font-semibold",
											children: formatBRL(Number(o.amount))
										})
									]
								}, o.id))]
							})]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "font-display font-bold text-lg mb-4",
					children: ["Lançamentos ", methodFilter !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted-foreground font-normal text-sm",
						children: ["· ", labels[methodFilter]]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-card border border-border rounded-xl overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm min-w-[620px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-secondary/40 text-xs uppercase tracking-wider text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-4",
									children: "Data"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-4",
									children: "Cliente"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-4",
									children: "Serviço"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-4",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-left p-4",
									children: "Pagamento"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "text-right p-4",
									children: "Valor"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
							className: "divide-y divide-border",
							children: [filteredHistory.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 6,
								className: "p-8 text-center text-muted-foreground",
								children: "Nenhum lançamento com esse filtro."
							}) }), filteredHistory.slice(0, 40).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-white/5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-4 text-xs text-muted-foreground",
										children: formatDate(o.created_at)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-4",
										children: o.clients?.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-4 text-muted-foreground text-xs",
										children: o.service_name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: o.status })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "p-4 text-xs text-muted-foreground",
										children: [labels[o.payment_method] ?? o.payment_method, o.payment_method === "cartao_credito" && o.installments > 1 && ` (${o.installments}x)`]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-4 text-right font-display font-semibold",
										children: formatBRL(Number(o.amount))
									})
								]
							}, o.id))]
						})]
					})
				})] })
			] }),
			tab === "despesas" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "month",
						value: expenseMonth,
						onChange: (e) => setExpenseMonth(e.target.value),
						className: "w-[180px]"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: openCreateExpense,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-1" }), "Nova despesa"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-muted-foreground text-xs mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { className: "size-3.5" }), "Total do mês"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-bold text-destructive",
								children: formatBRL(expensesTotal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-muted-foreground text-xs mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-3.5" }), "Lançamentos"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-bold",
								children: expenses.length
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mb-1",
								children: "Período"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-lg font-bold capitalize",
								children: format(parseISO(`${expenseMonth}-01`), "MMMM yyyy", { locale: ptBR })
							})]
						})
					]
				}),
				expensesByCategory.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card p-5 mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold mb-3",
						children: "Por categoria"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: expensesByCategory.map(([cat, value]) => {
							const pct = expensesTotal > 0 ? value / expensesTotal * 100 : 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-xs mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: cat
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: formatBRL(value)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 rounded-full bg-secondary overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-primary/80",
									style: { width: `${pct}%` }
								})
							})] }, cat);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 py-3 border-b border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: "Lançamentos de despesas"
						})
					}), expensesLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-16 grid place-items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-6 animate-spin text-primary" })
					}) : expenses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-16 text-center text-sm text-muted-foreground",
						children: "Nenhuma despesa neste mês."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-border",
						children: expenses.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 flex items-center gap-3 hover:bg-white/[0.02]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs px-2 py-0.5 rounded-full bg-secondary border border-border",
											children: e.category
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: format(parseISO(e.expense_date), "dd/MM/yyyy")
										})]
									}), e.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground mt-1 truncate",
										children: e.description
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-destructive shrink-0",
									children: formatBRL(Number(e.amount))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "ghost",
										className: "size-8",
										onClick: () => openEditExpense(e),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "ghost",
										className: "size-8 text-destructive hover:text-destructive",
										onClick: () => {
											if (confirm("Excluir esta despesa?")) removeExpense.mutate(e.id);
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
									})]
								})
							]
						}, e.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
					open: expenseOpen,
					onOpenChange: setExpenseOpen,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editingExpense ? "Editar despesa" : "Nova despesa" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Valor (R$)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "text",
											inputMode: "decimal",
											placeholder: "0,00",
											value: expenseForm.amount,
											onChange: (e) => setExpenseForm({
												...expenseForm,
												amount: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Categoria" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: expenseForm.category,
											onValueChange: (v) => setExpenseForm({
												...expenseForm,
												category: v
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: EXPENSE_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: c,
												children: c
											}, c)) })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Data" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "date",
											value: expenseForm.expense_date,
											onChange: (e) => setExpenseForm({
												...expenseForm,
												expense_date: e.target.value
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Descrição (opcional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											rows: 2,
											placeholder: "Ex: gasolina, shampoo, conta de luz...",
											value: expenseForm.description,
											onChange: (e) => setExpenseForm({
												...expenseForm,
												description: e.target.value
											})
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setExpenseOpen(false),
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => saveExpense.mutate(),
								disabled: saveExpense.isPending,
								children: [saveExpense.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin mr-2" }), "Salvar"]
							})] })
						]
					})
				})
			] })
		]
	});
}
function Stat({ label, value, sub, accent }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `p-5 rounded-xl border ${accent ? "bg-primary/10 border-primary/30" : "bg-card border-border"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-2xl font-display font-bold",
				children: value
			}),
			sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground mt-1",
				children: sub
			})
		]
	});
}
//#endregion
export { FinanceiroPage as component };
