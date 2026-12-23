import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-context-B4MmmFkd.mjs";
import { A as FileText, C as LoaderCircle, N as Download, T as KeyRound, j as FileSpreadsheet, x as Mail } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as formatDate, r as formatDateTime, t as formatBRL } from "./format-DcWmc8NM.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { l as stringType, o as objectType } from "../_libs/zod.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/configuracoes-5DNlQHDl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_jspdf_node_min = require_jspdf_node_min();
var PRIMARY = [
	225,
	29,
	72
];
var INK = [
	30,
	30,
	35
];
var MUTED = [
	110,
	110,
	120
];
var BRAND = "Shiny Studio";
var DEVELOPER_IG = "https://www.instagram.com/magiore.br";
/** Nome padrão: ShinyStudio-NomeDaAba.pdf / .csv */
function shinyFileName(tabName, ext = "pdf") {
	return `ShinyStudio-${tabName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "")}.${ext}`;
}
function downloadCsv(tabName, headers, rows) {
	const filename = shinyFileName(tabName, "csv");
	const esc = (v) => {
		const s = String(v ?? "");
		return /[",\n;]/.test(s) ? `"${s.replace(/"/g, "\"\"")}"` : s;
	};
	const csv = [headers, ...rows].map((r) => r.map(esc).join(";")).join("\n");
	const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	URL.revokeObjectURL(url);
}
function downloadTablePdf(tabName, headers, rows, subtitle) {
	const title = tabName;
	const doc = new import_jspdf_node_min.jsPDF({
		unit: "mm",
		format: "a4",
		orientation: headers.length > 5 ? "landscape" : "portrait"
	});
	const pageWidth = doc.internal.pageSize.getWidth();
	const pageHeight = doc.internal.pageSize.getHeight();
	const marginX = 12;
	const usableWidth = pageWidth - marginX * 2;
	const colWidth = usableWidth / headers.length;
	function drawPageHeader() {
		doc.setFillColor(...PRIMARY);
		doc.rect(0, 0, pageWidth, 22, "F");
		doc.setTextColor(255, 255, 255);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(14);
		doc.text(BRAND, marginX, 11);
		doc.setFont("helvetica", "normal");
		doc.setFontSize(8.5);
		doc.text(title + (subtitle ? ` — ${subtitle}` : ""), marginX, 17);
		doc.setTextColor(...INK);
	}
	function drawPageFooter() {
		doc.setTextColor(...MUTED);
		doc.setFont("helvetica", "normal");
		doc.setFontSize(7.5);
		doc.text(`Gerado em ${(/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR")} · ${rows.length} registro(s)`, marginX, pageHeight - 6);
		doc.setTextColor(...PRIMARY);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(8);
		doc.textWithLink("Desenvolvido por @magiore.br", pageWidth - marginX, pageHeight - 6, {
			url: DEVELOPER_IG,
			align: "right"
		});
		doc.setFont("helvetica", "normal");
		doc.setTextColor(...INK);
	}
	function drawTableHeader(y) {
		doc.setFillColor(245, 245, 247);
		doc.rect(marginX, y - 4.5, usableWidth, 7, "F");
		doc.setFont("helvetica", "bold");
		doc.setFontSize(8);
		headers.forEach((h, i) => doc.text(String(h), marginX + i * colWidth + 1.5, y));
		return y + 6;
	}
	drawPageHeader();
	let y = 32;
	y = drawTableHeader(y);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8);
	rows.forEach((row, idx) => {
		if (y > pageHeight - 16) {
			drawPageFooter();
			doc.addPage();
			drawPageHeader();
			y = 32;
			y = drawTableHeader(y);
			doc.setFont("helvetica", "normal");
			doc.setFontSize(8);
		}
		if (idx % 2 === 1) {
			doc.setFillColor(250, 250, 251);
			doc.rect(marginX, y - 4, usableWidth, 5.5, "F");
		}
		row.forEach((cell, i) => {
			const text = doc.splitTextToSize(String(cell ?? ""), colWidth - 3)[0] ?? "";
			doc.text(text, marginX + i * colWidth + 1.5, y);
		});
		y += 5.5;
	});
	drawPageFooter();
	doc.save(shinyFileName(tabName, "pdf"));
}
var passwordSchema = objectType({
	password: stringType().min(6, "Mínimo de 6 caracteres").max(72),
	confirm: stringType()
}).refine((d) => d.password === d.confirm, {
	message: "As senhas não coincidem",
	path: ["confirm"]
});
var EXPORT_SOURCES = {
	clientes: {
		label: "Clientes",
		headers: [
			"Nome",
			"WhatsApp",
			"E-mail",
			"Cidade",
			"Cadastrado em"
		],
		fetch: async () => {
			const { data } = await supabase.from("clients").select("name, whatsapp, email, city, created_at").order("name");
			return (data ?? []).map((c) => [
				c.name ?? "",
				c.whatsapp ?? "",
				c.email ?? "",
				c.city ?? "",
				formatDate(c.created_at)
			]);
		}
	},
	veiculos: {
		label: "Veículos",
		headers: [
			"Placa",
			"Modelo",
			"Marca",
			"Cliente",
			"Cadastrado em"
		],
		fetch: async () => {
			const { data } = await supabase.from("vehicles").select("plate, model, brand, created_at, clients(name)").order("created_at", { ascending: false });
			return (data ?? []).map((v) => [
				v.plate ?? "",
				v.model ?? "",
				v.brand ?? "",
				v.clients?.name ?? "",
				formatDate(v.created_at)
			]);
		}
	},
	catalogo: {
		label: "Catálogo de serviços",
		headers: [
			"Nome",
			"Preço",
			"Duração",
			"Ativo"
		],
		fetch: async () => {
			const { data } = await supabase.from("service_catalog").select("name, price, duration_minutes, is_active").order("name");
			return (data ?? []).map((s) => [
				s.name ?? "",
				formatBRL(Number(s.price)),
				`${(s.duration_minutes / 60).toFixed(1)}h`,
				s.is_active ? "Sim" : "Não"
			]);
		}
	},
	ordens: {
		label: "Ordens de serviço",
		needsRange: true,
		headers: [
			"Nº",
			"Cliente",
			"Veículo",
			"Serviço",
			"Valor",
			"Status",
			"Pagamento",
			"Criada em"
		],
		fetch: async (range) => {
			let q = supabase.from("service_orders").select("order_number, service_name, amount, status, payment_method, created_at, clients(name), vehicles(plate)").order("created_at", { ascending: false });
			if (range) q = q.gte("created_at", range.from).lte("created_at", range.to);
			const { data } = await q;
			return (data ?? []).map((o) => [
				String(o.order_number).padStart(4, "0"),
				o.clients?.name ?? "",
				o.vehicles?.plate ?? "",
				o.service_name ?? "",
				formatBRL(Number(o.amount)),
				o.status ?? "",
				o.payment_method ?? "",
				formatDateTime(o.created_at)
			]);
		}
	},
	agendamentos: {
		label: "Agendamentos",
		needsRange: true,
		headers: [
			"Título",
			"Cliente",
			"Início",
			"Status"
		],
		fetch: async (range) => {
			let q = supabase.from("appointments").select("title, starts_at, status, clients(name)").order("starts_at", { ascending: false });
			if (range) q = q.gte("starts_at", range.from).lte("starts_at", range.to);
			const { data } = await q;
			return (data ?? []).map((a) => [
				a.title ?? "",
				a.clients?.name ?? "",
				formatDateTime(a.starts_at),
				a.status ?? ""
			]);
		}
	},
	financeiro: {
		label: "Financeiro (OS concluídas)",
		adminOnly: true,
		needsRange: true,
		headers: [
			"Nº",
			"Cliente",
			"Serviço",
			"Valor",
			"Pagamento",
			"Concluída em"
		],
		fetch: async (range) => {
			let q = supabase.from("service_orders").select("order_number, service_name, amount, payment_method, completed_at, clients(name)").eq("status", "concluido").order("completed_at", { ascending: false });
			if (range) q = q.gte("completed_at", range.from).lte("completed_at", range.to);
			const { data } = await q;
			return (data ?? []).map((o) => [
				String(o.order_number).padStart(4, "0"),
				o.clients?.name ?? "",
				o.service_name ?? "",
				formatBRL(Number(o.amount)),
				o.payment_method ?? "",
				formatDateTime(o.completed_at)
			]);
		}
	}
};
function ConfiguracoesPage() {
	const { isAdmin } = useAuth();
	const [email, setEmail] = (0, import_react.useState)("");
	const [newEmail, setNewEmail] = (0, import_react.useState)("");
	const [emailLoading, setEmailLoading] = (0, import_react.useState)(false);
	const [passwordLoading, setPasswordLoading] = (0, import_react.useState)(false);
	const sourceKeys = Object.keys(EXPORT_SOURCES).filter((k) => !EXPORT_SOURCES[k].adminOnly || isAdmin);
	const [source, setSource] = (0, import_react.useState)(sourceKeys[0]);
	const [format, setFormat] = (0, import_react.useState)("csv");
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const [dateFrom, setDateFrom] = (0, import_react.useState)((/* @__PURE__ */ new Date(Date.now() - 720 * 60 * 60 * 1e3)).toISOString().slice(0, 10));
	const [dateTo, setDateTo] = (0, import_react.useState)(today);
	const [exporting, setExporting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		supabase.auth.getUser().then(({ data }) => {
			setEmail(data.user?.email ?? "");
			setNewEmail(data.user?.email ?? "");
		});
	}, []);
	const changeEmail = async (e) => {
		e.preventDefault();
		const parsed = stringType().email("E-mail inválido").safeParse(newEmail);
		if (!parsed.success) {
			toast.error(parsed.error.issues[0].message);
			return;
		}
		if (newEmail === email) {
			toast.error("Esse já é o seu e-mail atual.");
			return;
		}
		setEmailLoading(true);
		const { error } = await supabase.auth.updateUser({ email: newEmail });
		setEmailLoading(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Enviamos um link de confirmação para o e-mail novo (e para o atual, por segurança). A troca só vale depois de confirmar.");
		await supabase.from("notifications").insert({
			type: "email_alterado",
			title: "Troca de e-mail solicitada",
			body: `${email} → ${newEmail} (aguardando confirmação por e-mail)`
		});
	};
	const changePassword = async (e) => {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const parsed = passwordSchema.safeParse({
			password: fd.get("password"),
			confirm: fd.get("confirm")
		});
		if (!parsed.success) {
			toast.error(parsed.error.issues[0].message);
			return;
		}
		setPasswordLoading(true);
		const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
		setPasswordLoading(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Senha atualizada com sucesso!");
		await supabase.from("notifications").insert({
			type: "senha_alterada",
			title: "Senha alterada",
			body: `Senha da conta ${email} foi atualizada.`
		});
		e.target.reset();
	};
	const handleExport = async () => {
		const cfg = EXPORT_SOURCES[source];
		if (!cfg) return;
		setExporting(true);
		try {
			const range = cfg.needsRange ? {
				from: `${dateFrom}T00:00:00`,
				to: `${dateTo}T23:59:59`
			} : void 0;
			const rows = await cfg.fetch(range);
			if (rows.length === 0) {
				toast.error("Nenhum registro encontrado para esse filtro.");
				return;
			}
			const filename = `${cfg.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
			if (format === "csv") downloadCsv(`${filename}.csv`, cfg.headers, rows);
			else downloadTablePdf(cfg.label, cfg.headers, rows, cfg.needsRange ? `${formatDate(dateFrom)} a ${formatDate(dateTo)}` : void 0);
			toast.success("Exportação gerada!");
		} catch (err) {
			toast.error(err.message ?? "Erro ao exportar");
		} finally {
			setExporting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-8 max-w-2xl mx-auto space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-3xl font-display font-bold",
			children: "Configurações"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground mt-1",
			children: "Gerencie o acesso da sua conta e exporte seus dados."
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "conta",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
					value: "conta",
					children: "Conta"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
					value: "exportar",
					children: "Exportar"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "conta",
					className: "space-y-6 mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card border border-border rounded-xl p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold",
									children: "E-mail de login"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: ["Atual: ", email || "carregando..."]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: changeEmail,
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "new-email",
											children: "Novo e-mail"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "new-email",
											type: "email",
											value: newEmail,
											onChange: (e) => setNewEmail(e.target.value),
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										disabled: emailLoading,
										children: emailLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : "Enviar confirmação de troca"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Por segurança, o sistema envia um link de confirmação antes de trocar o e-mail de verdade — não precisamos guardar sua senha atual pra isso."
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card border border-border rounded-xl p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold",
								children: "Senha"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: changePassword,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "new-password",
										children: "Nova senha"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "new-password",
										name: "password",
										type: "password",
										placeholder: "••••••••",
										required: true
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "confirm-password",
										children: "Confirmar nova senha"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "confirm-password",
										name: "confirm",
										type: "password",
										placeholder: "••••••••",
										required: true
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: passwordLoading,
									children: passwordLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : "Salvar nova senha"
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "exportar",
					className: "space-y-6 mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card border border-border rounded-xl p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold",
									children: "Exportar dados"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Escolha o que exportar e o formato — útil pra mandar algo específico que um cliente pediu, sem precisar de botão em cada tela."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "O que exportar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: source,
									onValueChange: setSource,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: sourceKeys.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: k,
										children: EXPORT_SOURCES[k].label
									}, k)) })]
								})]
							}),
							EXPORT_SOURCES[source]?.needsRange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "exp-from",
										children: "De"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "exp-from",
										type: "date",
										value: dateFrom,
										onChange: (e) => setDateFrom(e.target.value)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "exp-to",
										children: "Até"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "exp-to",
										type: "date",
										value: dateTo,
										onChange: (e) => setDateTo(e.target.value)
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Formato" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setFormat("csv"),
										className: `flex items-center justify-center gap-2 rounded-lg border p-3 text-sm font-medium transition-colors ${format === "csv" ? "border-primary bg-primary/5 text-foreground" : "border-border text-muted-foreground hover:border-primary/40"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "size-4" }), " CSV (Excel)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setFormat("pdf"),
										className: `flex items-center justify-center gap-2 rounded-lg border p-3 text-sm font-medium transition-colors ${format === "pdf" ? "border-primary bg-primary/5 text-foreground" : "border-border text-muted-foreground hover:border-primary/40"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), " PDF"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: handleExport,
								disabled: exporting,
								className: "w-full",
								children: exporting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4 mr-2" }), " Exportar"] })
							})
						]
					})
				})
			]
		})]
	});
}
//#endregion
export { ConfiguracoesPage as component };
