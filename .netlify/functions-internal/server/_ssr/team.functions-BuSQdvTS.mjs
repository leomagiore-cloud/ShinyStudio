import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createSsrRpc } from "./createSsrRpc-LsrVFEU8.mjs";
import { l as stringType, o as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team.functions-BuSQdvTS.js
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
var createEmployeeAccount = createServerFn({ method: "POST" }).inputValidator((d) => createSchema.parse(d)).handler(createSsrRpc("aa61b24b272b743ccb9a7adc0f09abc255caea1723f7f2e915d5b929b64dba47"));
var revokeSchema = objectType({
	access_token: stringType(),
	target_user_id: stringType().uuid()
});
/** Remove por completo o login de um colaborador. Só admin pode chamar. */
var revokeEmployeeAccess = createServerFn({ method: "POST" }).inputValidator((d) => revokeSchema.parse(d)).handler(createSsrRpc("8e84cfd8698181428b22e3ba3785a751a45f2363ccc5def81996bb008e9e2aca"));
//#endregion
export { createEmployeeAccount, revokeEmployeeAccess };
