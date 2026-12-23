import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-eERwuxp7.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { O as ImageOff, i as Video, m as Search } from "../_libs/lucide-react.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as formatDate } from "./format-DcWmc8NM.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/galeria-DnHz4ePm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var isVideo = (path) => /\.(mp4|mov|webm|m4v|avi)$/i.test(path);
function GaleriaPage() {
	const [search, setSearch] = (0, import_react.useState)("");
	const [openOrder, setOpenOrder] = (0, import_react.useState)(null);
	const { data: orders } = useQuery({
		queryKey: ["gallery"],
		queryFn: async () => {
			const { data } = await supabase.from("service_orders").select("id, order_number, service_name, created_at, clients(name), vehicles(brand, model, plate), service_photos(id, kind, storage_path)").order("created_at", { ascending: false }).limit(80);
			return (data ?? []).filter((o) => (o.service_photos ?? []).length > 0);
		}
	});
	const filtered = (0, import_react.useMemo)(() => {
		if (!orders) return [];
		const q = search.trim().toLowerCase();
		if (!q) return orders;
		return orders.filter((o) => {
			const vehicle = `${o.vehicles?.brand ?? ""} ${o.vehicles?.model ?? ""} ${o.vehicles?.plate ?? ""}`.toLowerCase();
			return (o.clients?.name ?? "").toLowerCase().includes(q) || vehicle.includes(q) || (o.service_name ?? "").toLowerCase().includes(q);
		});
	}, [orders, search]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-8 max-w-[1600px] mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-display font-bold",
					children: "Galeria Antes & Depois"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-1",
					children: "Repositório visual dos resultados — perfeito para compartilhar."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mb-6 max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "pl-9",
					placeholder: "Buscar por cliente, veículo ou serviço...",
					value: search,
					onChange: (e) => setSearch(e.target.value)
				})]
			}),
			(!orders || orders.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card/50 border border-border rounded-xl p-16 text-center text-muted-foreground",
				children: [
					"Nenhuma OS com fotos ainda. Vá em ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Ordens de Serviço" }),
					" e adicione fotos antes/depois."
				]
			}),
			orders && orders.length > 0 && filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card/50 border border-border rounded-xl p-10 text-center text-muted-foreground",
				children: [
					"Nada encontrado para \"",
					search,
					"\"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3",
				children: filtered.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryCard, {
					order: o,
					onClick: () => setOpenOrder(o)
				}, o.id))
			}),
			openOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryLightbox, {
				order: openOrder,
				onClose: () => setOpenOrder(null)
			})
		]
	});
}
function GalleryCard({ order, onClick }) {
	const [coverUrl, setCoverUrl] = (0, import_react.useState)(null);
	const cover = order.service_photos.find((p) => p.kind === "depois") ?? order.service_photos[0];
	const vehicle = order.vehicles ? `${order.vehicles.brand ?? ""} ${order.vehicles.model ?? ""}`.trim() : "";
	(0, import_react.useEffect)(() => {
		if (!cover) return;
		supabase.storage.from("service-photos").createSignedUrl(cover.storage_path, 3600).then(({ data }) => {
			if (data) setCoverUrl(data.signedUrl);
		});
	}, [cover]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "text-left bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 transition-colors group",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "aspect-square bg-secondary relative",
			children: [coverUrl ? isVideo(cover.storage_path) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full h-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					src: coverUrl,
					className: "w-full h-full object-cover",
					muted: true,
					playsInline: true,
					preload: "metadata"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "size-5 text-white absolute bottom-1.5 right-1.5 drop-shadow" })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: coverUrl,
				alt: "",
				className: "w-full h-full object-cover group-hover:scale-105 transition-transform"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full h-full grid place-items-center text-muted-foreground/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageOff, { className: "size-5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute top-1.5 left-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/60 text-white",
				children: order.service_photos.length
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold truncate",
					children: order.clients?.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] text-muted-foreground truncate",
					children: vehicle || order.service_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] text-muted-foreground/70",
					children: formatDate(order.created_at)
				})
			]
		})]
	});
}
function GalleryLightbox({ order, onClose }) {
	const [urls, setUrls] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		(async () => {
			const map = {};
			for (const p of order.service_photos) {
				const { data } = await supabase.storage.from("service-photos").createSignedUrl(p.storage_path, 3600);
				if (data) map[p.id] = data.signedUrl;
			}
			setUrls(map);
		})();
	}, [order]);
	const antes = order.service_photos.filter((p) => p.kind === "antes");
	const depois = order.service_photos.filter((p) => p.kind === "depois");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-3xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [(order.vehicles ? `${order.vehicles.brand ?? ""} ${order.vehicles.model ?? ""}`.trim() : "") || order.service_name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-muted-foreground font-normal text-sm ml-2",
				children: ["— ", order.service_name]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					order.clients?.name,
					" · OS #",
					String(order.order_number).padStart(4, "0"),
					" · ",
					formatDate(order.created_at)
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-6",
				children: ["antes", "depois"].map((kind) => {
					const list = kind === "antes" ? antes : depois;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] uppercase tracking-widest font-bold mb-2 text-muted-foreground",
						children: kind
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-span-2 aspect-video bg-secondary/30 border border-dashed border-border rounded-lg grid place-items-center text-xs text-muted-foreground",
							children: "Sem arquivos"
						}), list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: urls[p.id],
							target: "_blank",
							rel: "noreferrer",
							className: "block aspect-square rounded-lg overflow-hidden bg-secondary border border-border hover:border-primary/40 transition-colors",
							children: urls[p.id] && (isVideo(p.storage_path) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: urls[p.id],
								className: "w-full h-full object-cover",
								muted: true,
								playsInline: true,
								preload: "metadata",
								controls: true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: urls[p.id],
								alt: kind,
								className: "w-full h-full object-cover"
							}))
						}, p.id))]
					})] }, kind);
				})
			})]
		})
	});
}
//#endregion
export { GaleriaPage as component };
