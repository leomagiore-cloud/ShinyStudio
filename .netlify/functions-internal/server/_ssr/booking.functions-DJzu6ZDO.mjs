import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { a as literalType, i as enumType, l as stringType, o as objectType, t as arrayType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/booking.functions-DJzu6ZDO.js
var BOOKING_MARKER = "[Agendamento online]";
var STUDIO_TZ = "America/Sao_Paulo";
function studioParts(d) {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone: STUDIO_TZ,
		weekday: "short",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).formatToParts(d);
	const get = (t) => parts.find((p) => p.type === t)?.value ?? "";
	return {
		weekday: get("weekday"),
		hour: Number(get("hour")),
		minute: Number(get("minute"))
	};
}
async function resolveStudioId(supabaseAdmin, slug) {
	const { data, error } = await supabaseAdmin.from("studios").select("id, name").eq("slug", slug).maybeSingle();
	if (error) throw new Error(error.message);
	if (!data) throw new Error("Estúdio não encontrado");
	return data;
}
var getStudioInfo_createServerFn_handler = createServerRpc({
	id: "c9414d5df7f3dcfabdec854d9c9e00e044d72454ba3e871dad1a9337a3fc205d",
	name: "getStudioInfo",
	filename: "src/lib/booking.functions.ts"
}, (opts) => getStudioInfo.__executeServer(opts));
var getStudioInfo = createServerFn({ method: "POST" }).inputValidator((d) => objectType({ slug: stringType() }).parse(d)).handler(getStudioInfo_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.mjs");
	return resolveStudioId(supabaseAdmin, data.slug);
});
var getPublicServices_createServerFn_handler = createServerRpc({
	id: "f54b4dd6943dade96b6ea7373765bf2c972f5c33c093fcd80e040c3a81018526",
	name: "getPublicServices",
	filename: "src/lib/booking.functions.ts"
}, (opts) => getPublicServices.__executeServer(opts));
var getPublicServices = createServerFn({ method: "POST" }).inputValidator((d) => objectType({ slug: stringType() }).parse(d)).handler(getPublicServices_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.mjs");
	const studio = await resolveStudioId(supabaseAdmin, data.slug);
	const { data: rows, error } = await supabaseAdmin.from("service_catalog").select("id, name, description, duration_minutes, price, price_adjustments").order("sort_order", { ascending: true }).order("name", { ascending: true }).eq("is_active", true).eq("studio_id", studio.id).order("name");
	if (error) throw new Error(error.message);
	return rows ?? [];
});
var getBookedSlots_createServerFn_handler = createServerRpc({
	id: "52d4d1ac162e15d2faf7cfe6e2be577817ee020ff7b1c4c2d5e624ce9e9041cf",
	name: "getBookedSlots",
	filename: "src/lib/booking.functions.ts"
}, (opts) => getBookedSlots.__executeServer(opts));
var getBookedSlots = createServerFn({ method: "POST" }).inputValidator((d) => objectType({
	slug: stringType(),
	from: stringType(),
	to: stringType()
}).parse(d)).handler(getBookedSlots_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.mjs");
	const studio = await resolveStudioId(supabaseAdmin, data.slug);
	const { data: rows, error } = await supabaseAdmin.from("appointments").select("starts_at, ends_at, status").eq("studio_id", studio.id).gte("starts_at", data.from).lte("starts_at", data.to).not("status", "in", "(cancelado)");
	if (error) throw new Error(error.message);
	const { data: osRows, error: osError } = await supabaseAdmin.from("service_orders").select("starts_at, ends_at, status").eq("studio_id", studio.id).not("starts_at", "is", null).gte("starts_at", data.from).lte("starts_at", data.to).not("status", "in", "(cancelado,concluido)");
	if (osError) throw new Error(osError.message);
	const { data: blockRows, error: blockError } = await supabaseAdmin.from("schedule_blocks").select("starts_at, ends_at").eq("studio_id", studio.id).gte("starts_at", data.from).lte("ends_at", data.to);
	if (blockError) throw new Error(blockError.message);
	return [
		...rows ?? [],
		...osRows ?? [],
		...blockRows ?? []
	].filter((r) => r.starts_at && r.ends_at).map((r) => ({
		starts_at: r.starts_at,
		ends_at: r.ends_at
	}));
});
var BODY_TYPE_ENUM = enumType([
	"hatch",
	"sedan",
	"suv",
	"pickup",
	"caminhonete"
]);
var bookingSchema = objectType({
	slug: stringType(),
	name: stringType().trim().min(2).max(120),
	phone: stringType().trim().min(8).max(30),
	car_model: stringType().trim().max(80).optional().or(literalType("")),
	plate: stringType().trim().max(12).optional().or(literalType("")),
	body_type: BODY_TYPE_ENUM.optional().nullable(),
	service_ids: arrayType(stringType().uuid()).min(1, "Selecione ao menos um serviço"),
	starts_at: stringType().min(10),
	notes: stringType().trim().max(500).optional().or(literalType(""))
});
var createPublicBooking_createServerFn_handler = createServerRpc({
	id: "a7a4f1db48be91055373e7006f2d7e6f0f7a3173698533b6bbd7b8ee4e522cad",
	name: "createPublicBooking",
	filename: "src/lib/booking.functions.ts"
}, (opts) => createPublicBooking.__executeServer(opts));
var createPublicBooking = createServerFn({ method: "POST" }).inputValidator((d) => bookingSchema.parse(d)).handler(createPublicBooking_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.mjs");
	const studioId = (await resolveStudioId(supabaseAdmin, data.slug)).id;
	const { data: svcRows, error: svcErr } = await supabaseAdmin.from("service_catalog").select("id, name, price, duration_minutes, is_active, price_adjustments").in("id", data.service_ids).eq("studio_id", studioId);
	if (svcErr) throw new Error(svcErr.message);
	if (!svcRows || svcRows.length !== data.service_ids.length || svcRows.some((s) => !s.is_active)) throw new Error("Um ou mais serviços selecionados estão indisponíveis");
	const totalDurationMin = svcRows.reduce((sum, s) => sum + s.duration_minutes, 0);
	const title = svcRows.map((s) => s.name).join(" + ");
	const starts = new Date(data.starts_at);
	const ends = new Date(starts.getTime() + totalDurationMin * 6e4);
	const sp = studioParts(starts);
	const ep = studioParts(ends);
	if (sp.weekday === "Sun") throw new Error("Não atendemos aos domingos");
	if (sp.hour < 8 || ep.hour > 17 || ep.hour === 17 && ep.minute > 0) throw new Error("Horário fora do funcionamento (8h às 17h)");
	const { data: conflicts, error: cErr } = await supabaseAdmin.from("appointments").select("id").eq("studio_id", studioId).not("status", "in", "(cancelado)").lt("starts_at", ends.toISOString()).gt("ends_at", starts.toISOString()).limit(1);
	if (cErr) throw new Error(cErr.message);
	if (conflicts && conflicts.length > 0) throw new Error("Este horário acabou de ser ocupado. Escolha outro.");
	const { data: osConflicts, error: osErr } = await supabaseAdmin.from("service_orders").select("id").eq("studio_id", studioId).not("status", "in", "(cancelado,concluido)").not("starts_at", "is", null).lt("starts_at", ends.toISOString()).gt("ends_at", starts.toISOString()).limit(1);
	if (osErr) throw new Error(osErr.message);
	if (osConflicts && osConflicts.length > 0) throw new Error("Este horário acabou de ser ocupado. Escolha outro.");
	const { data: blockConflicts, error: blkErr } = await supabaseAdmin.from("schedule_blocks").select("id").eq("studio_id", studioId).lt("starts_at", ends.toISOString()).gt("ends_at", starts.toISOString()).limit(1);
	if (blkErr) throw new Error(blkErr.message);
	if (blockConflicts && blockConflicts.length > 0) throw new Error("Esse dia/horário está indisponível (feriado ou bloqueio do estúdio).");
	const phoneDigits = data.phone.replace(/\D/g, "");
	let clientId = null;
	if (phoneDigits) {
		const { data: existing } = await supabaseAdmin.from("clients").select("id").eq("studio_id", studioId).or(`phone.eq.${phoneDigits},whatsapp.eq.${phoneDigits}`).limit(1).maybeSingle();
		clientId = existing?.id ?? null;
	}
	if (!clientId) {
		const { data: newClient, error: nErr } = await supabaseAdmin.from("clients").insert({
			name: data.name,
			phone: phoneDigits,
			whatsapp: phoneDigits,
			studio_id: studioId
		}).select("id").single();
		if (nErr) throw new Error(nErr.message);
		clientId = newClient.id;
	}
	const bodyType = data.body_type || void 0;
	const plate = data.plate ? data.plate.toUpperCase().replace(/\s|-/g, "") : "";
	let vehicleId = null;
	if (plate || data.car_model) {
		let exVeh = null;
		if (plate) {
			const { data: found } = await supabaseAdmin.from("vehicles").select("id").eq("plate", plate).eq("studio_id", studioId).limit(1).maybeSingle();
			exVeh = found;
		}
		if (exVeh) {
			vehicleId = exVeh.id;
			const updatePayload = { model: data.car_model || void 0 };
			if (bodyType) updatePayload.body_type = bodyType;
			await supabaseAdmin.from("vehicles").update(updatePayload).eq("id", vehicleId);
		} else {
			const { data: newV, error: vErr } = await supabaseAdmin.from("vehicles").insert({
				client_id: clientId,
				plate: plate || null,
				model: data.car_model || null,
				body_type: bodyType || null,
				studio_id: studioId
			}).select("id").single();
			if (vErr) throw new Error(vErr.message);
			vehicleId = newV.id;
		}
	}
	const bodyLabel = bodyType ? {
		hatch: "Hatch",
		sedan: "Sedan",
		suv: "SUV",
		pickup: "Pick-up",
		caminhonete: "Caminhonete"
	}[bodyType] ?? bodyType : "Não informado";
	const note = `${BOOKING_MARKER} · Tipo: ${bodyLabel}${data.notes ? ` — ${data.notes}` : ""}`;
	const { data: createdAppt, error: aErr } = await supabaseAdmin.from("appointments").insert({
		client_id: clientId,
		vehicle_id: vehicleId,
		service_id: svcRows[0].id,
		title,
		starts_at: starts.toISOString(),
		ends_at: ends.toISOString(),
		status: "pendente",
		notes: note,
		studio_id: studioId
	}).select("id").single();
	if (aErr) throw new Error(aErr.message);
	const { error: itemsErr } = await supabaseAdmin.from("appointment_services").insert(svcRows.map((s) => {
		const adj = bodyType && s.price_adjustments && typeof s.price_adjustments === "object" ? Number(s.price_adjustments[bodyType] ?? 0) || 0 : 0;
		return {
			appointment_id: createdAppt.id,
			service_id: s.id,
			service_name: s.name,
			price: Number(s.price) + adj,
			duration_minutes: s.duration_minutes,
			studio_id: studioId
		};
	}));
	if (itemsErr) throw new Error(itemsErr.message);
	await supabaseAdmin.from("notifications").insert({
		studio_id: studioId,
		type: "agendamento_online",
		title: "Novo agendamento online",
		body: `${data.name} — ${title} (${bodyLabel}) — ${starts.toLocaleDateString("pt-BR", { timeZone: STUDIO_TZ })} às ${starts.toLocaleTimeString("pt-BR", {
			timeZone: STUDIO_TZ,
			hour: "2-digit",
			minute: "2-digit"
		})}`,
		appointment_id: createdAppt.id
	});
	return { ok: true };
});
//#endregion
export { createPublicBooking_createServerFn_handler, getBookedSlots_createServerFn_handler, getPublicServices_createServerFn_handler, getStudioInfo_createServerFn_handler };
