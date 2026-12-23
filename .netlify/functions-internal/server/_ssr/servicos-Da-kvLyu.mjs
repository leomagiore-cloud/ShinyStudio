import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as LoaderCircle, M as FileDown, _ as Pencil, h as Plus, n as Wrench, u as Trash2 } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogFooter, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { i as formatDuration, t as formatBRL } from "./format-DcWmc8NM.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-CmIv1W53.mjs";
import { a as literalType, c as recordType, l as stringType, n as booleanType, o as objectType, r as coerce } from "../_libs/zod.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Switch } from "./switch-Cn1w-cIH.mjs";
import { r as sharePdfToWhatsapp, t as generateCatalogPdf } from "./pdf-BDf8uiMQ.mjs";
import { t as BODY_TYPES } from "./servicos-CQTKCGai.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/servicos-Da-kvLyu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Tipos de carroceria usados no acréscimo de preço */
var CATEGORIES = [
	"Lavagem",
	"Higienização",
	"Polimento",
	"Proteção",
	"Extras",
	"Outros"
];
var emptyAdjustments = () => ({
	hatch: 0,
	sedan: 0,
	suv: 0,
	pickup: 0,
	caminhonete: 0
});
var schema = objectType({
	name: stringType().trim().min(2).max(120),
	description: stringType().trim().max(500).optional().or(literalType("")),
	price: coerce.number().min(0),
	duration_minutes: coerce.number().int().min(5).max(1440 * 30),
	is_active: booleanType(),
	category: stringType().min(1),
	sort_order: coerce.number().int().min(0).max(9999),
	price_adjustments: recordType(stringType(), coerce.number().min(0)).optional()
});
function ServicosPage() {
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [isActive, setIsActive] = (0, import_react.useState)(true);
	const [category, setCategory] = (0, import_react.useState)("Outros");
	const [adjustments, setAdjustments] = (0, import_react.useState)(emptyAdjustments());
	const [generatingPdf, setGeneratingPdf] = (0, import_react.useState)(false);
	const { data: services } = useQuery({
		queryKey: ["service-catalog"],
		queryFn: async () => {
			const { data } = await supabase.from("service_catalog").select("*").order("sort_order", { ascending: true }).order("name", { ascending: true });
			return data ?? [];
		}
	});
	const save = useMutation({
		mutationFn: async (input) => {
			const parsed = schema.parse(input);
			const payload = {
				name: parsed.name,
				description: parsed.description || null,
				price: parsed.price,
				duration_minutes: parsed.duration_minutes,
				is_active: parsed.is_active,
				category: parsed.category || "Outros",
				sort_order: parsed.sort_order ?? 0,
				price_adjustments: parsed.price_adjustments ?? emptyAdjustments()
			};
			if (editing) {
				const { error } = await supabase.from("service_catalog").update(payload).eq("id", editing.id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("service_catalog").insert(payload);
				if (error) throw error;
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["service-catalog"] });
			qc.invalidateQueries({ queryKey: ["services-list"] });
			qc.invalidateQueries({ queryKey: ["public-services"] });
			toast.success(editing ? "Serviço atualizado" : "Serviço criado");
			closeDialog();
		},
		onError: (e) => toast.error(e.message ?? "Erro ao salvar")
	});
	const remove = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("service_catalog").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["service-catalog"] });
			qc.invalidateQueries({ queryKey: ["services-list"] });
			qc.invalidateQueries({ queryKey: ["public-services"] });
			toast.success("Serviço excluído");
		},
		onError: (e) => toast.error(e.message ?? "Erro ao excluir")
	});
	const openNew = () => {
		setEditing(null);
		setIsActive(true);
		setCategory("Outros");
		setAdjustments(emptyAdjustments());
		setOpen(true);
	};
	const openEdit = (s) => {
		setEditing(s);
		setIsActive(s.is_active);
		setCategory(s.category || "Outros");
		const adj = emptyAdjustments();
		const src = s.price_adjustments ?? {};
		for (const t of BODY_TYPES) adj[t.key] = Number(src[t.key] ?? 0) || 0;
		setAdjustments(adj);
		setOpen(true);
	};
	const closeDialog = () => {
		setOpen(false);
		setEditing(null);
	};
	const submit = (e) => {
		e.preventDefault();
		const fd = Object.fromEntries(new FormData(e.currentTarget));
		const duration_minutes = Math.round(Number(fd.duration_hours) * 60);
		delete fd.duration_hours;
		save.mutate({
			...fd,
			duration_minutes,
			is_active: isActive,
			category,
			sort_order: Number(fd.sort_order) || 0,
			price_adjustments: adjustments
		});
	};
	const handleShareCatalog = async () => {
		const active = (services ?? []).filter((s) => s.is_active);
		if (active.length === 0) {
			toast.error("Nenhum serviço ativo para incluir no catálogo");
			return;
		}
		setGeneratingPdf(true);
		try {
			await sharePdfToWhatsapp(generateCatalogPdf(active), "ShinyStudio-Catalogo.pdf", void 0, "Segue nosso catálogo de serviços!");
		} catch (e) {
			toast.error(e.message ?? "Erro ao gerar PDF");
		} finally {
			setGeneratingPdf(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-4 mb-6 lg:flex-row lg:items-start lg:justify-between lg:gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl md:text-3xl font-display font-bold break-words",
						children: "Catálogo de Serviços"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-1 text-sm",
						children: "Gerencie os serviços e as seções do agendamento online"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row gap-2 w-full lg:w-auto lg:shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						disabled: generatingPdf,
						onClick: handleShareCatalog,
						className: "w-full sm:w-auto",
						children: [generatingPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4 mr-2" }), "Enviar PDF"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
						open,
						onOpenChange: (o) => o ? setOpen(true) : closeDialog(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: openNew,
								className: "w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-2" }), "Novo Serviço"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
							className: "max-w-[calc(100vw-2rem)] sm:max-w-lg max-h-[90vh] overflow-y-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing ? "Editar serviço" : "Novo serviço" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: submit,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "s-name",
											children: "Nome *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "s-name",
											name: "name",
											defaultValue: editing?.name ?? "",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "s-desc",
											children: "Descrição"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "s-desc",
											name: "description",
											rows: 3,
											defaultValue: editing?.description ?? ""
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "s-price",
												children: "Preço (R$) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "s-price",
												name: "price",
												type: "number",
												step: "0.01",
												min: "0",
												defaultValue: editing?.price ?? 0,
												required: true
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "s-dur",
												children: "Duração (horas) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "s-dur",
												name: "duration_hours",
												type: "number",
												min: "0.25",
												step: "0.25",
												defaultValue: editing ? editing.duration_minutes / 60 : 1,
												required: true
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Categoria (seção no agendar) *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: category,
												onValueChange: setCategory,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Escolha a seção" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: c,
													children: c
												}, c)) })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "s-order",
													children: "Ordem na lista"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "s-order",
													name: "sort_order",
													type: "number",
													min: 0,
													defaultValue: editing?.sort_order ?? 0
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-muted-foreground",
													children: "Menor número aparece primeiro"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 rounded-lg border border-border p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Acréscimo por tipo de carro (R$)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted-foreground",
											children: "Valor a mais sobre o preço base, conforme o tipo do veículo do cliente"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 gap-3",
											children: BODY_TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: `adj-${t.key}`,
													className: "text-xs text-muted-foreground",
													children: t.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: `adj-${t.key}`,
													type: "number",
													step: "0.01",
													min: "0",
													value: adjustments[t.key],
													onChange: (e) => setAdjustments((prev) => ({
														...prev,
														[t.key]: Math.max(0, Number(e.target.value) || 0)
													}))
												})]
											}, t.key))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between rounded-lg border border-border p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "s-active",
											className: "cursor-pointer",
											children: "Ativo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Disponível na agenda e OS"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											id: "s-active",
											checked: isActive,
											onCheckedChange: setIsActive
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
										className: "flex-col-reverse sm:flex-row gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											onClick: closeDialog,
											className: "w-full sm:w-auto",
											children: "Cancelar"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											disabled: save.isPending,
											className: "w-full sm:w-auto",
											children: editing ? "Salvar" : "Criar"
										})]
									})
								]
							})]
						})]
					})]
				})]
			}),
			(!services || services.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-card/50 border border-border rounded-xl p-10 text-center text-muted-foreground",
				children: "Nenhum serviço cadastrado ainda."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
				children: services?.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border rounded-xl p-5 flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "size-10 rounded-lg bg-primary/15 grid place-items-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-4 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold truncate",
										children: s.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: formatDuration(s.duration_minutes)
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-end gap-1 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 border border-border bg-secondary/50 text-[10px] font-bold rounded-full uppercase tracking-tighter text-muted-foreground",
									children: s.category || "Outros"
								}), !s.is_active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 border border-muted-foreground/30 text-[10px] font-bold rounded-full uppercase tracking-tighter text-muted-foreground",
									children: "Inativo"
								})]
							})]
						}),
						s.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground line-clamp-2",
							children: s.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end justify-between mt-auto pt-2 border-t border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl font-display font-bold",
								children: formatBRL(Number(s.price))
							}), (() => {
								const adj = s.price_adjustments ?? {};
								const parts = BODY_TYPES.filter((t) => Number(adj[t.key] ?? 0) > 0).map((t) => `${t.label} +${formatBRL(Number(adj[t.key]))}`);
								if (parts.length === 0) return null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground mt-0.5 leading-tight",
									children: parts.join(" · ")
								});
							})()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									onClick: () => openEdit(s),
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
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, {
									className: "max-w-[calc(100vw-2rem)] sm:max-w-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Excluir serviço?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
										"\"",
										s.name,
										"\" será removido do catálogo. Agendamentos e OS existentes não serão apagados."
									] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
										onClick: () => remove.mutate(s.id),
										children: "Excluir"
									})] })]
								})] })]
							})]
						})
					]
				}, s.id))
			})
		]
	});
}
//#endregion
export { ServicosPage as component };
