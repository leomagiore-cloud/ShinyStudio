import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as LoaderCircle } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogFooter, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { l as stringType, o as objectType } from "../_libs/zod.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as useIsMobile } from "./use-mobile-DM96sOa1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-CE-nIwNc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var credSchema = objectType({
	email: stringType().email("E-mail inválido").max(255),
	password: stringType().min(6, "Mínimo de 6 caracteres").max(72)
});
function AuthPage() {
	const navigate = useNavigate();
	const isMobile = useIsMobile();
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [forgotOpen, setForgotOpen] = (0, import_react.useState)(false);
	const [forgotLoading, setForgotLoading] = (0, import_react.useState)(false);
	const [showIntro, setShowIntro] = (0, import_react.useState)(false);
	const [introReady, setIntroReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (isMobile) {
			const seen = sessionStorage.getItem("shiny-auth-intro-seen");
			setShowIntro(!seen);
		}
		setIntroReady(true);
	}, [isMobile]);
	const finishIntro = () => {
		sessionStorage.setItem("shiny-auth-intro-seen", "1");
		setShowIntro(false);
	};
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data }) => {
			if (data.session) navigate({
				to: "/dashboard",
				replace: true
			});
		});
	}, [navigate]);
	const handleSignIn = async (e) => {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const parsed = credSchema.safeParse({
			email: fd.get("email"),
			password: fd.get("password")
		});
		if (!parsed.success) {
			toast.error(parsed.error.issues[0].message);
			return;
		}
		setLoading(true);
		const { error } = await supabase.auth.signInWithPassword(parsed.data);
		setLoading(false);
		if (error) {
			toast.error(error.message === "Invalid login credentials" ? "E-mail ou senha incorretos" : error.message);
			return;
		}
		toast.success("Bem-vindo de volta!");
		navigate({
			to: "/dashboard",
			replace: true
		});
	};
	const handleForgotPassword = async (e) => {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const email = String(fd.get("email") ?? "").trim();
		const parsed = stringType().email("E-mail inválido").safeParse(email);
		if (!parsed.success) {
			toast.error(parsed.error.issues[0].message);
			return;
		}
		setForgotLoading(true);
		const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/redefinir-senha` });
		setForgotLoading(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Se esse e-mail estiver cadastrado, enviamos um link para redefinir a senha.");
		setForgotOpen(false);
	};
	if (!introReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen bg-black" });
	if (showIntro && isMobile) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-black flex items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			autoPlay: true,
			muted: true,
			playsInline: true,
			loop: false,
			className: "absolute inset-0 w-full h-full object-cover",
			src: "/shiny-studio-vertical.mp4",
			onEnded: finishIntro
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: finishIntro,
			className: "absolute bottom-8 right-6 z-10 text-white/80 text-sm font-medium px-4 py-2 rounded-full bg-black/40 backdrop-blur hover:bg-black/60 transition",
			children: "Pular →"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen relative overflow-hidden flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				autoPlay: true,
				muted: true,
				loop: true,
				playsInline: true,
				className: "absolute inset-0 w-full h-full object-cover",
				src: isMobile ? "/shiny-studio-vertical.mp4" : "/shiny-studio.mp4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `relative z-10 w-full p-6 flex items-center ${isMobile ? "justify-center" : "justify-end pr-12 lg:pr-20"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 mb-8 justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "size-10 bg-primary rounded-lg flex items-center justify-center font-display font-bold text-white tracking-tighter italic text-xl shadow-lg shadow-primary/30",
								children: "S"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display font-bold text-2xl tracking-tight text-white",
								children: "Shiny Studio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-white/70",
								children: "Gestão para estúdios de detailing"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-card/95 backdrop-blur-md border border-border rounded-2xl p-6 shadow-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSignIn,
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "si-email",
											children: "E-mail"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "si-email",
											name: "email",
											type: "email",
											placeholder: "voce@estudio.com",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "si-password",
											children: "Senha"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "si-password",
											name: "password",
											type: "password",
											placeholder: "••••••••",
											required: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										className: "w-full",
										disabled: loading,
										children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : "Entrar"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setForgotOpen(true),
								className: "w-full text-center text-xs text-muted-foreground hover:text-primary transition-colors mt-4",
								children: "Esqueci minha senha"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-xs text-white/50 mt-6",
							children: [
								"Desenvolvido por",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://www.instagram.com/magiore.br",
									target: "_blank",
									rel: "noreferrer",
									className: "hover:text-white transition-colors underline underline-offset-2",
									children: "@magiore.br"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: forgotOpen,
				onOpenChange: setForgotOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Recuperar senha" }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground -mt-2",
							children: "Informe o e-mail da sua conta — enviaremos um link para você criar uma nova senha."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleForgotPassword,
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "fp-email",
									children: "E-mail"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "fp-email",
									name: "email",
									type: "email",
									placeholder: "voce@estudio.com",
									required: true,
									autoFocus: true
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								className: "w-full",
								disabled: forgotLoading,
								children: forgotLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : "Enviar link de recuperação"
							}) })]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { AuthPage as component };
