import { useRef, useState } from "react";
import { Car, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export type PickupDeliveryValue = {
  pickup_delivery: boolean;
  pickup_address: string;
  pickup_notes: string;
};

function formatCep(digits: string) {
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

/**
 * Passo final do agendamento público: cliente escolhe se quer o sistema
 * de leva e traz (o estúdio busca e entrega o carro). Endereço é
 * obrigatório só quando a opção está ligada. O CEP (ViaCEP) preenche o
 * endereço automaticamente; o campo continua editável para o número.
 */
export function PickupDeliveryField({
  value,
  onChange,
}: {
  value: PickupDeliveryValue;
  onChange: (value: PickupDeliveryValue) => void;
}) {
  const enabled = value.pickup_delivery;
  const [cep, setCep] = useState("");
  const [loadingCep, setLoadingCep] = useState(false);
  const lastLookupRef = useRef("");
  const valueRef = useRef(value);
  valueRef.current = value;

  async function lookupCep(digits: string) {
    if (digits.length !== 8 || digits === lastLookupRef.current) return;
    lastLookupRef.current = digits;
    setLoadingCep(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
      if (!res.ok) throw new Error("viacep");
      const data = await res.json();
      if (data.erro) {
        lastLookupRef.current = "";
        toast.error("CEP não encontrado. Confira o número ou digite o endereço manualmente.");
        return;
      }
      const parts = [
        data.logradouro,
        data.bairro,
        [data.localidade, data.uf].filter(Boolean).join("/"),
        `CEP ${formatCep(digits)}`,
      ].filter((part) => part && String(part).trim() !== "");
      onChange({ ...valueRef.current, pickup_address: parts.join(", ") });
      toast.success("Endereço preenchido pelo CEP — complete com o número.");
    } catch {
      lastLookupRef.current = "";
      toast.error("Não foi possível buscar o CEP. Digite o endereço manualmente.");
    } finally {
      setLoadingCep(false);
    }
  }

  function handleCepChange(raw: string) {
    const digits = raw.replace(/\D/g, "").slice(0, 8);
    setCep(formatCep(digits));
    if (digits.length === 8) void lookupCep(digits);
  }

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
            <Label htmlFor="pickup_cep">CEP</Label>
            <div className="relative">
              <Input
                id="pickup_cep"
                placeholder="00000-000"
                inputMode="numeric"
                autoComplete="postal-code"
                value={cep}
                onChange={(e) => handleCepChange(e.target.value)}
                onBlur={() => void lookupCep(cep.replace(/\D/g, ""))}
              />
              {loadingCep && (
                <Loader2 className="size-4 animate-spin text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Digite o CEP que preenchemos o endereço automaticamente.
            </p>
          </div>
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
