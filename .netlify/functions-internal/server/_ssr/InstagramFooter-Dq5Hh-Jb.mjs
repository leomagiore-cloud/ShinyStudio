import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { E as Instagram } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/InstagramFooter-Dq5Hh-Jb.js
var import_jsx_runtime = require_jsx_runtime();
function InstagramFooter({ studioName }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-1.5 py-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: "https://www.instagram.com/esteticashiny/",
			target: "_blank",
			rel: "noreferrer",
			className: "inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "size-5" }), "@esteticashiny"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs text-muted-foreground",
			children: studioName
		})]
	});
}
//#endregion
export { InstagramFooter as t };
