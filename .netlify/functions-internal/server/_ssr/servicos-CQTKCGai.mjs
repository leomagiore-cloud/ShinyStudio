import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/servicos-CQTKCGai.js
var $$splitComponentImporter = () => import("./servicos-Da-kvLyu.mjs");
var Route = createFileRoute("/_authenticated/servicos")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
/** Tipos de carroceria usados no acréscimo de preço */
var BODY_TYPES = [
	{
		key: "hatch",
		label: "Hatch"
	},
	{
		key: "sedan",
		label: "Sedan"
	},
	{
		key: "suv",
		label: "SUV"
	},
	{
		key: "pickup",
		label: "Pick-up (Saveiro, Montana…)"
	},
	{
		key: "caminhonete",
		label: "Caminhonete (Hilux, S10…)"
	}
];
//#endregion
export { Route as n, BODY_TYPES as t };
