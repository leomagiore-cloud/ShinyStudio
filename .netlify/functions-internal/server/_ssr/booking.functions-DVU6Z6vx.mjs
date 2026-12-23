import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createSsrRpc } from "./createSsrRpc-LsrVFEU8.mjs";
import { a as literalType, i as enumType, l as stringType, o as objectType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/booking.functions-DVU6Z6vx.js
var BOOKING_MARKER = "[Agendamento online]";
var getStudioInfo = createServerFn({ method: "POST" }).inputValidator((d) => objectType({ slug: stringType() }).parse(d)).handler(createSsrRpc("c9414d5df7f3dcfabdec854d9c9e00e044d72454ba3e871dad1a9337a3fc205d"));
var getPublicServices = createServerFn({ method: "POST" }).inputValidator((d) => objectType({ slug: stringType() }).parse(d)).handler(createSsrRpc("f54b4dd6943dade96b6ea7373765bf2c972f5c33c093fcd80e040c3a81018526"));
var getBookedSlots = createServerFn({ method: "POST" }).inputValidator((d) => objectType({
	slug: stringType(),
	from: stringType(),
	to: stringType()
}).parse(d)).handler(createSsrRpc("52d4d1ac162e15d2faf7cfe6e2be577817ee020ff7b1c4c2d5e624ce9e9041cf"));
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
var createPublicBooking = createServerFn({ method: "POST" }).inputValidator((d) => bookingSchema.parse(d)).handler(createSsrRpc("a7a4f1db48be91055373e7006f2d7e6f0f7a3173698533b6bbd7b8ee4e522cad"));
//#endregion
export { getStudioInfo as a, getPublicServices as i, createPublicBooking as n, getBookedSlots as r, BOOKING_MARKER as t };
