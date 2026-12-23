import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as AuthProvider } from "./auth-context-B4MmmFkd.mjs";
import { M as redirect, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$17 } from "./dashboard-CbfOYUvi.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$18 } from "./galeria._id-B3uWckcJ.mjs";
import { n as Route$19 } from "./servicos-CQTKCGai.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BD9C2v3F.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-D5v7a7Lt.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground font-display",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Página não encontrada"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "A página que você procura não existe ou foi movida."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Voltar ao início"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "Esta página não carregou"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Algo deu errado. Tente recarregar ou volte ao início."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Tentar novamente"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Início"
					})]
				})
			]
		})
	});
}
var Route$16 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Shiny Studio — Gestão para Estúdios de Estética Automotiva" },
			{
				name: "description",
				content: "Plataforma completa para estúdios de detailing: agenda visual, clientes, veículos, ordens de serviço com fotos antes/depois e financeiro."
			},
			{
				name: "author",
				content: "Shiny Studio"
			},
			{
				property: "og:title",
				content: "Shiny Studio — Gestão para Estúdios de Estética Automotiva"
			},
			{
				property: "og:description",
				content: "Plataforma completa para estúdios de detailing: agenda visual, clientes, veículos, ordens de serviço com fotos antes/depois e financeiro."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:title",
				content: "Shiny Studio — Gestão para Estúdios de Estética Automotiva"
			},
			{
				name: "twitter:description",
				content: "Plataforma completa para estúdios de detailing: agenda visual, clientes, veículos, ordens de serviço com fotos antes/depois e financeiro."
			},
			{
				property: "og:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/950c3e3d-6328-4d00-b561-b4e0808211f4/id-preview-69a0d5cc--486d62f8-a7de-4a81-9f59-fa6f1bde9cdb.lovable.app-1782999773792.png"
			},
			{
				name: "twitter:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/950c3e3d-6328-4d00-b561-b4e0808211f4/id-preview-69a0d5cc--486d62f8-a7de-4a81-9f59-fa6f1bde9cdb.lovable.app-1782999773792.png"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "icon",
				href: "/favicon.ico"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: ""
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "pt-BR",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$16.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event) => {
			if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
				router.invalidate();
				if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
			}
		});
		return () => sub.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			theme: "dark",
			closeButton: true
		})] })
	});
}
var $$splitComponentImporter$15 = () => import("./redefinir-senha-DdEAb58r.mjs");
var Route$15 = createFileRoute("/redefinir-senha")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./auth-CE-nIwNc.mjs");
var Route$14 = createFileRoute("/auth")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./agendar-y8EAODs5.mjs");
var Route$13 = createFileRoute("/agendar")({
	head: () => ({ meta: [{ title: "Agendar horário — Shiny Studio" }, {
		name: "description",
		content: "Escolha o serviço, dia e horário disponíveis para agendar seu detailing."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./route-DTlZU9_P.mjs");
var Route$12 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async ({ location }) => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) {
			if (location.pathname === "/agenda" || location.pathname.startsWith("/agenda/")) throw redirect({ to: "/agendar" });
			throw redirect({ to: "/auth" });
		}
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./routes-DTEZEvkE.mjs");
var Route$11 = createFileRoute("/")({
	ssr: false,
	beforeLoad: async () => {
		const { data } = await supabase.auth.getSession();
		if (data.session) throw redirect({ to: "/dashboard" });
		throw redirect({ to: "/auth" });
	},
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./agendar._slug-CxwLzfsf.mjs");
var Route$10 = createFileRoute("/agendar/$slug")({
	head: () => ({ meta: [{ title: "Agendar horário — ShinyGest" }, {
		name: "description",
		content: "Escolha o serviço, dia e horário disponíveis para agendar seu detailing."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./veiculos-BekpPo_1.mjs");
var Route$9 = createFileRoute("/_authenticated/veiculos")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
/**
* Retorna true se o usuário atual pode ver páginas administrativas
* (financeiro, relatórios, funcionários). Contas sem registro em
* user_roles (usuários antigos, anteriores a esse recurso) são
* tratadas como admin — só quem tem role explícito "colaborador"
* é bloqueado.
*/
async function requireAdmin() {
	const { data: userData } = await supabase.auth.getUser();
	const userId = userData.user?.id;
	if (!userId) return false;
	const { data } = await supabase.from("user_roles").select("role").eq("user_id", userId).maybeSingle();
	return data?.role !== "colaborador";
}
var $$splitComponentImporter$8 = () => import("./relatorios-CnnuUAvm.mjs");
var Route$8 = createFileRoute("/_authenticated/relatorios")({
	ssr: false,
	beforeLoad: async () => {
		if (!await requireAdmin()) throw redirect({ to: "/dashboard" });
	},
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./ordens-CODB1oJe.mjs");
var Route$7 = createFileRoute("/_authenticated/ordens")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./notificacoes-DOtlxCbv.mjs");
var Route$6 = createFileRoute("/_authenticated/notificacoes")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./galeria-DnHz4ePm.mjs");
var Route$5 = createFileRoute("/_authenticated/galeria")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./funcionarios-DIGx7E_n.mjs");
var Route$4 = createFileRoute("/_authenticated/funcionarios")({
	ssr: false,
	beforeLoad: async () => {
		if (!await requireAdmin()) throw redirect({ to: "/dashboard" });
	},
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./financeiro-FTY0CPVK.mjs");
var Route$3 = createFileRoute("/_authenticated/financeiro")({
	ssr: false,
	beforeLoad: async () => {
		if (!await requireAdmin()) throw redirect({ to: "/dashboard" });
	},
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./configuracoes-5DNlQHDl.mjs");
var Route$2 = createFileRoute("/_authenticated/configuracoes")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./clientes-D98JuLAj.mjs");
var Route$1 = createFileRoute("/_authenticated/clientes")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./agenda-DJNC2FB0.mjs");
var Route = createFileRoute("/_authenticated/agenda")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var RedefinirSenhaRoute = Route$15.update({
	id: "/redefinir-senha",
	path: "/redefinir-senha",
	getParentRoute: () => Route$16
});
var AuthRoute = Route$14.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$16
});
var AgendarRoute = Route$13.update({
	id: "/agendar",
	path: "/agendar",
	getParentRoute: () => Route$16
});
var AuthenticatedRouteRoute = Route$12.update({
	id: "/_authenticated",
	getParentRoute: () => Route$16
});
var IndexRoute = Route$11.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$16
});
var GaleriaIdRoute = Route$18.update({
	id: "/galeria/$id",
	path: "/galeria/$id",
	getParentRoute: () => Route$16
});
var AgendarSlugRoute = Route$10.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => AgendarRoute
});
var AuthenticatedVeiculosRoute = Route$9.update({
	id: "/veiculos",
	path: "/veiculos",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedServicosRoute = Route$19.update({
	id: "/servicos",
	path: "/servicos",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedRelatoriosRoute = Route$8.update({
	id: "/relatorios",
	path: "/relatorios",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedOrdensRoute = Route$7.update({
	id: "/ordens",
	path: "/ordens",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedNotificacoesRoute = Route$6.update({
	id: "/notificacoes",
	path: "/notificacoes",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedGaleriaRoute = Route$5.update({
	id: "/galeria",
	path: "/galeria",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedFuncionariosRoute = Route$4.update({
	id: "/funcionarios",
	path: "/funcionarios",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedFinanceiroRoute = Route$3.update({
	id: "/financeiro",
	path: "/financeiro",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedDashboardRoute = Route$17.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedConfiguracoesRoute = Route$2.update({
	id: "/configuracoes",
	path: "/configuracoes",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedClientesRoute = Route$1.update({
	id: "/clientes",
	path: "/clientes",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAgendaRoute: Route.update({
		id: "/agenda",
		path: "/agenda",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedClientesRoute,
	AuthenticatedConfiguracoesRoute,
	AuthenticatedDashboardRoute,
	AuthenticatedFinanceiroRoute,
	AuthenticatedFuncionariosRoute,
	AuthenticatedGaleriaRoute,
	AuthenticatedNotificacoesRoute,
	AuthenticatedOrdensRoute,
	AuthenticatedRelatoriosRoute,
	AuthenticatedServicosRoute,
	AuthenticatedVeiculosRoute
};
var AuthenticatedRouteRouteWithChildren = AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren);
var AgendarRouteChildren = { AgendarSlugRoute };
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRouteWithChildren,
	AgendarRoute: AgendarRoute._addFileChildren(AgendarRouteChildren),
	AuthRoute,
	RedefinirSenhaRoute,
	GaleriaIdRoute
};
var routeTree = Route$16._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
