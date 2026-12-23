import { t as supabase } from "./client-eERwuxp7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-rpc-Db11xiFf.js
var rpc = supabase.rpc.bind(supabase);
/** Define/atualiza o PIN de exclusão do estúdio. Somente admin pode chamar. */
async function setAdminPin(pin) {
	const { error } = await rpc("set_admin_pin", { p_pin: pin });
	if (error) throw error;
}
/** Exclui um cliente. Admin não precisa de PIN; colaborador precisa. */
async function adminDeleteClient(id, pin) {
	const { error } = await rpc("admin_delete_client", {
		p_client_id: id,
		p_pin: pin ?? null
	});
	if (error) throw error;
}
/** Exclui uma O.S. Admin não precisa de PIN; colaborador precisa. */
async function adminDeleteServiceOrder(id, pin) {
	const { error } = await rpc("admin_delete_service_order", {
		p_order_id: id,
		p_pin: pin ?? null
	});
	if (error) throw error;
}
/** Exclui um agendamento. Admin não precisa de PIN; colaborador precisa. */
async function adminDeleteAppointment(id, pin) {
	const { error } = await rpc("admin_delete_appointment", {
		p_appointment_id: id,
		p_pin: pin ?? null
	});
	if (error) throw error;
}
//#endregion
export { adminDeleteAppointment, adminDeleteClient, adminDeleteServiceOrder, setAdminPin };
