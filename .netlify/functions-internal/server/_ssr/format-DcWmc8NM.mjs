//#region node_modules/.nitro/vite/services/ssr/assets/format-DcWmc8NM.js
var formatBRL = (n) => new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL"
}).format(n);
var formatDate = (iso) => new Intl.DateTimeFormat("pt-BR", {
	day: "2-digit",
	month: "2-digit",
	year: "numeric"
}).format(new Date(iso));
var formatDateTime = (iso) => new Intl.DateTimeFormat("pt-BR", {
	day: "2-digit",
	month: "2-digit",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit"
}).format(new Date(iso));
var formatTime = (iso) => new Intl.DateTimeFormat("pt-BR", {
	hour: "2-digit",
	minute: "2-digit"
}).format(new Date(iso));
var onlyDigits = (s) => s.replace(/\D/g, "");
var formatDuration = (minutes) => {
	if (minutes < 60) return `${minutes} min`;
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
};
var whatsappLink = (phone, msg) => {
	let digits = onlyDigits(phone).replace(/^0+/, "");
	if (digits.startsWith("55") && digits.length > 13) digits = digits.slice(2);
	if (digits.length === 10 || digits.length === 11) digits = `55${digits}`;
	return `https://wa.me/${digits}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;
};
//#endregion
export { formatTime as a, formatDuration as i, formatDate as n, onlyDigits as o, formatDateTime as r, whatsappLink as s, formatBRL as t };
