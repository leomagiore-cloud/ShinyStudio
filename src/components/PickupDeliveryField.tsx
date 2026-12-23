import { Car } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export type PickupDeliveryValue = {
  pickup_delivery: boolean;
  pickup_address: string;
  pickup_notes: string;
};

/**
 * Passo final do agendamento público: cliente escolhe se quer o sistema
 * de leva e traz (o estúdio busca e entrega o carro). Endereço é
 * obrigatório só quando a opção está ligada.
 */
export function PickupDeliveryField({
  value,
  onChange,
}: {
  value: PickupDeliveryValue;
  onChange: (value: PickupDeliveryValue) => void;
}) {
  const enabled = value.pickup_delivery;
  return (
    <div
      className={`rounded-xl border p-4 space-y-3 transition-colors ${
        enabled ? "border-primary bg-primary/5" : "border-border bg-card"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="size-10 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center shrink-0">
          <Car className="size-5 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <Label htmlFor="pickup_delivery" className="font-semibold cursor-pointer">
            Quero leva e traz
          </Label>
          <p className="text-xs text-muted-foreground mt-0.5">
            Buscamos seu carro no endereço informado e entregamos de volta depois do serviço.
          </p>
        </div>
        <Switch
          id="pickup_delivery"
          checked={enabled}
          onCheckedChange={(checked) => onChange({ ...value, pickup_delivery: checked })}
          aria-label="Quero leva e traz"
        />
      </div>

      {enabled && (
        <div className="space-y-3 pt-1">
          <div className="space-y-2">
            <Label htmlFor="pickup_address">Endereço para buscar o carro *</Label>
            <Input
              id="pickup_address"
              required
              placeholder="Rua, número, bairro, cidade"
              autoComplete="street-address"
              value={value.pickup_address}
              onChange={(e) => onChange({ ...value, pickup_address: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pickup_notes">Complemento / referência</Label>
            <Input
              id="pickup_notes"
              placeholder="Ex.: condomínio, portão azul, deixar na portaria"
              value={value.pickup_notes}
              onChange={(e) => onChange({ ...value, pickup_notes: e.target.value })}
            />
          </div>
        </div>
      )}
    </div>
  );
}
