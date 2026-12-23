import { Car, MapPin } from "lucide-react";
import { parsePickup } from "@/lib/pickup";

/**
 * Badge "Leva e traz" + endereço, para o dono identificar de relance
 * que precisa buscar/entregar o carro. Não renderiza nada se o cliente
 * não pediu. Aceita a linha de appointments ou service_orders.
 */
export function PickupDeliveryBadge({
  row,
  showAddress = true,
  className = "",
}: {
  row: Parameters<typeof parsePickup>[0];
  showAddress?: boolean;
  className?: string;
}) {
  const pickup = parsePickup(row);
  if (!pickup.delivery) return null;

  const fullAddress = [pickup.address, pickup.notes ? `Ref: ${pickup.notes}` : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className={className}>
      <span className="inline-flex items-center gap-1 px-2 py-0.5 border border-warning/50 bg-warning/10 text-warning text-[10px] font-bold rounded-full uppercase tracking-tighter shrink-0">
        <Car className="size-3" />
        Leva e traz
      </span>
      {showAddress && fullAddress && (
        <p
          className="flex items-start gap-1 text-[11px] text-muted-foreground mt-1"
          title={fullAddress}
        >
          <MapPin className="size-3 mt-px shrink-0 text-warning" />
          <span className="line-clamp-2">{fullAddress}</span>
        </p>
      )}
    </div>
  );
}
