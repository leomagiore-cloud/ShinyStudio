import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { g as Link, v as useParams } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as CircleCheck, C as LoaderCircle, I as Clock, U as ChevronRight, X as Calendar, tt as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as formatBRL } from "./format-DcWmc8NM.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as getStudioInfo, i as getPublicServices, n as createPublicBooking, r as getBookedSlots } from "./booking.functions-DVU6Z6vx.mjs";
import { n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as format, d as startOfDay, l as isSameDay, p as addDays, r as parseISO, t as ptBR } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/agendar._slug-CxwLzfsf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OPEN_HOUR = 9;
var CLOSE_HOUR = 18;
var SLOT_MINUTES = 30;
var STEP_TITLES = [
	"Escolha o serviço",
	"Escolha o dia",
	"Escolha o horário",
	"Seus dados"
];
var BODY_TYPES = [
	{
		key: "hatch",
		label: "Hatch"
	},
	{
		key: "sedan",
		label: "Sedan"
	},
	{
		key: "suv",
		label: "SUV"
	},
	{
		key: "pickup",
		label: "Pick-up"
	},
	{
		key: "caminhonete",
		label: "Caminhonete"
	}
];
function BookingPage() {
	const { slug } = useParams({ from: "/agendar/$slug" });
	const [step, setStep] = (0, import_react.useState)(0);
	const [selectedServiceIds, setSelectedServiceIds] = (0, import_react.useState)([]);
	const [selectedDay, setSelectedDay] = (0, import_react.useState)(null);
	const [selectedTime, setSelectedTime] = (0, import_react.useState)("");
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		phone: "",
		car_model: "",
		plate: "",
		notes: "",
		body_type: ""
	});
	const [success, setSuccess] = (0, import_react.useState)(null);
	const { data: studio, error: studioError } = useQuery({
		queryKey: ["studio-info", slug],
		queryFn: () => getStudioInfo({ data: { slug } }),
		retry: false
	});
	const { data: services } = useQuery({
		queryKey: ["public-services", slug],
		queryFn: () => getPublicServices({ data: { slug } }),
		enabled: !!studio
	});
	const days = (0, import_react.useMemo)(() => {
		const today = startOfDay(/* @__PURE__ */ new Date());
		return Array.from({ length: 14 }, (_, i) => addDays(today, i));
	}, []);
	const rangeFrom = days[0].toISOString();
	const rangeTo = addDays(days[days.length - 1], 1).toISOString();
	const { data: booked } = useQuery({
		queryKey: [
			"booked-slots",
			rangeFrom,
			rangeTo
		],
		queryFn: () => getBookedSlots({ data: {
			slug,
			from: rangeFrom,
			to: rangeTo
		} }),
		enabled: !!studio
	});
	const toggleService = (id) => setSelectedServiceIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	const selectedServices = (0, import_react.useMemo)(() => services?.filter((s) => selectedServiceIds.includes(s.id)) ?? [], [services, selectedServiceIds]);
	const hasService = selectedServices.length > 0;
	const durationMin = selectedServices.reduce((sum, s) => sum + s.duration_minutes, 0) || 60;
	const priceForService = (s, bodyType) => {
		const base = Number(s.price) || 0;
		if (!bodyType) return base;
		return base + (Number(s.price_adjustments?.[bodyType] ?? 0) || 0);
	};
	const totalPrice = selectedServices.reduce((sum, s) => sum + priceForService(s, form.body_type), 0);
	const totalExtra = form.body_type ? selectedServices.reduce((sum, s) => sum + (Number(s.price_adjustments?.[form.body_type] ?? 0) || 0), 0) : 0;
	const hasAnyAdjustment = (0, import_react.useMemo)(() => {
		return selectedServices.some((s) => {
			const adj = s.price_adjustments;
			if (!adj) return false;
			return Object.values(adj).some((val) => Number(val) > 0);
		});
	}, [selectedServices]);
	const slotsForDay = (0, import_react.useMemo)(() => {
		if (!selectedDay || !hasService) return [];
		const now = /* @__PURE__ */ new Date();
		const slots = [];
		for (let h = OPEN_HOUR; h < CLOSE_HOUR; h++) for (let m = 0; m < 60; m += SLOT_MINUTES) {
			const start = new Date(selectedDay);
			start.setHours(h, m, 0, 0);
			const end = new Date(start.getTime() + durationMin * 6e4);
			if (end.getHours() > CLOSE_HOUR || end.getHours() === CLOSE_HOUR && end.getMinutes() > 0) continue;
			if (start < now) continue;
			const overlaps = (booked ?? []).some((b) => {
				const bs = parseISO(b.starts_at).getTime();
				const be = parseISO(b.ends_at).getTime();
				return start.getTime() < be && end.getTime() > bs;
			});
			slots.push({
				time: format(start, "HH:mm"),
				available: !overlaps
			});
		}
		return slots;
	}, [
		selectedDay,
		hasService,
		booked,
		durationMin
	]);
	const dayHasAvailability = (d) => {
		if (!hasService) return true;
		const now = /* @__PURE__ */ new Date();
		if (d < startOfDay(now)) return false;
		for (let h = OPEN_HOUR; h < CLOSE_HOUR; h++) for (let m = 0; m < 60; m += SLOT_MINUTES) {
			const start = new Date(d);
			start.setHours(h, m, 0, 0);
			const end = new Date(start.getTime() + durationMin * 6e4);
			if (end.getHours() > CLOSE_HOUR || end.getHours() === CLOSE_HOUR && end.getMinutes() > 0) continue;
			if (start < now) continue;
			if (!(booked ?? []).some((b) => {
				const bs = parseISO(b.starts_at).getTime();
				const be = parseISO(b.ends_at).getTime();
				return start.getTime() < be && end.getTime() > bs;
			})) return true;
		}
		return false;
	};
	(0, import_react.useEffect)(() => {
		setSelectedTime("");
		setForm((prev) => ({
			...prev,
			body_type: ""
		}));
	}, [selectedDay, selectedServiceIds]);
	const submit = useMutation({
		mutationFn: async () => {
			if (!hasService || !selectedDay || !selectedTime) throw new Error("Selecione serviço, dia e horário");
			const [hh, mm] = selectedTime.split(":").map(Number);
			const start = new Date(selectedDay);
			start.setHours(hh, mm, 0, 0);
			await createPublicBooking({ data: {
				slug,
				name: form.name,
				phone: form.phone,
				car_model: form.car_model,
				plate: form.plate,
				body_type: form.body_type || null,
				service_ids: selectedServiceIds,
				starts_at: start.toISOString(),
				notes: form.notes
			} });
			return start.toISOString();
		},
		onSuccess: (starts_at) => setSuccess({ starts_at }),
		onError: (e) => toast.error(e.message ?? "Erro ao agendar")
	});
	const goBack = () => setStep((s) => Math.max(0, s - 1));
	const goNext = () => setStep((s) => Math.min(3, s + 1));
	const canContinue = step === 0 && selectedServiceIds.length > 0 || step === 1 && !!selectedDay || step === 2 && !!selectedTime;
	const formValid = form.name.trim().length >= 2 && form.phone.trim().length >= 8 && form.car_model.trim().length >= 1 && form.plate.trim().length >= 4 && (!hasAnyAdjustment || !!form.body_type);
	if (studioError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background text-foreground grid place-items-center p-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-xl font-bold mb-2",
			children: "Link inválido"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground text-sm",
			children: "Esse link de agendamento não existe mais. Confira com o estúdio."
		})] })
	});
	if (success) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background text-foreground grid place-items-center p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full bg-card border border-border rounded-2xl p-8 text-center space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto size-14 rounded-full bg-primary/10 border border-primary/30 grid place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-7 text-primary" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold",
					children: "Agendamento solicitado!"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground text-sm",
					children: [
						"Recebemos seu pedido para",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground font-semibold",
							children: format(parseISO(success.starts_at), "EEEE, d 'de' MMMM 'às' HH:mm", { locale: ptBR })
						}),
						". Em breve enviaremos a confirmação pelo WhatsApp."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => {
						setSuccess(null);
						setStep(0);
						setSelectedServiceIds([]);
						setSelectedDay(null);
						setSelectedTime("");
						setForm({
							name: "",
							phone: "",
							car_model: "",
							plate: "",
							notes: "",
							body_type: ""
						});
					},
					className: "w-full",
					children: "Fazer outro agendamento"
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-border sticky top-0 bg-background/95 backdrop-blur z-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-lg mx-auto px-4 py-4 flex items-center gap-3",
					children: [step > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goBack,
						"aria-label": "Voltar",
						className: "size-9 -ml-1 grid place-items-center rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "size-9 grid place-items-center rounded-lg bg-primary font-display font-bold text-white italic shadow-lg shadow-primary/30 shrink-0",
						children: "S"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display font-bold tracking-tight leading-tight truncate",
							children: STEP_TITLES[step]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] text-muted-foreground uppercase tracking-widest",
							children: [studio?.name ?? "ShinyGest", " · Agendamento online"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-lg mx-auto px-4 pb-3 flex gap-1.5",
					children: STEP_TITLES.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-border"}` }, i))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "max-w-lg mx-auto w-full px-4 py-6 flex-1",
				children: [
					step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2 mb-5",
						children: [
							selectedServices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs px-3 py-1.5 rounded-full bg-secondary/60 border border-border text-muted-foreground",
								children: selectedServices.map((s) => s.name).join(" + ")
							}),
							selectedDay && step > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs px-3 py-1.5 rounded-full bg-secondary/60 border border-border text-muted-foreground",
								children: format(selectedDay, "EEE, d/MM", { locale: ptBR })
							}),
							selectedTime && step > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs px-3 py-1.5 rounded-full bg-secondary/60 border border-border text-muted-foreground",
								children: selectedTime
							})
						]
					}),
					step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground -mt-1 mb-1",
								children: "Pode escolher mais de um serviço."
							}),
							services?.map((s) => {
								const active = selectedServiceIds.includes(s.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleService(s.id),
									className: `w-full text-left p-4 rounded-xl border transition-all active:scale-[0.99] ${active ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" : "border-border bg-card hover:border-primary/40"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold",
													children: s.name
												}),
												s.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-1 line-clamp-2",
													children: s.description
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 mt-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-primary font-semibold",
														children: formatBRL(Number(s.price))
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-muted-foreground inline-flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3" }),
															s.duration_minutes,
															"min"
														]
													})]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `size-5 rounded-full border-2 grid place-items-center shrink-0 mt-0.5 ${active ? "border-primary bg-primary" : "border-border"}`,
											children: active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-primary-foreground" })
										})]
									})
								}, s.id);
							}),
							!services?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground text-center py-8",
								children: "Carregando serviços..."
							})
						]
					}),
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 gap-2",
						children: days.map((d) => {
							const active = selectedDay && isSameDay(selectedDay, d);
							const avail = dayHasAvailability(d);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !avail,
								onClick: () => setSelectedDay(d),
								className: `p-3 rounded-lg border text-center transition-all active:scale-[0.97] ${active ? "border-primary bg-primary/10" : avail ? "border-border bg-card hover:border-primary/40" : "border-border/50 bg-secondary/30 opacity-40 cursor-not-allowed"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] uppercase tracking-wider text-muted-foreground",
										children: format(d, "EEE", { locale: ptBR })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `font-display text-lg font-bold mt-0.5 ${active ? "text-primary" : ""}`,
										children: format(d, "d")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground",
										children: format(d, "MMM", { locale: ptBR })
									})
								]
							}, d.toISOString());
						})
					}),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [slotsForDay.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: !s.available,
							onClick: () => setSelectedTime(s.time),
							className: `p-3 rounded-lg border text-sm font-mono transition-all active:scale-[0.97] ${selectedTime === s.time ? "border-primary bg-primary/10 text-primary" : s.available ? "border-border bg-card hover:border-primary/40" : "border-border/50 bg-secondary/30 opacity-40 cursor-not-allowed line-through"}`,
							children: s.time
						}, s.time)), slotsForDay.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "col-span-full text-sm text-muted-foreground text-center py-8",
							children: "Sem horários disponíveis nesse dia. Toque em voltar e escolha outra data."
						})]
					}),
					step === 3 && hasService && selectedDay && selectedTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-card border border-border rounded-xl p-4 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "size-10 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-5 text-primary" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-sm truncate",
									children: selectedServices.map((s) => s.name).join(" + ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										format(selectedDay, "EEEE, d 'de' MMMM", { locale: ptBR }),
										" às ",
										selectedTime
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "name",
										children: "Nome completo *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "name",
										required: true,
										value: form.name,
										onChange: (e) => setForm({
											...form,
											name: e.target.value
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "phone",
										children: "WhatsApp *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "phone",
										required: true,
										type: "tel",
										inputMode: "tel",
										placeholder: "(11) 99999-9999",
										value: form.phone,
										onChange: (e) => setForm({
											...form,
											phone: e.target.value
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "plate",
											children: "Placa *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "plate",
											required: true,
											placeholder: "ABC1D23",
											className: "uppercase",
											value: form.plate,
											onChange: (e) => setForm({
												...form,
												plate: e.target.value.toUpperCase()
											})
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "car_model",
											children: "Modelo *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "car_model",
											required: true,
											placeholder: "Civic Preto",
											value: form.car_model,
											onChange: (e) => setForm({
												...form,
												car_model: e.target.value
											})
										})]
									})]
								}),
								hasAnyAdjustment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Tipo do carro *" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted-foreground -mt-1",
											children: "Pick-up: Saveiro, Montana, Strada · Caminhonete: Hilux, S10, Ranger"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
											children: BODY_TYPES.map((t) => {
												const active = form.body_type === t.key;
												const extra = selectedServices.reduce((sum, s) => sum + (Number(s.price_adjustments?.[t.key] ?? 0) || 0), 0);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setForm({
														...form,
														body_type: t.key
													}),
													className: `p-3 rounded-lg border text-left transition-all active:scale-[0.98] ${active ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/40"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-sm font-semibold ${active ? "text-primary" : ""}`,
														children: t.label
													}), extra > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-muted-foreground mt-0.5",
														children: [
															"+ ",
															formatBRL(extra),
															" no serviço"
														]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-muted-foreground mt-0.5",
														children: "Sem acréscimo"
													})]
												}, t.key);
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-medium",
											children: ["Total estimado: ", formatBRL(totalPrice)]
										}),
										hasAnyAdjustment && form.body_type && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: totalExtra > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground mt-0.5",
											children: [
												"Inclui acréscimo de ",
												formatBRL(totalExtra),
												" pelo tipo",
												" ",
												BODY_TYPES.find((t) => t.key === form.body_type)?.label,
												"."
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground mt-0.5",
											children: "Sem acréscimo para este tipo de carro."
										}) }),
										!hasAnyAdjustment && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground mt-0.5",
											children: "Nenhum acréscimo por tipo de carro para os serviços selecionados."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "notes",
										children: "Observações"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "notes",
										rows: 2,
										value: form.notes,
										onChange: (e) => setForm({
											...form,
											notes: e.target.value
										})
									})]
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky bottom-0 bg-background/95 backdrop-blur border-t border-border px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-lg mx-auto flex items-center gap-3",
					children: [step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: goBack,
						className: "shrink-0",
						children: "Voltar"
					}), step < 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						className: "flex-1",
						disabled: !canContinue,
						onClick: goNext,
						children: ["Continuar", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 ml-1" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						className: "flex-1",
						disabled: !formValid || submit.isPending,
						onClick: () => submit.mutate(),
						children: [submit.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin mr-2" }), "Confirmar agendamento"]
					})]
				})
			})
		]
	});
}
//#endregion
export { BookingPage as component };
