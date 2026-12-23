import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { l as stringType, o as objectType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery.functions-eahUQIrf.js
var getPublicGallery_createServerFn_handler = createServerRpc({
	id: "b759c7c6914c6f1ec149149505e7b6dc310a4d02378ab25d146575f80db26785",
	name: "getPublicGallery",
	filename: "src/lib/gallery.functions.ts"
}, (opts) => getPublicGallery.__executeServer(opts));
var getPublicGallery = createServerFn({ method: "POST" }).inputValidator((d) => objectType({ orderId: stringType().uuid() }).parse(d)).handler(getPublicGallery_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.mjs");
	const { data: orderRaw, error } = await supabaseAdmin.from("service_orders").select("id, order_number, service_name, completed_at, created_at, studio_id, clients(name), vehicles(brand, model, plate), service_photos(id, kind, storage_path), studios(name)").eq("id", data.orderId).maybeSingle();
	if (error) throw new Error(error.message);
	if (!orderRaw) throw new Error("Galeria não encontrada");
	const order = orderRaw;
	const photos = await Promise.all((order.service_photos ?? []).map(async (p) => {
		const { data: signed } = await supabaseAdmin.storage.from("service-photos").createSignedUrl(p.storage_path, 3600 * 24 * 7);
		return {
			id: p.id,
			kind: p.kind,
			url: signed?.signedUrl ?? null,
			isVideo: /\.(mp4|mov|webm|m4v|avi)$/i.test(p.storage_path)
		};
	}));
	return {
		orderNumber: order.order_number,
		serviceName: order.service_name,
		date: order.completed_at ?? order.created_at,
		clientName: order.clients?.name ?? null,
		vehicle: order.vehicles ? [order.vehicles.brand, order.vehicles.model].filter(Boolean).join(" ") : null,
		studioName: order.studios?.name ?? "Estúdio",
		photos
	};
});
//#endregion
export { getPublicGallery_createServerFn_handler };
