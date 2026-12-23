import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { B as CircleCheck, L as Clock3, _ as Pencil, g as Phone, h as Plus, o as UsersRound, r as Wallet, u as Trash2 } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogFooter, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as formatDate, s as whatsappLink, t as formatBRL } from "./format-DcWmc8NM.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-CmIv1W53.mjs";
import { a as literalType, i as enumType, l as stringType, n as booleanType, o as objectType, r as coerce, s as preprocessType } from "../_libs/zod.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { t as Switch } from "./switch-Cn1w-cIH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/funcionarios-DIGx7E_n.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var payTypeLabel = {
	mensalista: "Mensalista",
	diarista: "Diarista",
	comissionado: "Comissionado"
};
var paymentMethodLabel = {
	pendente: "Pendente",
	pix: "PIX",
	dinheiro: "Dinheiro",
	cartao_credito: "Cartão de crédito",
	cartao_debito: "Cartão de débito",
	transferencia: "Transferência"
};
var employeeSchema = objectType({
	full_name: stringType().trim().min(2).max(120),
	phone: stringType().trim().max(30).optional().or(literalType("")),
	role_title: stringType().trim().max(80).optional().or(literalType("")),
	pay_type: enumType([
		"mensalista",
		"diarista",
		"comissionado"
	]),
	base_salary: coerce.number().min(0),
	commission_percent: preprocessType((v) => v === void 0 || v === null || v === "" || Number.isNaN(Number(v)) ? 0 : v, coerce.number().min(0).max(100)),
	pix_key: stringType().trim().max(140).optional().or(literalType("")),
	hire_date: stringType().optional().or(literalType("")),
	notes: stringType().trim().max(500).optional().or(literalType("")),
	is_active: booleanType()
});
function FuncionariosPage() {
	const qc = useQueryClient();
	const [empOpen, setEmpOpen] = (0, import_react.useState)(false);
	const [editingEmp, setEditingEmp] = (0, import_react.useState)(null);
	const [isActive, setIsActive] = (0, import_react.useState)(true);
	const [payType, setPayType] = (0, import_react.useState)("mensalista");
	const { data: employees } = useQuery({
		queryKey: ["employees"],
		queryFn: async () => {
			const { data, error } = await supabase.from("employees").select("*").order("full_name");
			if (error) throw error;
			return data ?? [];
		}
	});
	const saveEmployee = useMutation({
		mutationFn: async (input) => {
			const parsed = employeeSchema.parse(input);
			const payload = {
				full_name: parsed.full_name,
				phone: parsed.phone || null,
				role_title: parsed.role_title || null,
				pay_type: parsed.pay_type,
				base_salary: parsed.base_salary,
				commission_percent: parsed.commission_percent,
				pix_key: parsed.pix_key || null,
				hire_date: parsed.hire_date || null,
				notes: parsed.notes || null,
				is_active: parsed.is_active
			};
			if (editingEmp) {
				const { error } = await supabase.from("employees").update(payload).eq("id", editingEmp.id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("employees").insert(payload);
				if (error) throw error;
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["employees"] });
			toast.success(editingEmp ? "Funcionário atualizado" : "Funcionário cadastrado");
			closeEmpDialog();
		},
		onError: (e) => toast.error(e.message ?? "Erro ao salvar")
	});
	const removeEmployee = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("employees").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["employees"] });
			qc.invalidateQueries({ queryKey: ["employee-payments"] });
			toast.success("Funcionário excluído");
		},
		onError: (e) => toast.error(e.message ?? "Erro ao excluir")
	});
	const openNewEmp = () => {
		setEditingEmp(null);
		setIsActive(true);
		setPayType("mensalista");
		setEmpOpen(true);
	};
	const openEditEmp = (e) => {
		setEditingEmp(e);
		setIsActive(e.is_active);
		setPayType(e.pay_type);
		setEmpOpen(true);
	};
	const closeEmpDialog = () => {
		setEmpOpen(false);
		setEditingEmp(null);
	};
	const submitEmployee = (e) => {
		e.preventDefault();
		const fd = Object.fromEntries(new FormData(e.currentTarget));
		saveEmployee.mutate({
			...fd,
			pay_type: payType,
			is_active: isActive
		});
	};
	const [payOpen, setPayOpen] = (0, import_react.useState)(false);
	const [payEmployeeId, setPayEmployeeId] = (0, import_react.useState)("");
	const [payMethod, setPayMethod] = (0, import_react.useState)("pix");
	const { data: payments } = useQuery({
		queryKey: ["employee-payments"],
		queryFn: async () => {
			const { data, error } = await supabase.from("employee_payments").select("*").order("reference_month", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const employeeById = (0, import_react.useMemo)(() => Object.fromEntries((employees ?? []).map((e) => [e.id, e])), [employees]);
	const savePayment = useMutation({
		mutationFn: async (fd) => {
			if (!payEmployeeId) throw new Error("Selecione o funcionário");
			const refMonth = String(fd.get("reference_month"));
			const payload = {
				employee_id: payEmployeeId,
				reference_month: `${refMonth}-01`,
				amount: Number(fd.get("amount")),
				payment_method: payMethod,
				notes: String(fd.get("notes") ?? "") || null,
				status: "pendente"
			};
			const { error } = await supabase.from("employee_payments").insert(payload);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["employee-payments"] });
			toast.success("Pagamento lançado");
			setPayOpen(false);
			setPayEmployeeId("");
		},
		onError: (e) => toast.error(e.message ?? "Erro ao lançar pagamento")
	});
	const markPaid = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("employee_payments").update({
				status: "pago",
				paid_at: (/* @__PURE__ */ new Date()).toISOString()
			}).eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["employee-payments"] });
			toast.success("Pagamento marcado como pago");
		},
		onError: (e) => toast.error(e.message ?? "Erro ao atualizar")
	});
	const removePayment = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("employee_payments").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["employee-payments"] });
			toast.success("Lançamento excluído");
		},
		onError: (e) => toast.error(e.message ?? "Erro ao excluir")
	});
	const pendingTotal = (payments ?? []).filter((p) => p.status === "pendente").reduce((s, p) => s + Number(p.amount), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-8 max-w-[1400px] mx-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "flex flex-wrap justify-between items-center gap-4 mb-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl font-display font-bold",
				children: "Funcionários"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mt-1",
				children: "Equipe do estúdio e controle de pagamentos"
			})] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "equipe",
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "equipe",
						children: "Equipe"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "pagamentos",
						children: "Pagamentos"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "acessos",
						children: "Acessos ao sistema"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "equipe",
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
								open: empOpen,
								onOpenChange: (o) => o ? setEmpOpen(true) : closeEmpDialog(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: openNewEmp,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-2" }), "Novo funcionário"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
									className: "max-w-lg max-h-[90vh] overflow-y-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editingEmp ? "Editar funcionário" : "Novo funcionário" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: submitEmployee,
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "f-name",
													children: "Nome completo *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "f-name",
													name: "full_name",
													defaultValue: editingEmp?.full_name ?? "",
													required: true
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "f-phone",
														children: "WhatsApp"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "f-phone",
														name: "phone",
														placeholder: "(11) 99999-9999",
														defaultValue: editingEmp?.phone ?? ""
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "f-role",
														children: "Função"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "f-role",
														name: "role_title",
														placeholder: "Ex.: Polidor",
														defaultValue: editingEmp?.role_title ?? ""
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Forma de pagamento" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: payType,
													onValueChange: (v) => setPayType(v),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "mensalista",
															children: "Mensalista"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "diarista",
															children: "Diarista"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "comissionado",
															children: "Comissionado"
														})
													] })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "f-salary",
														children: payType === "diarista" ? "Valor da diária (R$)" : "Salário base (R$)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "f-salary",
														name: "base_salary",
														type: "number",
														step: "0.01",
														min: "0",
														defaultValue: editingEmp?.base_salary ?? 0
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "f-commission",
														children: "Comissão (%)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "f-commission",
														name: "commission_percent",
														type: "number",
														step: "0.1",
														min: "0",
														max: "100",
														defaultValue: editingEmp?.commission_percent ?? 0,
														disabled: payType !== "comissionado"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "f-pix",
														children: "Chave PIX"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "f-pix",
														name: "pix_key",
														defaultValue: editingEmp?.pix_key ?? ""
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "f-hire",
														children: "Data de contratação"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "f-hire",
														name: "hire_date",
														type: "date",
														defaultValue: editingEmp?.hire_date ?? ""
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "f-notes",
													children: "Observações"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
													id: "f-notes",
													name: "notes",
													rows: 2,
													defaultValue: editingEmp?.notes ?? ""
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between rounded-lg border border-border p-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "f-active",
													className: "cursor-pointer",
													children: "Ativo"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: "Funcionário atualmente na equipe"
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
													id: "f-active",
													checked: isActive,
													onCheckedChange: setIsActive
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												onClick: closeEmpDialog,
												children: "Cancelar"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												disabled: saveEmployee.isPending,
												children: editingEmp ? "Salvar" : "Cadastrar"
											})] })
										]
									})]
								})]
							})
						}),
						(!employees || employees.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-card/50 border border-border rounded-xl p-10 text-center text-muted-foreground",
							children: "Nenhum funcionário cadastrado ainda."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
							children: employees?.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card border border-border rounded-xl p-5 flex flex-col gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "size-10 rounded-lg bg-primary/15 grid place-items-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersRound, { className: "size-4 text-primary" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold truncate",
													children: e.full_name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground truncate",
													children: e.role_title || payTypeLabel[e.pay_type]
												})]
											})]
										}), !e.is_active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 border border-muted-foreground/30 text-[10px] font-bold rounded-full uppercase tracking-tighter text-muted-foreground shrink-0",
											children: "Inativo"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [payTypeLabel[e.pay_type], e.pay_type === "comissionado" && ` · ${e.commission_percent}%`] }), e.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: whatsappLink(e.phone),
											target: "_blank",
											rel: "noreferrer",
											className: "inline-flex items-center gap-1 hover:text-primary transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3" }), e.phone]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-end justify-between mt-auto pt-2 border-t border-border",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-lg font-display font-bold",
											children: formatBRL(Number(e.base_salary))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												onClick: () => openEditEmp(e),
												"aria-label": "Editar",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
												asChild: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "icon",
													"aria-label": "Excluir",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Excluir funcionário?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
												"\"",
												e.full_name,
												"\" será removido. Os pagamentos já lançados também serão apagados."
											] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
												onClick: () => removeEmployee.mutate(e.id),
												children: "Excluir"
											})] })] })] })]
										})]
									})
								]
							}, e.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "pagamentos",
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card border border-border rounded-xl px-4 py-3 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "size-9 rounded-lg bg-amber-500/15 grid place-items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-4 text-amber-500" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Pendente no total"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display font-bold",
									children: formatBRL(pendingTotal)
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
								open: payOpen,
								onOpenChange: setPayOpen,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										disabled: !employees?.length,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-2" }), "Lançar pagamento"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
									className: "max-w-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Novo lançamento" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => {
											e.preventDefault();
											savePayment.mutate(new FormData(e.currentTarget));
										},
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Funcionário *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: payEmployeeId,
													onValueChange: setPayEmployeeId,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Selecione" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: employees?.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: e.id,
														children: e.full_name
													}, e.id)) })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "p-month",
														children: "Mês de referência *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "p-month",
														name: "reference_month",
														type: "month",
														required: true,
														defaultValue: (/* @__PURE__ */ new Date()).toISOString().slice(0, 7)
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "p-amount",
														children: "Valor (R$) *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "p-amount",
														name: "amount",
														type: "number",
														step: "0.01",
														min: "0",
														required: true,
														defaultValue: employeeById[payEmployeeId]?.base_salary ?? 0
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Forma de pagamento" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: payMethod,
													onValueChange: (v) => setPayMethod(v),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "pix",
															children: "PIX"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "dinheiro",
															children: "Dinheiro"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "transferencia",
															children: "Transferência"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "cartao_credito",
															children: "Cartão de crédito"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "cartao_debito",
															children: "Cartão de débito"
														})
													] })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "p-notes",
													children: "Observações"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
													id: "p-notes",
													name: "notes",
													rows: 2
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												onClick: () => setPayOpen(false),
												children: "Cancelar"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												disabled: savePayment.isPending,
												children: "Lançar"
											})] })
										]
									})]
								})]
							})]
						}),
						(!payments || payments.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-card/50 border border-border rounded-xl p-10 text-center text-muted-foreground",
							children: "Nenhum pagamento lançado ainda."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: payments?.map((p) => {
								const emp = employeeById[p.employee_id];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card border border-border rounded-xl p-4 flex items-center gap-4 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "size-10 rounded-lg bg-primary/15 grid place-items-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4 text-primary" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold truncate",
												children: emp?.full_name ?? "Funcionário removido"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													"Ref. ",
													formatDate(`${p.reference_month}T00:00:00`),
													" · ",
													paymentMethodLabel[p.payment_method] ?? p.payment_method
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display font-bold",
											children: formatBRL(Number(p.amount))
										}),
										p.status === "pago" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-tighter bg-emerald-500/15 text-emerald-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }), " Pago"]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-tighter bg-amber-500/15 text-amber-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-3" }), " Pendente"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-1",
											children: [p.status !== "pago" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												size: "sm",
												onClick: () => markPaid.mutate(p.id),
												children: "Marcar pago"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
												asChild: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "icon",
													"aria-label": "Excluir",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Excluir lançamento?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Essa ação não pode ser desfeita." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
												onClick: () => removePayment.mutate(p.id),
												children: "Excluir"
											})] })] })] })]
										})
									]
								}, p.id);
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "acessos",
					className: "space-y-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamAccessTab, {})
				})
			]
		})]
	});
}
function TeamAccessTab() {
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [pinOpen, setPinOpen] = (0, import_react.useState)(false);
	const { data: team, isLoading } = useQuery({
		queryKey: ["studio-team"],
		queryFn: async () => {
			const { data, error } = await supabase.rpc("list_studio_team");
			if (error) throw error;
			return data ?? [];
		}
	});
	const create = useMutation({
		mutationFn: async (input) => {
			const { createEmployeeAccount } = await import("./team.functions-BuSQdvTS.mjs");
			const { data: session } = await supabase.auth.getSession();
			const token = session.session?.access_token;
			if (!token) throw new Error("Sessão expirada, faça login novamente.");
			await createEmployeeAccount({ data: {
				access_token: token,
				...input
			} });
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["studio-team"] });
			toast.success("Acesso criado — repasse o e-mail e a senha ao funcionário");
			setOpen(false);
		},
		onError: (e) => toast.error(e.message ?? "Erro ao criar acesso")
	});
	const revoke = useMutation({
		mutationFn: async (target_user_id) => {
			const { revokeEmployeeAccess } = await import("./team.functions-BuSQdvTS.mjs");
			const { data: session } = await supabase.auth.getSession();
			const token = session.session?.access_token;
			if (!token) throw new Error("Sessão expirada, faça login novamente.");
			await revokeEmployeeAccess({ data: {
				access_token: token,
				target_user_id
			} });
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["studio-team"] });
			toast.success("Acesso removido");
		},
		onError: (e) => toast.error(e.message ?? "Erro ao remover acesso")
	});
	const setPin = useMutation({
		mutationFn: async (pin) => {
			const { setAdminPin } = await import("./admin-rpc-Db11xiFf.mjs");
			await setAdminPin(pin);
		},
		onSuccess: () => {
			toast.success("PIN de administrador atualizado");
			setPinOpen(false);
		},
		onError: (e) => toast.error(e.message ?? "Erro ao definir PIN")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-card border border-border rounded-xl p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-semibold",
						children: "PIN de administrador"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-1 max-w-md",
						children: "Colaboradores só cadastram clientes, criam O.S e agendamentos — pra excluir qualquer um desses, o sistema pede esse PIN. Só quem é admin pode definir/trocar."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open: pinOpen,
						onOpenChange: setPinOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								children: "Definir / trocar PIN"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
							className: "max-w-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Novo PIN de administrador" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: (e) => {
									e.preventDefault();
									const pin = new FormData(e.currentTarget).get("pin") ?? "";
									if (pin.length < 4) {
										toast.error("Use pelo menos 4 dígitos");
										return;
									}
									setPin.mutate(pin);
								},
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "pin",
										children: "Novo PIN (mín. 4 dígitos)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "pin",
										name: "pin",
										type: "password",
										inputMode: "numeric",
										required: true,
										minLength: 4,
										autoFocus: true
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: setPin.isPending,
									children: "Salvar PIN"
								}) })]
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
					open,
					onOpenChange: setOpen,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-2" }), "Novo acesso de funcionário"] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Criar acesso de colaborador" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							const fd = Object.fromEntries(new FormData(e.currentTarget));
							create.mutate({
								email: fd.email,
								password: fd.password,
								name: fd.name
							});
						},
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "acc-name",
									children: "Nome *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "acc-name",
									name: "name",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "acc-email",
									children: "E-mail de login *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "acc-email",
									name: "email",
									type: "email",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "acc-password",
										children: "Senha inicial *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "acc-password",
										name: "password",
										type: "text",
										minLength: 6,
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Repasse essa senha ao funcionário — ele pode trocá-la depois."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: create.isPending,
								children: create.isPending ? "Criando..." : "Criar acesso"
							}) })
						]
					})] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card border border-border rounded-xl divide-y divide-border",
				children: [
					isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-4 text-sm text-muted-foreground",
						children: "Carregando..."
					}),
					!isLoading && !team?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-4 text-sm text-muted-foreground",
						children: "Nenhum acesso de equipe cadastrado ainda."
					}),
					team?.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium truncate",
								children: t.full_name || t.email
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground truncate",
								children: [
									t.email,
									" · ",
									t.role === "admin" ? "Administrador" : "Colaborador"
								]
							})]
						}), t.role !== "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								className: "text-destructive shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
							"Remover acesso de ",
							t.full_name || t.email,
							"?"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "O login deixa de funcionar imediatamente. Essa ação não pode ser desfeita." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: () => revoke.mutate(t.user_id),
							children: "Remover"
						})] })] })] })]
					}, t.user_id))
				]
			})
		]
	});
}
//#endregion
export { FuncionariosPage as component };
