import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { adminDeleteClient } from "./admin-rpc-Db11xiFf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-context-B4MmmFkd.mjs";
import { C as LoaderCircle, _ as Pencil, h as Plus, m as Search, u as Trash2, v as Navigation, y as MessageCircle } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogFooter, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as AdminPinDialog } from "./AdminPinDialog-BiDFVYCU.mjs";
import { o as onlyDigits, s as whatsappLink } from "./format-DcWmc8NM.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as literalType, l as stringType, o as objectType } from "../_libs/zod.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clientes-D98JuLAj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	name: stringType().trim().min(2, "Nome muito curto").max(120),
	phone: stringType().trim().max(30).optional().or(literalType("")),
	whatsapp: stringType().trim().max(30).optional().or(literalType("")),
	email: stringType().trim().email("E-mail inválido").max(255).optional().or(literalType("")),
	notes: stringType().trim().max(1e3).optional().or(literalType("")),
	address_zip: stringType().trim().max(12).optional().or(literalType("")),
	address_street: stringType().trim().max(160).optional().or(literalType("")),
	address_number: stringType().trim().max(20).optional().or(literalType("")),
	address_complement: stringType().trim().max(80).optional().or(literalType("")),
	address_neighborhood: stringType().trim().max(100).optional().or(literalType("")),
	address_city: stringType().trim().max(100).optional().or(literalType("")),
	address_state: stringType().trim().max(2).optional().or(literalType(""))
});
function fullAddress(c) {
	if (!c) return "";
	const line1 = [c.address_street, c.address_number].filter(Boolean).join(", ");
	const line2 = [
		c.address_neighborhood,
		c.address_city,
		c.address_state
	].filter(Boolean).join(", ");
	return [
		line1,
		c.address_complement,
		line2,
		c.address_zip
	].filter(Boolean).join(" — ");
}
function gpsLink(c) {
	const addr = [
		[c.address_street, c.address_number].filter(Boolean).join(", "),
		c.address_neighborhood,
		c.address_city,
		c.address_state,
		c.address_zip
	].filter(Boolean).join(", ");
	return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr)}`;
}
function ClientesPage() {
	const qc = useQueryClient();
	const { isAdmin } = useAuth();
	const [pinDeleteId, setPinDeleteId] = (0, import_react.useState)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [cepLoading, setCepLoading] = (0, import_react.useState)(false);
	const [addr, setAddr] = (0, import_react.useState)({
		address_zip: "",
		address_street: "",
		address_number: "",
		address_complement: "",
		address_neighborhood: "",
		address_city: "",
		address_state: ""
	});
	const { data: clients } = useQuery({
		queryKey: ["clients", search],
		queryFn: async () => {
			let q = supabase.from("clients").select("*, vehicles(id, plate, model), profiles!clients_created_by_fkey(full_name)").order("created_at", { ascending: false });
			if (search.trim()) q = q.ilike("name", `%${search.trim()}%`);
			const { data, error } = await q;
			if (error) throw error;
			return data ?? [];
		}
	});
	const upsert = useMutation({
		mutationFn: async (input) => {
			const parsed = schema.parse(input);
			const payload = {
				name: parsed.name,
				phone: parsed.phone || null,
				whatsapp: parsed.whatsapp || null,
				email: parsed.email || null,
				notes: parsed.notes || null,
				address_zip: parsed.address_zip || null,
				address_street: parsed.address_street || null,
				address_number: parsed.address_number || null,
				address_complement: parsed.address_complement || null,
				address_neighborhood: parsed.address_neighborhood || null,
				address_city: parsed.address_city || null,
				address_state: parsed.address_state ? parsed.address_state.toUpperCase() : null
			};
			if (editing) {
				const { error } = await supabase.from("clients").update(payload).eq("id", editing.id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("clients").insert(payload);
				if (error) throw error;
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["clients"] });
			toast.success(editing ? "Cliente atualizado" : "Cliente cadastrado");
			closeDialog();
		},
		onError: (e) => toast.error(e.message ?? "Erro ao salvar")
	});
	const del = useMutation({
		mutationFn: async ({ id, pin }) => {
			await adminDeleteClient(id, pin ?? null);
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["clients"] });
			toast.success("Cliente removido");
			setPinDeleteId(null);
		},
		onError: (e) => {
			if (e.code === "23503" || /foreign key/i.test(e.message ?? "")) {
				toast.error("Esse cliente tem ordens de serviço no histórico e não pode ser excluído (isso protege seu histórico financeiro). Se quiser, edite os dados dele em vez de excluir.");
				return;
			}
			toast.error(e.message ?? "Erro ao excluir — verifique o PIN");
		}
	});
	const openNew = () => {
		setEditing(null);
		setAddr({
			address_zip: "",
			address_street: "",
			address_number: "",
			address_complement: "",
			address_neighborhood: "",
			address_city: "",
			address_state: ""
		});
		setOpen(true);
	};
	const openEdit = (c) => {
		setEditing(c);
		setAddr({
			address_zip: c.address_zip ?? "",
			address_street: c.address_street ?? "",
			address_number: c.address_number ?? "",
			address_complement: c.address_complement ?? "",
			address_neighborhood: c.address_neighborhood ?? "",
			address_city: c.address_city ?? "",
			address_state: c.address_state ?? ""
		});
		setOpen(true);
	};
	const closeDialog = () => {
		setOpen(false);
		setEditing(null);
	};
	const lookupCep = async (rawCep) => {
		const cep = onlyDigits(rawCep);
		if (cep.length !== 8) return;
		setCepLoading(true);
		try {
			const data = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json();
			if (data.erro) {
				toast.error("CEP não encontrado");
				return;
			}
			setAddr((prev) => ({
				...prev,
				address_street: data.logradouro || prev.address_street,
				address_neighborhood: data.bairro || prev.address_neighborhood,
				address_city: data.localidade || prev.address_city,
				address_state: data.uf || prev.address_state
			}));
		} catch {
			toast.error("Não foi possível buscar o CEP agora");
		} finally {
			setCepLoading(false);
		}
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		upsert.mutate({
			...Object.fromEntries(fd),
			...addr
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-8 max-w-[1600px] mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex justify-between items-center mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-display font-bold",
					children: "Clientes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground mt-1",
					children: [clients?.length ?? 0, " clientes cadastrados"]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
					open,
					onOpenChange: (o) => o ? setOpen(true) : closeDialog(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: openNew,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-2" }), "Novo Cliente"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-w-lg max-h-[90vh] overflow-y-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [editing ? "Editar" : "Novo", " cliente"] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "c-name",
										children: "Nome *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "c-name",
										name: "name",
										defaultValue: editing?.name,
										required: true
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "c-phone",
											children: "Telefone"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "c-phone",
											name: "phone",
											defaultValue: editing?.phone ?? "",
											placeholder: "(11) 9999-9999"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "c-wa",
											children: "WhatsApp"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "c-wa",
											name: "whatsapp",
											defaultValue: editing?.whatsapp ?? "",
											placeholder: "(11) 99999-9999"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "c-email",
										children: "E-mail"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "c-email",
										name: "email",
										type: "email",
										defaultValue: editing?.email ?? ""
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-border space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold uppercase tracking-wider text-muted-foreground pt-2",
											children: "Endereço"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "c-zip",
													children: "CEP"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "c-zip",
														value: addr.address_zip,
														placeholder: "00000-000",
														onChange: (e) => setAddr({
															...addr,
															address_zip: e.target.value
														}),
														onBlur: (e) => lookupCep(e.target.value)
													}), cepLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" })]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "c-number",
													children: "Número"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "c-number",
													value: addr.address_number,
													onChange: (e) => setAddr({
														...addr,
														address_number: e.target.value
													})
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "c-street",
												children: "Rua"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "c-street",
												value: addr.address_street,
												onChange: (e) => setAddr({
													...addr,
													address_street: e.target.value
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "c-complement",
													children: "Complemento"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "c-complement",
													value: addr.address_complement,
													onChange: (e) => setAddr({
														...addr,
														address_complement: e.target.value
													})
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "c-neighborhood",
													children: "Bairro"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "c-neighborhood",
													value: addr.address_neighborhood,
													onChange: (e) => setAddr({
														...addr,
														address_neighborhood: e.target.value
													})
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-[1fr_80px] gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "c-city",
													children: "Cidade"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "c-city",
													value: addr.address_city,
													onChange: (e) => setAddr({
														...addr,
														address_city: e.target.value
													})
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "c-state",
													children: "UF"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "c-state",
													maxLength: 2,
													className: "uppercase",
													value: addr.address_state,
													onChange: (e) => setAddr({
														...addr,
														address_state: e.target.value.toUpperCase()
													})
												})]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "c-notes",
										children: "Observações"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "c-notes",
										name: "notes",
										defaultValue: editing?.notes ?? "",
										rows: 3
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: upsert.isPending,
									children: "Salvar"
								}) })
							]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mb-6 max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "pl-9",
					placeholder: "Buscar por nome...",
					value: search,
					onChange: (e) => setSearch(e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:hidden space-y-3",
				children: [(!clients || clients.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-card/50 border border-border rounded-xl p-10 text-center text-muted-foreground",
					children: "Nenhum cliente ainda. Cadastre o primeiro."
				}), clients?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border rounded-xl p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: c.name
							}),
							c.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: c.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-0.5",
								children: c.phone ?? c.whatsapp ?? "Sem contato"
							}),
							isAdmin && c.profiles?.full_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground/60 mt-0.5",
								children: ["Cadastrado por ", c.profiles.full_name]
							})
						] }),
						c.address_street && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: fullAddress(c)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: c.vehicles?.length ? c.vehicles.map((v) => v.model || v.plate).filter(Boolean).join(", ") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "italic",
								children: "Sem veículos"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-2 border-t border-border",
							children: [
								c.address_street && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: gpsLink(c),
									target: "_blank",
									rel: "noreferrer",
									className: "p-2 rounded-md bg-secondary/60 text-primary",
									"aria-label": "Abrir no GPS",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "size-4" })
								}),
								c.whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: whatsappLink(c.whatsapp, `Olá ${c.name}, aqui é da Shiny Studio!`),
									target: "_blank",
									rel: "noreferrer",
									className: "p-2 rounded-md bg-secondary/60 text-success",
									"aria-label": "WhatsApp",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => openEdit(c),
									className: "p-2 rounded-md bg-secondary/60 text-muted-foreground",
									"aria-label": "Editar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => isAdmin ? confirm(`Excluir ${c.name}?`) && del.mutate({ id: c.id }) : setPinDeleteId(c.id),
									className: "p-2 rounded-md bg-secondary/60 text-destructive ml-auto",
									"aria-label": "Excluir",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
								})
							]
						})
					]
				}, c.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden md:block bg-card border border-border rounded-xl overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-secondary/40 text-xs uppercase tracking-wider text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-4 font-semibold",
								children: "Nome"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-4 font-semibold",
								children: "Contato"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-4 font-semibold",
								children: "Endereço"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-4 font-semibold",
								children: "Veículos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right p-4 font-semibold",
								children: "Ações"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
						className: "divide-y divide-border",
						children: [(!clients || clients.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: 5,
							className: "p-10 text-center text-muted-foreground",
							children: "Nenhum cliente ainda. Cadastre o primeiro."
						}) }), clients?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "hover:bg-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "p-4 font-medium",
									children: [
										c.name,
										c.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground",
											children: c.email
										}),
										isAdmin && c.profiles?.full_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-muted-foreground/60",
											children: ["Cadastrado por ", c.profiles.full_name]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-4 text-muted-foreground",
									children: c.phone ?? c.whatsapp ?? "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-4 text-muted-foreground max-w-[220px]",
									children: c.address_street ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs line-clamp-2",
										children: fullAddress(c)
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs italic",
										children: "Sem endereço"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-4 text-muted-foreground",
									children: c.vehicles?.length ? c.vehicles.map((v) => v.model || v.plate).filter(Boolean).join(", ") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs italic",
										children: "Sem veículos"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2 justify-end",
										children: [
											c.address_street && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: gpsLink(c),
												target: "_blank",
												rel: "noreferrer",
												className: "p-2 rounded-md hover:bg-primary/10 text-primary transition-colors",
												"aria-label": "Abrir no GPS",
												title: "Abrir no GPS",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "size-4" })
											}),
											c.whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: whatsappLink(c.whatsapp, `Olá ${c.name}, aqui é da Shiny Studio!`),
												target: "_blank",
												rel: "noreferrer",
												className: "p-2 rounded-md hover:bg-success/10 text-success transition-colors",
												"aria-label": "WhatsApp",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => openEdit(c),
												className: "p-2 rounded-md hover:bg-white/5 text-muted-foreground transition-colors",
												"aria-label": "Editar",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => isAdmin ? confirm(`Excluir ${c.name}?`) && del.mutate({ id: c.id }) : setPinDeleteId(c.id),
												className: "p-2 rounded-md hover:bg-destructive/10 text-destructive transition-colors",
												"aria-label": "Excluir",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
											})
										]
									})
								})
							]
						}, c.id))]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPinDialog, {
				open: !!pinDeleteId,
				onOpenChange: (o) => !o && setPinDeleteId(null),
				loading: del.isPending,
				entityLabel: "este cliente",
				onConfirm: (pin) => del.mutate({
					id: pinDeleteId,
					pin
				})
			})
		]
	});
}
//#endregion
export { ClientesPage as component };
