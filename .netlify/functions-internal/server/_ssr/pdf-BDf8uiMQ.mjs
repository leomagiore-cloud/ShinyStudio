import { i as formatDuration, n as formatDate, o as onlyDigits, r as formatDateTime, t as formatBRL } from "./format-DcWmc8NM.mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pdf-BDf8uiMQ.js
var import_jspdf_node_min = require_jspdf_node_min();
var BRAND = "Shiny Studio";
var PRIMARY = [
	225,
	29,
	72
];
var INK = [
	30,
	30,
	35
];
var MUTED = [
	110,
	110,
	120
];
var DEVELOPER_IG = "https://www.instagram.com/magiore.br";
function drawHeader(doc, title, subtitle) {
	const pageWidth = doc.internal.pageSize.getWidth();
	doc.setFillColor(...PRIMARY);
	doc.rect(0, 0, pageWidth, 28, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(16);
	doc.text(BRAND, 14, 13);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.text("Estética automotiva", 14, 19.5);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(13);
	doc.text(title, pageWidth - 14, 13, { align: "right" });
	if (subtitle) {
		doc.setFont("helvetica", "normal");
		doc.setFontSize(9);
		doc.text(subtitle, pageWidth - 14, 19.5, { align: "right" });
	}
	doc.setTextColor(...INK);
	return 38;
}
function sectionTitle(doc, text, y) {
	doc.setTextColor(...PRIMARY);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(10);
	doc.text(text.toUpperCase(), 14, y);
	doc.setDrawColor(...PRIMARY);
	doc.setLineWidth(.3);
	doc.line(14, y + 1.5, doc.internal.pageSize.getWidth() - 14, y + 1.5);
	doc.setTextColor(...INK);
	return y + 7;
}
function drawFooter(doc, leftText) {
	const pageWidth = doc.internal.pageSize.getWidth();
	const pageH = doc.internal.pageSize.getHeight();
	doc.setTextColor(...MUTED);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8);
	doc.text(leftText, 14, pageH - 10);
	doc.setTextColor(...PRIMARY);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(8);
	doc.textWithLink("Desenvolvido por @magiore.br", pageWidth - 14, pageH - 10, {
		url: DEVELOPER_IG,
		align: "right"
	});
	doc.setFont("helvetica", "normal");
	doc.setTextColor(...INK);
}
var paymentMethodLabel = {
	dinheiro: "Dinheiro",
	pix: "PIX",
	cartao_credito: "Cartão de crédito",
	cartao_debito: "Cartão de débito",
	transferencia: "Transferência",
	convenio: "Convênio",
	pendente: "Pendente"
};
async function loadImageAsDataUrl(url) {
	try {
		const blob = await (await fetch(url)).blob();
		const dataUrl = await new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve(reader.result);
			reader.onerror = reject;
			reader.readAsDataURL(blob);
		});
		return {
			dataUrl,
			format: dataUrl.includes("image/png") ? "PNG" : "JPEG"
		};
	} catch {
		return null;
	}
}
async function generateOsPdf(order, items = [], photos = []) {
	const doc = new import_jspdf_node_min.jsPDF({
		unit: "mm",
		format: "a4"
	});
	let y = drawHeader(doc, "Ordem de Serviço", `#${String(order.order_number).padStart(4, "0")}`);
	y = sectionTitle(doc, "Cliente e veículo", y + 4);
	doc.setFontSize(10);
	doc.text(`Cliente: ${order.clients?.name ?? "—"}`, 14, y);
	y += 6;
	const vehicle = [order.vehicles?.brand, order.vehicles?.model].filter(Boolean).join(" ");
	doc.text(`Veículo: ${vehicle || "—"}${order.vehicles?.plate ? `  ·  Placa: ${order.vehicles.plate}` : ""}`, 14, y);
	y += 10;
	y = sectionTitle(doc, items.length > 1 ? "Serviços realizados" : "Serviço realizado", y);
	doc.setFontSize(10);
	if (items.length > 1) for (const item of items) {
		doc.text(item.service_name, 14, y);
		doc.text(formatBRL(Number(item.price)), doc.internal.pageSize.getWidth() - 14, y, { align: "right" });
		y += 6;
	}
	else {
		doc.text(order.service_name, 14, y);
		y += 6;
	}
	doc.setTextColor(...MUTED);
	doc.setFontSize(9);
	doc.text(`Aberta em ${formatDateTime(order.created_at)}`, 14, y);
	if (order.completed_at) {
		y += 5;
		doc.text(`Concluída em ${formatDateTime(order.completed_at)}`, 14, y);
	}
	doc.setTextColor(...INK);
	y += 10;
	if (order.notes) {
		y = sectionTitle(doc, "Observações", y);
		doc.setFontSize(10);
		const lines = doc.splitTextToSize(order.notes, doc.internal.pageSize.getWidth() - 28);
		doc.text(lines, 14, y);
		y += lines.length * 5 + 6;
	}
	y = sectionTitle(doc, "Pagamento", y);
	doc.setFontSize(10);
	const methodLabel = paymentMethodLabel[order.payment_method] ?? order.payment_method;
	const installmentsText = order.payment_method === "cartao_credito" && (order.installments ?? 1) > 1 ? ` em ${order.installments}x` : "";
	doc.text(`Forma de pagamento: ${methodLabel}${installmentsText}`, 14, y);
	y += 10;
	doc.setFillColor(245, 245, 247);
	doc.roundedRect(14, y - 6, doc.internal.pageSize.getWidth() - 28, 14, 2, 2, "F");
	doc.setFont("helvetica", "bold");
	doc.setFontSize(13);
	doc.text("Valor total", 20, y + 2);
	doc.text(formatBRL(Number(order.amount)), doc.internal.pageSize.getWidth() - 20, y + 2, { align: "right" });
	doc.setFont("helvetica", "normal");
	const antesPhotos = photos.filter((p) => p.kind === "antes");
	const depoisPhotos = photos.filter((p) => p.kind === "depois");
	const pairCount = Math.max(antesPhotos.length, depoisPhotos.length);
	if (pairCount > 0) {
		doc.addPage();
		y = drawHeader(doc, "Antes & Depois", `OS #${String(order.order_number).padStart(4, "0")}`);
		y += 6;
		const pageWidth = doc.internal.pageSize.getWidth();
		const pageHeight = doc.internal.pageSize.getHeight();
		const colWidth = (pageWidth - 28 - 6) / 2;
		const rowHeight = 60;
		for (let i = 0; i < pairCount; i++) {
			if (y + rowHeight + 8 > pageHeight - 14) {
				drawFooter(doc, `Documento gerado em ${formatDate(/* @__PURE__ */ new Date())} · ${BRAND}`);
				doc.addPage();
				y = 20;
			}
			doc.setFontSize(8);
			doc.setTextColor(...MUTED);
			doc.text("Antes", 14, y);
			doc.text("Depois", 14 + colWidth + 6, y);
			doc.setTextColor(...INK);
			y += 4;
			const a = antesPhotos[i];
			const d = depoisPhotos[i];
			if (a) {
				const img = await loadImageAsDataUrl(a.url);
				if (img) doc.addImage(img.dataUrl, img.format, 14, y, colWidth, rowHeight, void 0, "FAST");
			}
			if (d) {
				const img = await loadImageAsDataUrl(d.url);
				if (img) doc.addImage(img.dataUrl, img.format, 14 + colWidth + 6, y, colWidth, rowHeight, void 0, "FAST");
			}
			y += 70;
		}
	}
	const totalPages = doc.getNumberOfPages();
	for (let p = 1; p <= totalPages; p++) {
		doc.setPage(p);
		drawFooter(doc, `Documento gerado em ${formatDate(/* @__PURE__ */ new Date())} · ${BRAND}`);
	}
	return doc.output("blob");
}
function generateCatalogPdf(services) {
	const doc = new import_jspdf_node_min.jsPDF({
		unit: "mm",
		format: "a4"
	});
	let y = drawHeader(doc, "Catálogo de Serviços");
	y = sectionTitle(doc, "Serviços disponíveis", y + 4);
	const pageHeight = doc.internal.pageSize.getHeight();
	const pageWidth = doc.internal.pageSize.getWidth();
	for (const s of services) {
		if (y > pageHeight - 30) {
			drawFooter(doc, `Gerado em ${formatDate(/* @__PURE__ */ new Date())} · ${BRAND}`);
			doc.addPage();
			y = 20;
		}
		doc.setFont("helvetica", "bold");
		doc.setFontSize(11);
		doc.text(s.name, 14, y);
		doc.setFont("helvetica", "bold");
		doc.setTextColor(...PRIMARY);
		doc.text(formatBRL(Number(s.price)), pageWidth - 14, y, { align: "right" });
		doc.setTextColor(...INK);
		y += 5;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(8.5);
		doc.setTextColor(...MUTED);
		doc.text(`Duração aproximada: ${formatDuration(s.duration_minutes)}`, 14, y);
		doc.setTextColor(...INK);
		y += 5;
		if (s.description) {
			doc.setFontSize(9);
			const lines = doc.splitTextToSize(s.description, pageWidth - 28);
			doc.text(lines, 14, y);
			y += lines.length * 4.5 + 3;
		}
		doc.setDrawColor(230, 230, 232);
		doc.line(14, y, pageWidth - 14, y);
		y += 7;
	}
	const totalPages = doc.getNumberOfPages();
	for (let p = 1; p <= totalPages; p++) {
		doc.setPage(p);
		drawFooter(doc, `Gerado em ${formatDate(/* @__PURE__ */ new Date())} · ${BRAND}`);
	}
	return doc.output("blob");
}
/**
* Tenta compartilhar o PDF pelo seletor nativo (WhatsApp no celular).
* Se não suportar, baixa o arquivo e abre o WhatsApp com mensagem.
*/
async function sharePdfToWhatsapp(blob, filename, phone, text) {
	const file = new File([blob], filename, { type: "application/pdf" });
	if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) try {
		await navigator.share({
			files: [file],
			title: filename,
			text
		});
		return "shared";
	} catch {
		return "cancelled";
	}
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1e4);
	const digits = phone ? onlyDigits(phone) : "";
	const waText = `${text ?? ""}\n\n(Segue o PDF ${filename} que acabei de baixar — anexe aqui no WhatsApp)`;
	const waUrl = digits ? `https://wa.me/${digits}?text=${encodeURIComponent(waText)}` : `https://wa.me/?text=${encodeURIComponent(waText)}`;
	window.open(waUrl, "_blank");
	return "downloaded";
}
//#endregion
export { generateOsPdf as n, sharePdfToWhatsapp as r, generateCatalogPdf as t };
