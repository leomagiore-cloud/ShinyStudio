import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as CircleCheck, C as LoaderCircle, E as Instagram, I as Clock, U as ChevronRight, X as Calendar, tt as ArrowLeft, y as MessageCircle } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { i as formatDuration, t as formatBRL } from "./format-DcWmc8NM.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as getStudioInfo, i as getPublicServices, n as createPublicBooking, r as getBookedSlots } from "./booking.functions-DVU6Z6vx.mjs";
import { n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as format, d as startOfDay, l as isSameDay, p as addDays, r as parseISO, t as ptBR } from "../_libs/date-fns.mjs";
import { t as InstagramFooter } from "./InstagramFooter-Dq5Hh-Jb.mjs";
import { t as useIsMobile } from "./use-mobile-DM96sOa1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/agendar-y8EAODs5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OPEN_HOUR = 8;
var CLOSE_HOUR = 17;
var SLOT_MINUTES = 30;
var STEP_TITLES = [
	"Escolha o serviço",
	"Escolha o dia",
	"Escolha o horário",
	"Seus dados"
];
var SECTION_ORDER = [
	"Lavagem",
	"Higienização",
	"Polimento",
	"Proteção",
	"Extras",
	"Outros"
];
var STUDIO_SLUG = "recrossred";
function BookingPage() {
	const slug = STUDIO_SLUG;
	const isMobile = useIsMobile();
	const [showIntro, setShowIntro] = (0, import_react.useState)(false);
	const [introReady, setIntroReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const seen = sessionStorage.getItem("shiny-intro-seen");
		setShowIntro(!seen);
		setIntroReady(true);
	}, []);
	const finishIntro = () => {
		sessionStorage.setItem("shiny-intro-seen", "1");
		setShowIntro(false);
	};
	const [step, setStep] = (0, import_react.useState)(0);
	const [selectedServiceIds, setSelectedServiceIds] = (0, import_react.useState)([]);
	const [selectedDay, setSelectedDay] = (0, import_react.useState)(null);
	const [selectedTime, setSelectedTime] = (0, import_react.useState)("");
	const [detailService, setDetailService] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		phone: "",
		car_model: "",
		plate: "",
		notes: ""
	});
	const [success, setSuccess] = (0, import_react.useState)(null);
	const { data: studio, error: studioError, isLoading: studioLoading } = useQuery({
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
	const totalPrice = selectedServices.reduce((sum, s) => sum + Number(s.price), 0);
	const totalDuration = selectedServices.reduce((sum, s) => sum + s.duration_minutes, 0);
	const servicesBySection = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const s of services ?? []) {
			const cat = (s.category || "Outros").trim() || "Outros";
			if (!map.has(cat)) map.set(cat, []);
			map.get(cat).push(s);
		}
		const ordered = [];
		for (const title of SECTION_ORDER) {
			const items = map.get(title);
			if (items?.length) {
				ordered.push({
					title,
					items
				});
				map.delete(title);
			}
		}
		for (const [title, items] of map) ordered.push({
			title,
			items
		});
		return ordered;
	}, [services]);
	const slotsForDay = (0, import_react.useMemo)(() => {
		if (!selectedDay || !hasService || selectedDay.getDay() === 0) return [];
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
		if (d.getDay() === 0) return false;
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
	const formValid = form.name.trim().length >= 2 && form.phone.trim().length >= 8;
	if (!introReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen bg-black" });
	if (showIntro) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-black flex items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			autoPlay: true,
			muted: true,
			playsInline: true,
			loop: false,
			className: "absolute inset-0 w-full h-full object-cover",
			src: isMobile ? "/shiny-studio-vertical.mp4" : "/shiny-studio.mp4",
			onEnded: finishIntro
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: finishIntro,
			className: "absolute bottom-8 right-6 z-10 text-white/80 text-sm font-medium px-4 py-2 rounded-full bg-black/40 backdrop-blur hover:bg-black/60 transition",
			children: "Pular →"
		})]
	});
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
	if (studioLoading || !studio) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background text-foreground grid place-items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-8 animate-spin text-primary" })
	});
	if (success) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground grid place-items-center p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md w-full bg-card border border-border rounded-2xl p-8 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto size-14 rounded-full bg-primary/10 border border-primary/30 grid place-items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-7 text-primary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display text-2xl font-bold",
						children: [
							"Prontinho, ",
							form.name.trim().split(" ")[0] || "tudo certo",
							"!"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground text-sm",
						children: [
							"Reservamos",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground font-semibold",
								children: selectedServices.map((s) => s.name).join(" + ")
							}),
							" ",
							"para",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground font-semibold",
								children: format(parseISO(success.starts_at), "EEEE, d 'de' MMMM 'às' HH:mm", { locale: ptBR })
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Seu agendamento está com status pendente — assim que a equipe confirmar, você recebe um aviso pelo WhatsApp. Precisa reagendar ou tirar uma dúvida? É só chamar no WhatsApp aqui embaixo."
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
								notes: ""
							});
						},
						className: "w-full",
						children: "Fazer outro agendamento"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstagramFooter, { studioName: studio?.name ?? "Shiny Studio" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-center text-[10px] text-muted-foreground/50 py-4",
				children: [
					"Desenvolvido por",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://www.instagram.com/magiore.br",
						target: "_blank",
						rel: "noreferrer",
						className: "hover:text-muted-foreground transition-colors underline underline-offset-2",
						children: "@magiore.br"
					})
				]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-border sticky top-0 bg-background/95 backdrop-blur z-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-lg mx-auto px-4 py-4 flex items-center gap-3",
						children: [
							step > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: goBack,
								"aria-label": "Voltar",
								className: "size-9 -ml-1 grid place-items-center rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "size-9 grid place-items-center rounded-lg bg-primary font-display font-bold text-white italic shadow-lg shadow-primary/30 shrink-0",
								children: "S"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display font-bold tracking-tight leading-tight truncate",
									children: STEP_TITLES[step]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-muted-foreground uppercase tracking-widest",
									children: [studio?.name ?? "Shiny Studio", " · Agendamento online"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.instagram.com/esteticashiny/",
								target: "_blank",
								rel: "noreferrer",
								"aria-label": "Instagram",
								className: "size-9 grid place-items-center rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "size-[18px]" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-lg mx-auto px-4 pb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `https://wa.me/5515997650859?text=${encodeURIComponent("Olá! Quero agendar um serviço na Estética Shiny")}`,
							target: "_blank",
							rel: "noreferrer",
							className: "w-full flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-white font-semibold py-2.5 text-sm shadow-lg shadow-[#25D366]/20 hover:bg-[#20bd5a] transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-[18px]" }), "Atendimento via WhatsApp"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-lg mx-auto px-4 pb-3 flex gap-1.5",
						children: STEP_TITLES.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-border"}` }, i))
					})
				]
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
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground -mt-1",
								children: "Pode escolher mais de um serviço."
							}),
							servicesBySection.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-[11px] font-semibold uppercase tracking-widest text-muted-foreground",
										children: section.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: section.items.map((s) => {
										const active = selectedServiceIds.includes(s.id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											role: "button",
											tabIndex: 0,
											onClick: () => toggleService(s.id),
											onKeyDown: (e) => e.key === "Enter" && toggleService(s.id),
											className: `w-full text-left p-4 rounded-xl border transition-all active:scale-[0.99] cursor-pointer ${active ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" : "border-border bg-card hover:border-primary/40"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-semibold",
															children: s.name
														}),
														s.description && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs text-muted-foreground mt-1 line-clamp-2",
															children: s.description
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: (e) => {
																e.stopPropagation();
																setDetailService(s);
															},
															className: "text-[11px] text-primary font-semibold mt-1 hover:underline",
															children: "Ver mais"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-3 mt-2 text-xs",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-primary font-semibold",
																children: formatBRL(Number(s.price))
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-muted-foreground inline-flex items-center gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3" }), formatDuration(s.duration_minutes)]
															})]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `size-5 rounded-full border-2 grid place-items-center shrink-0 mt-0.5 ${active ? "border-primary bg-primary" : "border-border"}`,
													children: active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-primary-foreground" })
												})]
											})
										}, s.id);
									})
								})]
							}, section.title)),
							!services?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground text-center py-8",
								children: "Carregando serviços..."
							}),
							selectedServices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sticky bottom-24 z-10 rounded-xl border border-primary/30 bg-card/95 backdrop-blur p-3 shadow-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold",
										children: [
											selectedServices.length,
											" serviço",
											selectedServices.length > 1 ? "s" : ""
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [formatDuration(totalDuration), " no total"]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg font-bold text-primary",
										children: formatBRL(totalPrice)
									})]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
						open: !!detailService,
						onOpenChange: (o) => !o && setDetailService(null),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
							className: "max-w-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: detailService?.name }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground whitespace-pre-wrap",
									children: detailService?.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4 text-sm pt-2 border-t border-border mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary font-semibold",
										children: detailService && formatBRL(Number(detailService.price))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }), detailService && formatDuration(detailService.duration_minutes)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "w-full mt-2",
									onClick: () => {
										if (detailService) {
											toggleService(detailService.id);
											setDetailService(null);
										}
									},
									children: "Selecionar este serviço"
								})
							]
						})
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
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-sm truncate",
										children: selectedServices.map((s) => s.name).join(" + ")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											format(selectedDay, "EEEE, d 'de' MMMM", { locale: ptBR }),
											" às ",
											selectedTime
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-primary font-semibold mt-0.5",
										children: [
											formatBRL(totalPrice),
											" · ",
											formatDuration(totalDuration)
										]
									})
								]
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
											children: "Placa"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "plate",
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
											children: "Modelo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "car_model",
											placeholder: "Civic Preto",
											value: form.car_model,
											onChange: (e) => setForm({
												...form,
												car_model: e.target.value
											})
										})]
									})]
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstagramFooter, { studioName: studio?.name ?? "Shiny Studio" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-[10px] text-muted-foreground/50 py-4",
						children: [
							"Desenvolvido por",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.instagram.com/magiore.br",
								target: "_blank",
								rel: "noreferrer",
								className: "hover:text-muted-foreground transition-colors underline underline-offset-2",
								children: "@magiore.br"
							})
						]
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
