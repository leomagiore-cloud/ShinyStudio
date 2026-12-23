import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { d as Sparkles } from "../_libs/lucide-react.mjs";
import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createSsrRpc } from "./createSsrRpc-LsrVFEU8.mjs";
import { l as stringType, o as objectType } from "../_libs/zod.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as format, r as parseISO, t as ptBR } from "../_libs/date-fns.mjs";
import { t as InstagramFooter } from "./InstagramFooter-Dq5Hh-Jb.mjs";
import { t as Route } from "./galeria._id-B3uWckcJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/galeria._id-aniAm2kU.js
var import_jsx_runtime = require_jsx_runtime();
var getPublicGallery = createServerFn({ method: "POST" }).inputValidator((d) => objectType({ orderId: stringType().uuid() }).parse(d)).handler(createSsrRpc("b759c7c6914c6f1ec149149505e7b6dc310a4d02378ab25d146575f80db26785"));
function PublicGalleryPage() {
	const { id } = Route.useParams();
	const { data, isLoading, error } = useQuery({
		queryKey: ["public-gallery", id],
		queryFn: () => getPublicGallery({ data: { orderId: id } }),
		retry: false
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background grid place-items-center text-muted-foreground text-sm",
		children: "Carregando..."
	});
	if (error || !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background grid place-items-center p-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-xl font-bold mb-2",
			children: "Link não encontrado"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground text-sm",
			children: "Esse link de galeria não existe mais."
		})] })
	});
	const antes = data.photos.filter((p) => p.kind === "antes");
	const depois = data.photos.filter((p) => p.kind === "depois");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl mx-auto px-5 py-5 flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "size-10 rounded-lg bg-primary grid place-items-center font-display font-bold text-white italic shadow-lg shadow-primary/30 shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display font-bold truncate",
						children: data.studioName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-muted-foreground uppercase tracking-widest",
						children: "Antes & Depois"
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "max-w-3xl mx-auto px-5 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-bold",
						children: data.vehicle ?? data.serviceName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground mt-1",
						children: [
							data.serviceName,
							" · ",
							format(parseISO(data.date), "d 'de' MMMM 'de' yyyy", { locale: ptBR }),
							data.clientName && ` · ${data.clientName}`
						]
					})]
				}),
				data.photos.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-muted-foreground py-16",
					children: "Ainda não há fotos nessa galeria."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-8",
					children: ["antes", "depois"].map((kind) => {
						const list = kind === "antes" ? antes : depois;
						if (list.length === 0) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-widest font-bold mb-3 text-muted-foreground",
							children: kind
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: p.url ?? void 0,
								target: "_blank",
								rel: "noreferrer",
								className: "block aspect-square rounded-xl overflow-hidden bg-secondary border border-border",
								children: p.url && (p.isVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									src: p.url,
									className: "w-full h-full object-cover",
									muted: true,
									playsInline: true,
									controls: true,
									preload: "metadata"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: p.url,
									alt: kind,
									className: "w-full h-full object-cover"
								}))
							}, p.id))
						})] }, kind);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstagramFooter, { studioName: data.studioName })
				})
			]
		})]
	});
}
//#endregion
export { PublicGalleryPage as component };
