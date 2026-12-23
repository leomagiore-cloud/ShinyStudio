import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { adminDeleteAppointment } from "./admin-rpc-Db11xiFf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-context-B4MmmFkd.mjs";
import { n as StatusPill } from "./dashboard-CbfOYUvi.mjs";
import { B as CircleCheck, C as LoaderCircle, U as ChevronRight, W as ChevronLeft, h as Plus, u as Trash2, z as CircleX } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogFooter, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as AdminPinDialog } from "./AdminPinDialog-BiDFVYCU.mjs";
import { n as checkScheduleConflict, t as ServiceMultiSelect } from "./ServiceMultiSelect-AqxypEbb.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-CmIv1W53.mjs";
import { n as confirmOnlineBooking, t as cancelOnlineBooking } from "./confirm-booking-CDqKaWO0.mjs";
import { a as literalType, i as enumType, l as stringType, o as objectType, r as coerce } from "../_libs/zod.mjs";
import "./booking.functions-DVU6Z6vx.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as format, f as startOfWeek, l as isSameDay, n as subWeeks, o as endOfWeek, p as addDays, r as parseISO, t as ptBR, u as addWeeks } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/agenda-DJNC2FB0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	client_id: stringType().uuid(),
	vehicle_id: stringType().uuid().nullable().optional().or(literalType("")),
	title: stringType().trim().min(2).max(160),
	starts_at: stringType().min(10),
	duration_minutes: coerce.number().int().min(15).max(1440 * 30),
	status: enumType([
		"pendente",
		"confirmado",
		"em_andamento",
		"concluido",
		"cancelado"
	]),
	notes: stringType().trim().max(1e3).optional().or(literalType(""))
});
function AgendaPage() {
	const qc = useQueryClient();
	const { isAdmin } = useAuth();
	const [pinDeleteId, setPinDeleteId] = (0, import_react.useState)(null);
	const [conflictConfirm, setConflictConfirm] = (0, import_react.useState)(null);
	const [actingId, setActingId] = (0, import_react.useState)(null);
	const [newClientMode, setNewClientMode] = (0, import_react.useState)(false);
	const [blockOpen, setBlockOpen] = (0, import_react.useState)(false);
	const [blockFullDay, setBlockFullDay] = (0, import_react.useState)(true);
	const [newClientName, setNewClientName] = (0, import_react.useState)("");
	const [newClientPhone, setNewClientPhone] = (0, import_react.useState)("");
	const [newVehiclePlate, setNewVehiclePlate] = (0, import_react.useState)("");
	const [newVehicleModel, setNewVehicleModel] = (0, import_react.useState)("");
	const handleConfirmBooking = async (e, a) => {
		e.stopPropagation();
		setActingId(a.id);
		try {
			await confirmOnlineBooking(a);
			toast.success("Agendamento confirmado e O.S criada!");
			qc.invalidateQueries({ queryKey: ["appointments"] });
			qc.invalidateQueries({ queryKey: ["orders"] });
			qc.invalidateQueries({ queryKey: ["notifications"] });
		} catch (err) {
			toast.error(err.message ?? "Erro ao confirmar");
		} finally {
			setActingId(null);
		}
	};
	const handleCancelBooking = async (e, a) => {
		e.stopPropagation();
		setActingId(a.id);
		try {
			await cancelOnlineBooking(a.id);
			toast.success("Agendamento cancelado");
			qc.invalidateQueries({ queryKey: ["appointments"] });
			qc.invalidateQueries({ queryKey: ["notifications"] });
		} catch (err) {
			toast.error(err.message ?? "Erro ao cancelar");
		} finally {
			setActingId(null);
		}
	};
	const [weekStart, setWeekStart] = (0, import_react.useState)(startOfWeek(/* @__PURE__ */ new Date(), { weekStartsOn: 1 }));
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [defaultDate, setDefaultDate] = (0, import_react.useState)(null);
	const [clientId, setClientId] = (0, import_react.useState)("");
	const [vehicleId, setVehicleId] = (0, import_react.useState)("");
	const [selectedServiceIds, setSelectedServiceIds] = (0, import_react.useState)([]);
	const [title, setTitle] = (0, import_react.useState)("");
	const [titleTouched, setTitleTouched] = (0, import_react.useState)(false);
	const [durationHours, setDurationHours] = (0, import_react.useState)("2");
	const [durationTouched, setDurationTouched] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("pendente");
	const toggleService = (id) => setSelectedServiceIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
	const days = (0, import_react.useMemo)(() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)), [weekStart]);
	(0, import_react.useEffect)(() => {
		if (new URLSearchParams(window.location.search).get("new") === "1") {
			setEditing(null);
			setClientId("");
			setVehicleId("");
			setSelectedServiceIds([]);
			setStatus("pendente");
			setTitle("");
			setTitleTouched(false);
			setDurationHours("2");
			setDurationTouched(false);
			setDefaultDate(/* @__PURE__ */ new Date());
			setOpen(true);
			const url = new URL(window.location.href);
			url.searchParams.delete("new");
			window.history.replaceState({}, "", url.toString());
		}
	}, []);
	const { data: appointments } = useQuery({
		queryKey: ["appointments", weekStart.toISOString()],
		queryFn: async () => {
			const { data } = await supabase.from("appointments").select("*, clients(name), vehicles(plate, model), service_catalog(name, duration_minutes)").gte("starts_at", weekStart.toISOString()).lte("starts_at", weekEnd.toISOString()).order("starts_at");
			return data ?? [];
		}
	});
	const { data: blocks } = useQuery({
		queryKey: ["schedule-blocks", weekStart.toISOString()],
		queryFn: async () => {
			const { data } = await supabase.from("schedule_blocks").select("*").gte("starts_at", weekStart.toISOString()).lte("starts_at", weekEnd.toISOString()).order("starts_at");
			return data ?? [];
		}
	});
	const createBlock = useMutation({
		mutationFn: async (input) => {
			const { error } = await supabase.from("schedule_blocks").insert(input);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["schedule-blocks"] });
			toast.success("Horário bloqueado");
			setBlockOpen(false);
		},
		onError: (e) => toast.error(e.message ?? "Erro ao bloquear")
	});
	const deleteBlock = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("schedule_blocks").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["schedule-blocks"] });
			toast.success("Bloqueio removido");
		},
		onError: (e) => toast.error(e.message ?? "Erro ao remover")
	});
	const { data: clients } = useQuery({
		queryKey: ["clients-list"],
		queryFn: async () => (await supabase.from("clients").select("id, name").order("name")).data ?? []
	});
	const { data: vehicles } = useQuery({
		queryKey: ["vehicles-list", clientId],
		queryFn: async () => {
			if (!clientId) return [];
			return (await supabase.from("vehicles").select("id, plate, model").eq("client_id", clientId)).data ?? [];
		},
		enabled: !!clientId
	});
	const { data: services } = useQuery({
		queryKey: ["services-list"],
		queryFn: async () => (await supabase.from("service_catalog").select("id, name, price, duration_minutes").eq("is_active", true)).data ?? []
	});
	(0, import_react.useEffect)(() => {
		const sel = services?.filter((s) => selectedServiceIds.includes(s.id)) ?? [];
		if (!titleTouched) setTitle(sel.map((s) => s.name).join(" + "));
		if (!durationTouched) {
			const totalMin = sel.reduce((sum, s) => sum + s.duration_minutes, 0);
			setDurationHours(totalMin > 0 ? String(totalMin / 60) : "2");
		}
	}, [selectedServiceIds, services]);
	const resetForm = () => {
		setEditing(null);
		setClientId("");
		setVehicleId("");
		setSelectedServiceIds([]);
		setStatus("pendente");
		setDefaultDate(null);
		setTitle("");
		setTitleTouched(false);
		setDurationHours("2");
		setDurationTouched(false);
		setNewClientMode(false);
		setNewClientName("");
		setNewClientPhone("");
		setNewVehiclePlate("");
		setNewVehicleModel("");
	};
	const upsert = useMutation({
		mutationFn: async (input) => {
			const parsed = schema.parse(input);
			const starts = new Date(parsed.starts_at);
			const ends = new Date(starts.getTime() + parsed.duration_minutes * 6e4);
			const serviceIds = input.service_ids ?? [];
			const payload = {
				client_id: parsed.client_id,
				vehicle_id: parsed.vehicle_id || null,
				service_id: serviceIds[0] || null,
				title: parsed.title,
				starts_at: starts.toISOString(),
				ends_at: ends.toISOString(),
				status: parsed.status,
				notes: parsed.notes || null
			};
			let appointmentId = editing?.id;
			if (editing) {
				const { error } = await supabase.from("appointments").update(payload).eq("id", editing.id);
				if (error) throw error;
				await supabase.from("appointment_services").delete().eq("appointment_id", editing.id);
			} else {
				const { data: created, error } = await supabase.from("appointments").insert(payload).select("id").single();
				if (error) throw error;
				appointmentId = created.id;
			}
			if (appointmentId && serviceIds.length > 0) {
				const items = serviceIds.map((id) => {
					const s = services?.find((x) => x.id === id);
					return {
						appointment_id: appointmentId,
						service_id: id,
						service_name: s?.name ?? "",
						price: s?.price ?? 0,
						duration_minutes: s?.duration_minutes ?? 0
					};
				});
				const { error: itemsErr } = await supabase.from("appointment_services").insert(items);
				if (itemsErr) throw itemsErr;
			}
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["appointments"] });
			qc.invalidateQueries({ queryKey: ["clients-list"] });
			qc.invalidateQueries({ queryKey: ["vehicles-list"] });
			toast.success(editing ? "Agendamento atualizado" : "Agendamento criado");
			setOpen(false);
			resetForm();
		},
		onError: (e) => toast.error(e.message ?? "Erro ao salvar")
	});
	const del = useMutation({
		mutationFn: async ({ id, pin }) => {
			await adminDeleteAppointment(id, pin ?? null);
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["appointments"] });
			toast.success("Agendamento excluído");
			setOpen(false);
			resetForm();
			setPinDeleteId(null);
		},
		onError: (e) => toast.error(e.message ?? "Erro ao excluir — verifique o PIN")
	});
	const [draggingId, setDraggingId] = (0, import_react.useState)(null);
	const [dragOverDay, setDragOverDay] = (0, import_react.useState)(null);
	const reschedule = useMutation({
		mutationFn: async ({ appt, newDay }) => {
			const oldStart = parseISO(appt.starts_at);
			const durationMs = parseISO(appt.ends_at).getTime() - oldStart.getTime();
			const newStart = new Date(newDay);
			newStart.setHours(oldStart.getHours(), oldStart.getMinutes(), 0, 0);
			const newEnd = new Date(newStart.getTime() + durationMs);
			const { conflict, reason } = await checkScheduleConflict({
				startsAt: newStart,
				endsAt: newEnd,
				excludeAppointmentId: appt.id
			});
			if (conflict) throw new Error(reason ?? "Esse horário já está ocupado nesse dia.");
			const { error } = await supabase.from("appointments").update({
				starts_at: newStart.toISOString(),
				ends_at: newEnd.toISOString()
			}).eq("id", appt.id);
			if (error) throw error;
			return newStart;
		},
		onSuccess: (newStart) => {
			qc.invalidateQueries({ queryKey: ["appointments"] });
			toast.success(`Reagendado para ${format(newStart, "d 'de' MMM", { locale: ptBR })}`);
		},
		onError: (e) => toast.error(e.message ?? "Erro ao reagendar")
	});
	const submit = async (e) => {
		e.preventDefault();
		const fd = Object.fromEntries(new FormData(e.currentTarget));
		let finalClientId = clientId;
		let finalVehicleId = vehicleId || null;
		if (newClientMode) {
			if (!newClientName.trim() || !newClientPhone.trim()) {
				toast.error("Preencha nome e WhatsApp do cliente novo");
				return;
			}
			const { data: newClient, error: clientErr } = await supabase.from("clients").insert({
				name: newClientName.trim(),
				whatsapp: newClientPhone.trim()
			}).select("id").single();
			if (clientErr) {
				toast.error(clientErr.message);
				return;
			}
			finalClientId = newClient.id;
			if (newVehiclePlate.trim() || newVehicleModel.trim()) {
				const { data: newVehicle, error: vehicleErr } = await supabase.from("vehicles").insert({
					client_id: newClient.id,
					plate: newVehiclePlate.trim() || null,
					model: newVehicleModel.trim() || null
				}).select("id").single();
				if (vehicleErr) {
					toast.error(vehicleErr.message);
					return;
				}
				finalVehicleId = newVehicle.id;
			}
		}
		const input = {
			client_id: finalClientId,
			vehicle_id: finalVehicleId,
			service_ids: selectedServiceIds,
			title,
			starts_at: fd.starts_at,
			duration_minutes: Math.round(Number(durationHours || 0) * 60),
			status,
			notes: fd.notes
		};
		try {
			const parsed = schema.parse(input);
			const starts = new Date(parsed.starts_at);
			const { conflict, reason } = await checkScheduleConflict({
				startsAt: starts,
				endsAt: new Date(starts.getTime() + parsed.duration_minutes * 6e4),
				excludeAppointmentId: editing?.id
			});
			if (conflict) {
				setConflictConfirm({
					input,
					reason: reason ?? "Já existe um compromisso nesse horário."
				});
				return;
			}
			upsert.mutate(input);
		} catch (err) {
			toast.error(err.message ?? "Confira os dados do formulário");
		}
	};
	const openForDay = (d) => {
		resetForm();
		setDefaultDate(d);
		setOpen(true);
	};
	const openForEdit = async (a) => {
		setEditing(a);
		setClientId(a.client_id ?? "");
		setVehicleId(a.vehicle_id ?? "");
		setStatus(a.status ?? "pendente");
		setDefaultDate(null);
		const { data: items } = await supabase.from("appointment_services").select("service_id").eq("appointment_id", a.id);
		const ids = items?.length ? items.map((i) => i.service_id).filter(Boolean) : a.service_id ? [a.service_id] : [];
		setSelectedServiceIds(ids);
		setTitle(a.title ?? "");
		setTitleTouched(true);
		const mins = Math.round((new Date(a.ends_at).getTime() - new Date(a.starts_at).getTime()) / 6e4);
		setDurationHours(mins > 0 ? String(mins / 60) : "2");
		setDurationTouched(true);
		setOpen(true);
	};
	const editStartsAt = editing ? format(parseISO(editing.starts_at), "yyyy-MM-dd'T'HH:mm") : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-4 mb-6 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl sm:text-3xl font-display font-bold",
						children: "Agenda"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground mt-1 capitalize text-sm sm:text-base",
						children: [
							format(weekStart, "d 'de' MMM", { locale: ptBR }),
							" – ",
							format(weekEnd, "d 'de' MMM, yyyy", { locale: ptBR })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									onClick: () => setWeekStart(subWeeks(weekStart, 1)),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => setWeekStart(startOfWeek(/* @__PURE__ */ new Date(), { weekStartsOn: 1 })),
									children: "Hoje"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									onClick: () => setWeekStart(addWeeks(weekStart, 1)),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
								})
							]
						}),
						isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
							open: blockOpen,
							onOpenChange: setBlockOpen,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									className: "flex-1 sm:flex-none",
									children: "🚫 Bloquear horário"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
								className: "max-w-[calc(100vw-2rem)] sm:max-w-sm max-h-[90vh] overflow-y-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Bloquear horário (feriado, folga...)" }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => {
											e.preventDefault();
											const fd = Object.fromEntries(new FormData(e.currentTarget));
											const day = fd.date;
											const starts_at = blockFullDay ? `${day}T00:00:00` : `${day}T${fd.start_time}:00`;
											const ends_at = blockFullDay ? `${day}T23:59:59` : `${day}T${fd.end_time}:00`;
											createBlock.mutate({
												starts_at,
												ends_at,
												reason: fd.reason || "Bloqueado"
											});
										},
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "block-date",
													children: "Data *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "block-date",
													name: "date",
													type: "date",
													required: true
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex items-center gap-2 text-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: blockFullDay,
													onChange: (e) => setBlockFullDay(e.target.checked)
												}), "Dia inteiro"]
											}),
											!blockFullDay && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "block-start",
														children: "Das"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "block-start",
														name: "start_time",
														type: "time",
														required: !blockFullDay
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "block-end",
														children: "Até"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "block-end",
														name: "end_time",
														type: "time",
														required: !blockFullDay
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "block-reason",
													children: "Motivo"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "block-reason",
													name: "reason",
													placeholder: "Ex: Feriado, folga da equipe..."
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												disabled: createBlock.isPending,
												children: "Bloquear"
											}) })
										]
									}),
									!!blocks?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5 pt-3 border-t border-border",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-muted-foreground",
											children: "Bloqueios dessa semana"
										}), blocks.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-xs bg-secondary/40 rounded-md px-2.5 py-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "truncate",
												children: [
													format(parseISO(b.starts_at), "dd/MM"),
													" — ",
													b.reason
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => deleteBlock.mutate(b.id),
												className: "text-destructive shrink-0",
												children: "Remover"
											})]
										}, b.id))]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
							open,
							onOpenChange: (o) => {
								setOpen(o);
								if (!o) resetForm();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: resetForm,
									className: "flex-1 sm:flex-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 mr-2" }), "Novo Agendamento"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
								className: "max-w-[calc(100vw-2rem)] sm:max-w-lg max-h-[90vh] overflow-y-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing ? "Editar agendamento" : "Novo agendamento" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: submit,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: ["Cliente ", !newClientMode && "*"] }), !editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setNewClientMode((v) => !v);
														setClientId("");
														setVehicleId("");
													},
													className: "text-xs font-semibold text-primary hover:underline",
													children: newClientMode ? "Selecionar cliente existente" : "+ Cliente novo"
												})]
											}), newClientMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														placeholder: "Nome do cliente *",
														value: newClientName,
														onChange: (e) => setNewClientName(e.target.value),
														required: newClientMode
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														placeholder: "WhatsApp *",
														value: newClientPhone,
														onChange: (e) => setNewClientPhone(e.target.value),
														required: newClientMode
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														placeholder: "Placa (opcional)",
														className: "uppercase",
														value: newVehiclePlate,
														onChange: (e) => setNewVehiclePlate(e.target.value.toUpperCase())
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														placeholder: "Modelo (opcional)",
														value: newVehicleModel,
														onChange: (e) => setNewVehicleModel(e.target.value)
													})
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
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
										!newClientMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Veículo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: vehicleId,
												onValueChange: setVehicleId,
												disabled: !clientId,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: clientId ? "Selecione" : "Selecione um cliente primeiro" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: vehicles?.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: v.id,
													children: [v.model, v.plate].filter(Boolean).join(" · ")
												}, v.id)) })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Serviços (selecione um ou mais)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceMultiSelect, {
												services,
												selectedIds: selectedServiceIds,
												onToggle: toggleService
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "a-title",
												children: "Título *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "a-title",
												value: title,
												required: true,
												onChange: (e) => {
													setTitle(e.target.value);
													setTitleTouched(true);
												}
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "a-start",
													children: "Início *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "a-start",
													name: "starts_at",
													type: "datetime-local",
													defaultValue: editing ? editStartsAt : defaultDate ? format(defaultDate, "yyyy-MM-dd'T'08:00") : "",
													required: true
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "a-dur",
													children: "Duração (horas) *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "a-dur",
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
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												value: status,
												onValueChange: setStatus,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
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
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "a-notes",
												children: "Observações"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												id: "a-notes",
												name: "notes",
												defaultValue: editing?.notes ?? "",
												rows: 2
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
											className: "flex-col-reverse sm:flex-row sm:justify-between gap-2",
											children: [editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												variant: "destructive",
												className: "w-full sm:w-auto",
												onClick: () => isAdmin ? confirm("Excluir agendamento?") && del.mutate({ id: editing.id }) : setPinDeleteId(editing.id),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 mr-2" }), "Excluir"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden sm:block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												disabled: upsert.isPending,
												className: "w-full sm:w-auto",
												children: editing ? "Salvar" : "Agendar"
											})]
										})
									]
								})]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground mb-2 hidden md:block",
				children: "💡 Arraste um agendamento para outro dia da semana para reagendar rapidamente."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card border border-border rounded-2xl overflow-x-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-7 border-b border-border bg-secondary/30 min-w-[700px]",
					children: days.map((d) => {
						const isToday = isSameDay(d, /* @__PURE__ */ new Date());
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-3 text-center border-r border-border last:border-r-0 ${isToday ? "bg-primary/5" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] uppercase tracking-wider text-muted-foreground font-semibold",
								children: format(d, "EEE", { locale: ptBR })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-2xl font-display font-bold mt-1 ${isToday ? "text-primary" : ""}`,
								children: format(d, "d")
							})]
						}, d.toISOString());
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-7 min-h-[500px] min-w-[700px]",
					children: days.map((d) => {
						const dayApts = appointments?.filter((a) => isSameDay(parseISO(a.starts_at), d)) ?? [];
						const dayKey = d.toISOString();
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: (e) => {
								if (e.target === e.currentTarget) openForDay(d);
							},
							onDragOver: (e) => {
								e.preventDefault();
								setDragOverDay(dayKey);
							},
							onDragLeave: () => setDragOverDay((cur) => cur === dayKey ? null : cur),
							onDrop: (e) => {
								e.preventDefault();
								setDragOverDay(null);
								const apptId = e.dataTransfer.getData("text/appointment-id");
								const appt = appointments?.find((a) => a.id === apptId);
								if (appt && !isSameDay(parseISO(appt.starts_at), d)) reschedule.mutate({
									appt,
									newDay: d
								});
								setDraggingId(null);
							},
							className: `border-r border-border last:border-r-0 p-2 space-y-1.5 text-left transition-colors min-h-[500px] cursor-pointer ${dragOverDay === dayKey ? "bg-primary/10" : "hover:bg-white/[0.02]"}`,
							children: [dayApts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[10px] text-muted-foreground/40 text-center mt-4 pointer-events-none",
								children: "+ agendar"
							}), dayApts.map((a) => {
								const isPendingOnline = a.status === "pendente" && String(a.notes ?? "").startsWith("[Agendamento online]");
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "button",
									tabIndex: 0,
									draggable: true,
									onDragStart: (e) => {
										e.dataTransfer.setData("text/appointment-id", a.id);
										e.dataTransfer.effectAllowed = "move";
										setDraggingId(a.id);
									},
									onDragEnd: () => {
										setDraggingId(null);
										setDragOverDay(null);
									},
									onClick: (e) => {
										e.stopPropagation();
										openForEdit(a);
									},
									onKeyDown: (e) => {
										if (e.key === "Enter") openForEdit(a);
									},
									className: `w-full p-2 rounded-md border-l-2 text-xs text-left transition-colors cursor-grab active:cursor-grabbing ${isPendingOnline ? "bg-destructive/10 border-destructive" : "bg-primary/10 border-primary hover:bg-primary/20"} ${draggingId === a.id ? "opacity-40" : ""}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-[10px] text-primary",
											children: format(parseISO(a.starts_at), "HH:mm")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold mt-0.5 truncate",
											children: a.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground truncate text-[11px]",
											children: a.clients?.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: a.status })
										}),
										isPendingOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 mt-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actingId === a.id,
												onClick: (e) => handleConfirmBooking(e, a),
												className: "flex-1 flex items-center justify-center gap-1 rounded bg-primary text-primary-foreground py-1 text-[10px] font-semibold",
												children: [actingId === a.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }), "Confirmar"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: actingId === a.id,
												onClick: (e) => handleCancelBooking(e, a),
												className: "flex items-center justify-center rounded border border-border py-1 px-1.5 text-[10px]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3" })
											})]
										})
									]
								}, a.id);
							})]
						}, dayKey);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPinDialog, {
				open: !!pinDeleteId,
				onOpenChange: (o) => !o && setPinDeleteId(null),
				loading: del.isPending,
				entityLabel: "este agendamento",
				onConfirm: (pin) => del.mutate({
					id: pinDeleteId,
					pin
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: !!conflictConfirm,
				onOpenChange: (o) => !o && setConflictConfirm(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Horário ocupado" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [conflictConfirm?.reason, " Isso costuma acontecer quando mais de um carro é atendido ao mesmo tempo. Quer criar este agendamento mesmo assim?"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
					onClick: () => setConflictConfirm(null),
					children: "Cancelar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: () => {
						if (conflictConfirm) upsert.mutate(conflictConfirm.input);
						setConflictConfirm(null);
					},
					children: "Criar mesmo assim"
				})] })] })
			})
		]
	});
}
//#endregion
export { AgendaPage as component };
