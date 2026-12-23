/**
 * Leva e traz: o cliente pede no agendamento online para o estúdio buscar
 * e entregar o carro no endereço informado.
 *
 * A informação vive nas colunas pickup_delivery / pickup_address /
 * pickup_notes (appointments e service_orders) e também é gravada nas
 * observações (notes) com o marcador abaixo. O marcador é redundância:
 * garante que o dono veja o pedido mesmo se o deploy sair antes da
 * migration rodar no Supabase.
 */
export const PICKUP_MARKER = "🚗 Leva e traz:";

export type PickupInfo = {
  delivery: boolean;
  address: string | null;
  notes: string | null;
};

type PickupRow = {
  pickup_delivery?: boolean | null;
  pickup_address?: string | null;
  pickup_notes?: string | null;
  notes?: string | null;
} | null | undefined;

/** Trecho gravado no fim das observações. Ex.: "🚗 Leva e traz: Rua X, 123 (Ref: portão azul)" */
export function formatPickupNote(address: string, notes?: string | null): string {
  const ref = notes?.trim() ? ` (Ref: ${notes.trim()})` : "";
  return `${PICKUP_MARKER} ${address.trim()}${ref}`;
}

export function parsePickup(row: PickupRow): PickupInfo {
  if (!row) return { delivery: false, address: null, notes: null };

  if (row.pickup_delivery) {
    return {
      delivery: true,
      address: row.pickup_address?.trim() || null,
      notes: row.pickup_notes?.trim() || null,
    };
  }

  const match = String(row.notes ?? "").match(/🚗\s*Leva e traz:\s*(.+)$/s);
  if (!match) return { delivery: false, address: null, notes: null };

  let rest = match[1].trim();
  let notes: string | null = null;
  const refMatch = rest.match(/\s*\(Ref:\s*(.+)\)\s*$/s);
  if (refMatch) {
    notes = refMatch[1].trim() || null;
    rest = rest.slice(0, refMatch.index).trim();
  }
  return { delivery: true, address: rest || null, notes };
}
