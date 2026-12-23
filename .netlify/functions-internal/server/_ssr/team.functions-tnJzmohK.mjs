import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { l as stringType, o as objectType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team.functions-tnJzmohK.js
var createSchema = objectType({
	access_token: stringType(),
	email: stringType().trim().email(),
	password: stringType().min(6),
	name: stringType().trim().min(2).max(120)
});
/**
* Cria um login de colaborador (só cadastra clientes, cria O.S e agendamentos —
* sem acesso a financeiro/relatórios/funcionários, e sem excluir nada sem o PIN).
* Só um admin autenticado pode chamar isso.
*/
var createEmployeeAccount_createServerFn_handler = createServerRpc({
	id: "aa61b24b272b743ccb9a7adc0f09abc255caea1723f7f2e915d5b929b64dba47",
	name: "createEmployeeAccount",
	filename: "src/lib/team.functions.ts"
}, (opts) => createEmployeeAccount.__executeServer(opts));
var createEmployeeAccount = createServerFn({ method: "POST" }).inputValidator((d) => createSchema.parse(d)).handler(createEmployeeAccount_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.mjs");
	const { data: callerData, error: callerErr } = await supabaseAdmin.auth.getUser(data.access_token);
	if (callerErr || !callerData.user) throw new Error("Sessão inválida — faça login novamente.");
	const { data: callerRole } = await supabaseAdmin.from("user_roles").select("role").eq("user_id", callerData.user.id).maybeSingle();
	if (callerRole?.role === "colaborador") throw new Error("Apenas administradores podem criar acessos de equipe.");
	const { data: callerProfile } = await supabaseAdmin.from("profiles").select("studio_id").eq("id", callerData.user.id).maybeSingle();
	if (!callerProfile?.studio_id) throw new Error("Estúdio do administrador não encontrado.");
	const studioId = callerProfile.studio_id;
	const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
		email: data.email,
		password: data.password,
		email_confirm: true,
		user_metadata: { full_name: data.name }
	});
	if (createErr) throw new Error(createErr.message);
	const newUserId = created.user.id;
	const { data: autoProfile } = await supabaseAdmin.from("profiles").select("studio_id").eq("id", newUserId).maybeSingle();
	const orphanStudioId = autoProfile?.studio_id;
	await supabaseAdmin.from("profiles").update({
		studio_id: studioId,
		full_name: data.name
	}).eq("id", newUserId);
	await supabaseAdmin.from("user_roles").update({ role: "colaborador" }).eq("user_id", newUserId);
	if (orphanStudioId && orphanStudioId !== studioId) {
		await supabaseAdmin.from("service_catalog").delete().eq("studio_id", orphanStudioId);
		await supabaseAdmin.from("studios").delete().eq("id", orphanStudioId);
	}
	return { ok: true };
});
var revokeSchema = objectType({
	access_token: stringType(),
	target_user_id: stringType().uuid()
});
/** Remove por completo o login de um colaborador. Só admin pode chamar. */
var revokeEmployeeAccess_createServerFn_handler = createServerRpc({
	id: "8e84cfd8698181428b22e3ba3785a751a45f2363ccc5def81996bb008e9e2aca",
	name: "revokeEmployeeAccess",
	filename: "src/lib/team.functions.ts"
}, (opts) => revokeEmployeeAccess.__executeServer(opts));
var revokeEmployeeAccess = createServerFn({ method: "POST" }).inputValidator((d) => revokeSchema.parse(d)).handler(revokeEmployeeAccess_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-Bw6iWMJ-.mjs");
	const { data: callerData, error: callerErr } = await supabaseAdmin.auth.getUser(data.access_token);
	if (callerErr || !callerData.user) throw new Error("Sessão inválida — faça login novamente.");
	const { data: callerRole } = await supabaseAdmin.from("user_roles").select("role").eq("user_id", callerData.user.id).maybeSingle();
	if (callerRole?.role === "colaborador") throw new Error("Apenas administradores podem remover acessos.");
	if (data.target_user_id === callerData.user.id) throw new Error("Você não pode remover o próprio acesso.");
	const { error: delErr } = await supabaseAdmin.auth.admin.deleteUser(data.target_user_id);
	if (delErr) throw new Error(delErr.message);
	return { ok: true };
});
//#endregion
export { createEmployeeAccount_createServerFn_handler, revokeEmployeeAccess_createServerFn_handler };
