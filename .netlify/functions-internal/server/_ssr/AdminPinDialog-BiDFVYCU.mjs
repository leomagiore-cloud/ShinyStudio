import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogFooter, t as Dialog } from "./dialog-B8mBdC_P.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AdminPinDialog-BiDFVYCU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Modal que pede o PIN de administrador antes de confirmar uma exclusão
* feita por um usuário colaborador. O PIN é verificado no banco via RPC
* (admin_delete_*), então esse componente só coleta o valor digitado.
*/
function AdminPinDialog({ open, onOpenChange, onConfirm, loading, entityLabel = "este item" }) {
	const [pin, setPin] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => {
			onOpenChange(o);
			if (!o) setPin("");
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Confirmação de administrador" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground -mt-2",
					children: [
						"Excluir ",
						entityLabel,
						" exige o PIN do administrador. Peça para ele digitar aqui."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "admin-pin-input",
						children: "PIN de administrador"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "admin-pin-input",
						type: "password",
						inputMode: "numeric",
						autoFocus: true,
						value: pin,
						onChange: (e) => setPin(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter" && pin) onConfirm(pin);
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => onOpenChange(false),
					children: "Cancelar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "destructive",
					disabled: !pin || loading,
					onClick: () => onConfirm(pin),
					children: "Confirmar exclusão"
				})] })
			]
		})
	});
}
//#endregion
export { AdminPinDialog as t };
