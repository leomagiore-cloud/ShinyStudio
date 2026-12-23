//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-BWZq8hNr.js
var manifest = {
	"52d4d1ac162e15d2faf7cfe6e2be577817ee020ff7b1c4c2d5e624ce9e9041cf": {
		functionName: "getBookedSlots_createServerFn_handler",
		importer: () => import("./_ssr/booking.functions-DJzu6ZDO.mjs")
	},
	"8e84cfd8698181428b22e3ba3785a751a45f2363ccc5def81996bb008e9e2aca": {
		functionName: "revokeEmployeeAccess_createServerFn_handler",
		importer: () => import("./_ssr/team.functions-tnJzmohK.mjs")
	},
	"a7a4f1db48be91055373e7006f2d7e6f0f7a3173698533b6bbd7b8ee4e522cad": {
		functionName: "createPublicBooking_createServerFn_handler",
		importer: () => import("./_ssr/booking.functions-DJzu6ZDO.mjs")
	},
	"aa61b24b272b743ccb9a7adc0f09abc255caea1723f7f2e915d5b929b64dba47": {
		functionName: "createEmployeeAccount_createServerFn_handler",
		importer: () => import("./_ssr/team.functions-tnJzmohK.mjs")
	},
	"b759c7c6914c6f1ec149149505e7b6dc310a4d02378ab25d146575f80db26785": {
		functionName: "getPublicGallery_createServerFn_handler",
		importer: () => import("./_ssr/gallery.functions-eahUQIrf.mjs")
	},
	"c9414d5df7f3dcfabdec854d9c9e00e044d72454ba3e871dad1a9337a3fc205d": {
		functionName: "getStudioInfo_createServerFn_handler",
		importer: () => import("./_ssr/booking.functions-DJzu6ZDO.mjs")
	},
	"f54b4dd6943dade96b6ea7373765bf2c972f5c33c093fcd80e040c3a81018526": {
		functionName: "getPublicServices_createServerFn_handler",
		importer: () => import("./_ssr/booking.functions-DJzu6ZDO.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
