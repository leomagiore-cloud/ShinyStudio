import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { adminDeleteServiceOrder } from "./admin-rpc-Db11xiFf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-context-B4MmmFkd.mjs";
import { n as StatusPill } from "./dashboard-CbfOYUvi.mjs";
import { C as LoaderCircle, I as Clock, M as FileDown, Y as Camera, f as Share2, h as Plus, i as Video, s as Upload, u as Trash2 } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogFooter, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as AdminPinDialog } from "./AdminPinDialog-BiDFVYCU.mjs";
import { r as formatDateTime, t as formatBRL } from "./format-DcWmc8NM.mjs";
import { n as checkScheduleConflict, t as ServiceMultiSelect } from "./ServiceMultiSelect-AqxypEbb.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-CmIv1W53.mjs";
import { a as literalType, l as stringType, o as objectType, r as coerce } from "../_libs/zod.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as generateOsPdf, r as sharePdfToWhatsapp } from "./pdf-BDf8uiMQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ordens-CODB1oJe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	client_id: stringType().uuid(),
	vehicle_id: stringType().uuid().optional().or(literalType("")),
	service_name: stringType().trim().min(2).max(200),
	amount: coerce.number().min(0),
	duration_minutes: coerce.number().int().min(15).max(1440 * 30),
	starts_at: stringType().min(10),
	notes: stringType().trim().max(2e3).optional().or(literalType(""))
});
function toLocalInputValue(d) {
	const pad = (n) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
var CHECKLIST_KEYS = [
	"Pintura ok",
	"Motor / capô",
	"Interno limpo",
	"Rodas / pneus",
	"Vidros",
	"Faróis",
	"Riscos / marcas",
	"Amassados",
	"Objetos pessoais",
	"Combustível anotado"
];
function OrdensPage() {
	const qc = useQueryClient();
	const { isAdmin } = useAuth();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [detailOpen, setDetailOpen] = (0, import_react.useState)(null);
	const [paymentOrder, setPaymentOrder] = (0, import_react.useState)(null);
	const [clientId, setClientId] = (0, import_react.useState)("");
	const [vehicleId, setVehicleId] = (0, import_react.useState)("");
	const [selectedServiceIds, setSelectedServiceIds] = (0, import_react.useState)([]);
	const [serviceName, setServiceName] = (0, import_react.useState)("");
	const [serviceNameTouched, setServiceNameTouched] = (0, import_react.useState)(false);
	const [amount, setAmount] = (0, import_react.useState)("");
	const [amountTouched, setAmountTouched] = (0, import_react.useState)(false);
	const [durationHours, setDurationHours] = (0, import_react.useState)("1");
	const [durationTouched, setDurationTouched] = (0, import_react.useState)(false);
	const [startsAt, setStartsAt] = (0, import_react.useState)(() => toLocalInputValue(/* @__PURE__ */ new Date()));
	const [checklist, setChecklist] = (0, import_react.useState)({});
	const [generatingPdfId, setGeneratingPdfId] = (0, import_react.useState)(null);
	const [pinDeleteId, setPinDeleteId] = (0, import_react.useState)(null);
	const [editTimeOrder, setEditTimeOrder] = (0, import_react.useState)(null);
	const [conflictConfirm, setConflictConfirm] = (0, import_react.useState)(null);
	const [editStartsAt, setEditStartsAt] = (0, import_react.useState)("");
	const toggleService = (id) => setSelectedServiceIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	const { data: orders } = useQuery({
		queryKey: ["orders"],
		queryFn: async () => {
			const { data } = await supabase.from("service_orders").select("*, clients(name, whatsapp), vehicles(plate, model, brand)").order("created_at", { ascending: false });
			return data ?? [];
		}
	});
	const { data: clients } = useQuery({
		queryKey: ["clients-list"],
		queryFn: async () => (await supabase.from("clients").select("id, name").order("name")).data ?? []
	});
	const { data: vehicles } = useQuery({
		queryKey: ["vehicles-list", clientId],
		queryFn: async () => clientId ? (await supabase.from("vehicles").select("id, plate, model").eq("client_id", clientId)).data ?? [] : [],
		enabled: !!clientId
	});
	const { data: services } = useQuery({
		queryKey: ["services-list"],
		queryFn: async () => (await supabase.from("service_catalog").select("id, name, price, duration_minutes").eq("is_active", true)).data ?? []
	});
	(0, import_react.useEffect)(() => {
		const sel = services?.filter((s) => selectedServiceIds.includes(s.id)) ?? [];
		if (!serviceNameTouched) setServiceName(sel.map((s) => s.name).join(" + "));
		if (!amountTouched) setAmount(sel.reduce((sum, s) => sum + Number(s.price), 0).toFixed(2));
		if (!durationTouched) {
			const totalMin = sel.reduce((sum, s) => sum + s.duration_minutes, 0);
			setDurationHours(totalMin > 0 ? String(totalMin / 60) : "1");
		}
	}, [selectedServiceIds, services]);
	const create = useMutation({
		mutationFn: async (input) => {
			const parsed = schema.parse(input);
			const starts = new Date(parsed.starts_at);
			if (Number.isNaN(starts.getTime())) throw new Error("Horário de entrada inválido");
			const ends = new Date(starts.getTime() + parsed.duration_minutes * 6e4);
			const { data: createdOrder, error } = await supabase.from("service_orders").insert({
				client_id: parsed.client_id,
				vehicle_id: parsed.vehicle_id || null,
				service_id: input.service_ids[0] || null,
				service_name: parsed.service_name,
				amount: parsed.amount,
				payment_method: "pendente",
				status: "em_andamento",
				starts_at: starts.toISOString(),
				ends_at: ends.toISOString(),
				started_at: starts.toISOString(),
				notes: parsed.notes || null,
				checklist
			}).select("id").single();
			if (error) throw error;
			const ids = input.service_ids ?? [];
			if (ids.length > 0) {
				const items = ids.map((id) => {
					const s = services?.find((x) => x.id === id);
					return {
						order_id: createdOrder.id,
						service_id: id,
						service_name: s?.name ?? "",
						price: s?.price ?? 0,
						duration_minutes: s?.duration_minutes ?? 0
					};
				});
				const { error: itemsErr } = await supabase.from("service_order_items").insert(items);
				if (itemsErr) throw itemsErr;
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["orders"] });
			qc.invalidateQueries({ queryKey: ["dashboard-stats"] });
			toast.success("OS criada — horário bloqueado na agenda");
			setOpen(false);
			setClientId("");
			setVehicleId("");
			setSelectedServiceIds([]);
			setChecklist({});
			setServiceName("");
			setServiceNameTouched(false);
			setAmount("");
			setAmountTouched(false);
			setDurationHours("1");
			setDurationTouched(false);
			setStartsAt(toLocalInputValue(/* @__PURE__ */ new Date()));
		},
		onError: (e) => toast.error(e.message ?? "Erro")
	});
	const deleteOrder = useMutation({
		mutationFn: async ({ id, pin }) => {
			await adminDeleteServiceOrder(id, pin ?? null);
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["orders"] });
			qc.invalidateQueries({ queryKey: ["dashboard-stats"] });
			qc.invalidateQueries({ queryKey: ["gallery"] });
			toast.success("OS excluída");
			setPinDeleteId(null);
		},
		onError: (e) => toast.error(e.message ?? "Erro ao excluir — verifique o PIN")
	});
	const updateOrderTime = useMutation({
		mutationFn: async ({ id, startsAtLocal, durationMs }) => {
			const starts = new Date(startsAtLocal);
			if (Number.isNaN(starts.getTime())) throw new Error("Horário inválido");
			const ends = new Date(starts.getTime() + durationMs);
			const { conflict, reason } = await checkScheduleConflict({
				startsAt: starts,
				endsAt: ends,
				excludeOrderId: id
			});
			if (conflict) throw new Error(reason ?? "Esse horário já está ocupado.");
			const { error } = await supabase.from("service_orders").update({
				starts_at: starts.toISOString(),
				ends_at: ends.toISOString(),
				started_at: starts.toISOString()
			}).eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["orders"] });
			toast.success("Horário de entrada atualizado");
			setEditTimeOrder(null);
		},
		onError: (e) => toast.error(e.message)
	});
	const updateStatus = useMutation({
		mutationFn: async ({ id, status }) => {
			const patch = { status };
			if (status === "em_andamento") patch.started_at = (/* @__PURE__ */ new Date()).toISOString();
			const { error } = await supabase.from("service_orders").update(patch).eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["orders"] });
			qc.invalidateQueries({ queryKey: ["dashboard-stats"] });
			toast.success("Status atualizado");
		},
		onError: (e) => toast.error(e.message)
	});
	const completeOrder = useMutation({
		mutationFn: async ({ id, payment_method, installments }) => {
			const { error } = await supabase.from("service_orders").update({
				status: "concluido",
				completed_at: (/* @__PURE__ */ new Date()).toISOString(),
				payment_method,
				installments,
				paid_at: payment_method !== "pendente" ? (/* @__PURE__ */ new Date()).toISOString() : null
			}).eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["orders"] });
			qc.invalidateQueries({ queryKey: ["dashboard-stats"] });
			toast.success("OS concluída!");
			setPaymentOrder(null);
		},
		onError: (e) => toast.error(e.message)
	});
	const handleStatusChange = (order, status) => {
		if (status === "concluido") {
			setPaymentOrder(order);
			return;
		}
		updateStatus.mutate({
			id: order.id,
			status
		});
	};
	const submit = async (e) => {
		e.preventDefault();
		const fd = Object.fromEntries(new FormData(e.currentTarget));
		const input = {
			client_id: clientId,
			vehicle_id: vehicleId,
			service_name: serviceName,
			amount,
			duration_minutes: Math.round(Number(durationHours || 0) * 60),
			starts_at: startsAt,
			notes: fd.notes,
			service_ids: selectedServiceIds
		};
		try {
			const parsed = schema.parse(input);
			const starts = new Date(parsed.starts_at);
			const { conflict, reason } = await checkScheduleConflict({
				startsAt: starts,
				endsAt: new Date(starts.getTime() + parsed.duration_minutes * 6e4)
			});
			if (conflict) {
				setConflictConfirm({
					input,
					reason: reason ?? "Já existe uma OS aberta nesse horário."
				});
				return;
			}
			create.mutate(input);
		} catch (err) {
			toast.error(err.message ?? "Confira os dados do formulário");
		}
	};
	const handleShareGallery = async (o) => {
		const url = `${window.location.origin}/galeria/${o.id}`;
		const text = `Olá, ${(o.clients?.name ?? "").trim().split(" ")[0] || "tudo bem"}! 😊\n\n📸 Segue o link com as fotos de antes e depois da Ordem de Serviço #${String(o.order_number).padStart(4, "0")}, referente ao ${o.service_name}:\n${url}\n\n🙏 Agradecemos a confiança e permanecemos à disposição.\n\nEquipe Estética Shiny ✨`;
		if (navigator.share) try {
			await navigator.share({
				title: "Antes & Depois",
				text
			});
			return;
		} catch {
			return;
		}
		if (o.clients?.whatsapp) window.open(`https://wa.me/${o.clients.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank");
		else {
			await navigator.clipboard.writeText(url);
			toast.success("Link copiado!");
		}
	};
	const handleGeneratePdf = async (o) => {
		setGeneratingPdfId(o.id);
		try {
			const { data: items } = await supabase.from("service_order_items").select("service_name, price").eq("order_id", o.id);
			const { data: photoRows } = await supabase.from("service_photos").select("kind, storage_path").eq("order_id", o.id).not("storage_path", "ilike", "%.mp4").not("storage_path", "ilike", "%.mov").not("storage_path", "ilike", "%.webm");
			const photos = (await Promise.all((photoRows ?? []).map(async (p) => {
				const { data: signed } = await supabase.storage.from("service-photos").createSignedUrl(p.storage_path, 300);
				return signed?.signedUrl ? {
					kind: p.kind,
					url: signed.signedUrl
				} : null;
			}))).filter((p) => !!p);
			const blob = await generateOsPdf(o, items ?? [], photos);
			const filename = `ShinyStudio-OS-${String(o.order_number).padStart(4, "0")}.pdf`;
			const message = `Olá, ${(o.clients?.name ?? "").trim().split(" ")[0] || "tudo bem"}! 😊\n\n📄 Segue em PDF o resumo da Ordem de Serviço #${String(o.order_number).padStart(4, "0")}, referente ao ${o.service_name}.\n\n🙏 Agradecemos a confiança e permanecemos à disposição.\n\nEquipe Estética Shiny ✨`;
			await sharePdfToWhatsapp(blob, filename, o.clients?.whatsapp, message);
		} catch (e) {
			toast.error(e.message ?? "Erro ao gerar PDF");
		} finally {
			setGeneratingPdfId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-8 max-w-[1600px] mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex justify-between items-center mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-display font-bold",
					children: "Ordens de Serviço"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground mt-1",
					children: [orders?.length ?? 0, " OS no total"]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
					open,
					onOpenChange: setOpen,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-2" }), "Nova OS"] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
						className: "max-w-lg max-h-[90vh] overflow-y-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Nova ordem de serviço" }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground -mt-2",
								children: "Ao criar, o horário fica reservado na agenda pela duração informada."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: submit,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Cliente *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: clientId,
											onValueChange: (v) => {
												setClientId(v);
												setVehicleId("");
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Selecione" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: clients?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: c.id,
												children: c.name
											}, c.id)) })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Veículo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: vehicleId,
											onValueChange: setVehicleId,
											disabled: !clientId,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: clientId ? "Selecione" : "Cliente primeiro" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: vehicles?.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: v.id,
												children: [v.model, v.plate].filter(Boolean).join(" · ")
											}, v.id)) })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Serviços do catálogo (um ou mais)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceMultiSelect, {
											services,
											selectedIds: selectedServiceIds,
											onToggle: toggleService
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "o-name",
											children: "Nome do serviço (na OS) *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "o-name",
											name: "service_name",
											value: serviceName,
											required: true,
											onChange: (e) => {
												setServiceName(e.target.value);
												setServiceNameTouched(true);
											}
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "o-amount",
												children: "Valor (R$) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "o-amount",
												name: "amount",
												type: "number",
												step: "0.01",
												value: amount,
												required: true,
												onChange: (e) => {
													setAmount(e.target.value);
													setAmountTouched(true);
												}
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "o-duration",
												children: "Tempo estimado (horas) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "o-duration",
												name: "duration_hours",
												type: "number",
												min: "0.25",
												step: "0.25",
												value: durationHours,
												required: true,
												onChange: (e) => {
													setDurationHours(e.target.value);
													setDurationTouched(true);
												}
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "o-starts",
											children: "Horário de entrada *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "o-starts",
											name: "starts_at",
											type: "datetime-local",
											value: startsAt,
											required: true,
											onChange: (e) => setStartsAt(e.target.value)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Checklist de entrada do veículo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 gap-2",
											children: CHECKLIST_KEYS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex items-center gap-2 text-sm cursor-pointer p-2.5 rounded-lg bg-secondary/40 border border-border",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: !!checklist[k],
													onChange: (e) => setChecklist({
														...checklist,
														[k]: e.target.checked
													})
												}), k]
											}, k))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "o-notes",
											children: "Observações"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "o-notes",
											name: "notes",
											rows: 2
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										disabled: create.isPending,
										children: "Criar OS"
									}) })
								]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:hidden space-y-3",
				children: [(!orders || orders.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-card/50 border border-border rounded-xl p-10 text-center text-muted-foreground",
					children: "Nenhuma OS criada ainda."
				}), orders?.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border rounded-xl p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-xs text-muted-foreground",
										children: [
											"#",
											String(o.order_number).padStart(4, "0"),
											" · ",
											formatDateTime(o.created_at)
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold truncate mt-0.5",
										children: o.clients?.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground truncate",
										children: o.vehicles ? `${o.vehicles.brand ?? ""} ${o.vehicles.model ?? ""} ${o.vehicles.plate ? "· " + o.vehicles.plate : ""}` : "—"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: o.status })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground truncate",
								children: o.service_name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display font-semibold shrink-0",
								children: formatBRL(Number(o.amount))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2 pt-2 border-t border-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => setDetailOpen(o),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-3.5 mr-1" }), "Mídia"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => handleShareGallery(o),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-3.5 mr-1" }), "Galeria"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									disabled: generatingPdfId === o.id,
									onClick: () => handleGeneratePdf(o),
									children: [generatingPdfId === o.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 mr-1 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-3.5 mr-1" }), "PDF"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => {
										setEditTimeOrder(o);
										setEditStartsAt(toLocalInputValue(new Date(o.starts_at)));
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" })
								}),
								isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										size: "sm",
										className: "text-destructive hover:text-destructive",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
									"Excluir OS #",
									String(o.order_number).padStart(4, "0"),
									"?"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Essa ação não pode ser desfeita. Fotos e vídeos também serão apagados." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
									onClick: () => deleteOrder.mutate({ id: o.id }),
									children: "Excluir"
								})] })] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									className: "text-destructive hover:text-destructive",
									onClick: () => setPinDeleteId(o.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: o.status,
									onValueChange: (v) => handleStatusChange(o, v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "h-9 flex-1 min-w-[130px] text-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "orcamento",
											children: "Orçamento"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "pendente",
											children: "Pendente"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "confirmado",
											children: "Confirmado"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "em_andamento",
											children: "Em andamento"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "concluido",
											children: "Concluído"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "cancelado",
											children: "Cancelado"
										})
									] })]
								})
							]
						})
					]
				}, o.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden md:block bg-card border border-border rounded-xl overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-secondary/40 text-xs uppercase tracking-wider text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-4",
								children: "OS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-left p-4",
								children: "Cliente / Veículo"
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
								className: "text-right p-4",
								children: "Valor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "text-right p-4",
								children: "Ações"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
						className: "divide-y divide-border",
						children: [(!orders || orders.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: 6,
							className: "p-10 text-center text-muted-foreground",
							children: "Nenhuma OS criada ainda."
						}) }), orders?.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "hover:bg-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "p-4 font-mono text-xs",
									children: [
										"#",
										String(o.order_number).padStart(4, "0"),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-muted-foreground mt-0.5",
											children: formatDateTime(o.created_at)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium",
										children: o.clients?.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: o.vehicles ? `${o.vehicles.brand ?? ""} ${o.vehicles.model ?? ""} ${o.vehicles.plate ? "· " + o.vehicles.plate : ""}` : "—"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-4",
									children: o.service_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: o.status })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-4 text-right font-display font-semibold",
									children: formatBRL(Number(o.amount))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2 justify-end flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "outline",
												size: "sm",
												onClick: () => setDetailOpen(o),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-3.5 mr-1" }), "Mídia"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "outline",
												size: "sm",
												onClick: () => handleShareGallery(o),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-3.5 mr-1" }), "Galeria"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "outline",
												size: "sm",
												disabled: generatingPdfId === o.id,
												onClick: () => handleGeneratePdf(o),
												children: [generatingPdfId === o.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 mr-1 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-3.5 mr-1" }), "PDF"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: o.status,
												onValueChange: (v) => handleStatusChange(o, v),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													className: "h-9 w-36 text-xs",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "orcamento",
														children: "Orçamento"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "pendente",
														children: "Pendente"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "confirmado",
														children: "Confirmado"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "em_andamento",
														children: "Em andamento"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "concluido",
														children: "Concluído"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "cancelado",
														children: "Cancelado"
													})
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												"aria-label": "Editar horário",
												onClick: () => {
													setEditTimeOrder(o);
													setEditStartsAt(toLocalInputValue(new Date(o.starts_at)));
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" })
											}),
											isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
												asChild: true,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "icon",
													"aria-label": "Excluir OS",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
												"Excluir OS #",
												String(o.order_number).padStart(4, "0"),
												"?"
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Essa ação não pode ser desfeita. Fotos e vídeos também serão apagados." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
												onClick: () => deleteOrder.mutate({ id: o.id }),
												children: "Excluir"
											})] })] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												"aria-label": "Excluir OS",
												onClick: () => setPinDeleteId(o.id),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
											})
										]
									})
								})
							]
						}, o.id))]
					})]
				})
			}),
			detailOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotosDialog, {
				order: detailOpen,
				onClose: () => setDetailOpen(null)
			}),
			paymentOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentDialog, {
				order: paymentOrder,
				onClose: () => setPaymentOrder(null),
				onConfirm: (payment_method, installments) => completeOrder.mutate({
					id: paymentOrder.id,
					payment_method,
					installments
				}),
				loading: completeOrder.isPending
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPinDialog, {
				open: !!pinDeleteId,
				onOpenChange: (o) => !o && setPinDeleteId(null),
				loading: deleteOrder.isPending,
				entityLabel: "esta OS",
				onConfirm: (pin) => deleteOrder.mutate({
					id: pinDeleteId,
					pin
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!conflictConfirm,
				onOpenChange: (o) => !o && setConflictConfirm(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Horário ocupado" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [conflictConfirm?.reason, " Quer criar esta OS mesmo assim?"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					onClick: () => setConflictConfirm(null),
					children: "Cancelar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: () => {
						if (conflictConfirm) create.mutate(conflictConfirm.input);
						setConflictConfirm(null);
					},
					children: "Criar mesmo assim"
				})] })] })
			}),
			editTimeOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: true,
				onOpenChange: (o) => !o && setEditTimeOrder(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Editar horário — OS #", String(editTimeOrder.order_number).padStart(4, "0")] }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "edit-starts",
								children: "Horário de entrada"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "edit-starts",
								type: "datetime-local",
								value: editStartsAt,
								onChange: (e) => setEditStartsAt(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => setEditTimeOrder(null),
							children: "Cancelar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: updateOrderTime.isPending,
							onClick: () => {
								const durationMs = new Date(editTimeOrder.ends_at).getTime() - new Date(editTimeOrder.starts_at).getTime();
								updateOrderTime.mutate({
									id: editTimeOrder.id,
									startsAtLocal: editStartsAt,
									durationMs
								});
							},
							children: "Salvar"
						})] })
					]
				})
			})
		]
	});
}
function PaymentDialog({ order, onClose, onConfirm, loading }) {
	const [method, setMethod] = (0, import_react.useState)("pix");
	const [installments, setInstallments] = (0, import_react.useState)(1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Finalizar OS #", String(order.order_number).padStart(4, "0")] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground -mt-2",
					children: [
						"Valor total:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground",
							children: formatBRL(Number(order.amount))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Forma de pagamento" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: method,
							onValueChange: setMethod,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "dinheiro",
									children: "Dinheiro"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "pix",
									children: "PIX"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "cartao_credito",
									children: "Cartão de crédito"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "cartao_debito",
									children: "Cartão de débito"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "transferencia",
									children: "Transferência"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "convenio",
									children: "Convênio"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "pendente",
									children: "Pendente / a receber"
								})
							] })]
						})]
					}), method === "cartao_credito" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Parcelas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: String(installments),
							onValueChange: (v) => setInstallments(Number(v)),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "1",
								children: "À vista (1x)"
							}), Array.from({ length: 11 }, (_, i) => i + 2).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: String(n),
								children: [n, "x"]
							}, n))] })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: onClose,
					children: "Cancelar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: loading,
					onClick: () => onConfirm(method, method === "cartao_credito" ? installments : 1),
					children: "Confirmar e concluir"
				})] })
			]
		})
	});
}
function PhotosDialog({ order, onClose }) {
	const qc = useQueryClient();
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const { data: photos } = useQuery({
		queryKey: ["photos", order.id],
		queryFn: async () => {
			const { data } = await supabase.from("service_photos").select("*").eq("order_id", order.id).order("created_at");
			return await Promise.all((data ?? []).map(async (p) => {
				const { data: signed } = await supabase.storage.from("service-photos").createSignedUrl(p.storage_path, 3600);
				return {
					...p,
					url: signed?.signedUrl
				};
			}));
		}
	});
	const isVideo = (path) => /\.(mp4|mov|webm|m4v|avi)$/i.test(path);
	const MAX_FILE_MB = 50;
	const upload = async (file, kind) => {
		if (file.size > MAX_FILE_MB * 1024 * 1024) {
			const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
			toast.error(`"${file.name}" tem ${sizeMb}MB — limite ${MAX_FILE_MB}MB por arquivo.`, { duration: 8e3 });
			return;
		}
		setUploading(true);
		try {
			const path = `${order.id}/${kind}-${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
			const { error: upErr } = await supabase.storage.from("service-photos").upload(path, file);
			if (upErr) throw upErr;
			const { error } = await supabase.from("service_photos").insert({
				order_id: order.id,
				kind,
				storage_path: path
			});
			if (error) throw error;
			qc.invalidateQueries({ queryKey: ["photos", order.id] });
			qc.invalidateQueries({ queryKey: ["gallery"] });
			toast.success("Arquivo enviado");
		} catch (e) {
			toast.error(e.message);
		} finally {
			setUploading(false);
		}
	};
	const del = async (id, path) => {
		await supabase.storage.from("service-photos").remove([path]);
		await supabase.from("service_photos").delete().eq("id", id);
		qc.invalidateQueries({ queryKey: ["photos", order.id] });
		qc.invalidateQueries({ queryKey: ["gallery"] });
	};
	const antes = photos?.filter((p) => p.kind === "antes") ?? [];
	const depois = photos?.filter((p) => p.kind === "depois") ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-3xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Fotos e vídeos da OS #", String(order.order_number).padStart(4, "0")] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-6",
				children: ["antes", "depois"].map((kind) => {
					const list = kind === "antes" ? antes : depois;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display font-bold capitalize",
							children: kind
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "cursor-pointer inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-3.5" }),
								"Enviar",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: "image/*,video/*",
									multiple: true,
									className: "hidden",
									disabled: uploading,
									onChange: async (e) => {
										const files = Array.from(e.target.files ?? []);
										for (const f of files) await upload(f, kind);
										e.target.value = "";
									}
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-span-2 aspect-square bg-secondary/30 rounded-lg border border-dashed border-border grid place-items-center text-xs text-muted-foreground",
							children: "Sem arquivos"
						}), list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative group aspect-square rounded-lg overflow-hidden bg-secondary border border-border",
							children: [p.url && isVideo(p.storage_path) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full h-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									src: p.url,
									className: "w-full h-full object-cover",
									muted: true,
									playsInline: true,
									preload: "metadata"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 grid place-items-center bg-black/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "size-6 text-white drop-shadow" })
								})]
							}) : p.url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.url,
								alt: kind,
								className: "w-full h-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => del(p.id, p.storage_path),
								className: "absolute top-1 right-1 p-1 rounded-md bg-destructive/80 text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3" })
							})]
						}, p.id))]
					})] }, kind);
				})
			})]
		})
	});
}
//#endregion
export { OrdensPage as component };
