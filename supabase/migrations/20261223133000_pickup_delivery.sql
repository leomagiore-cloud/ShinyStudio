-- Leva e traz: cliente pede no agendamento online para o estúdio buscar
-- e entregar o carro no endereço informado. O dono vê o pedido na agenda,
-- nas notificações e na O.S. (badge "Leva e traz" + endereço).
--
-- Rodar no SQL Editor do Supabase ANTES do deploy (o código tem fallback
-- via observações, mas as colunas são a fonte oficial).

-- Agendamento (origem do pedido, criado pelo agendamento público)
ALTER TABLE public.appointments
  ADD COLUMN IF NOT EXISTS pickup_delivery BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS pickup_address TEXT,
  ADD COLUMN IF NOT EXISTS pickup_notes TEXT;

-- Ordem de serviço (criada ao confirmar o agendamento; quem executa
-- precisa saber que é para buscar/entregar e onde)
ALTER TABLE public.service_orders
  ADD COLUMN IF NOT EXISTS pickup_delivery BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS pickup_address TEXT,
  ADD COLUMN IF NOT EXISTS pickup_notes TEXT;

-- Se pediu leva e traz, o endereço é obrigatório
ALTER TABLE public.appointments
  DROP CONSTRAINT IF EXISTS appointments_pickup_address_required;
ALTER TABLE public.appointments
  ADD CONSTRAINT appointments_pickup_address_required
  CHECK (NOT pickup_delivery OR (pickup_address IS NOT NULL AND btrim(pickup_address) <> ''));

ALTER TABLE public.service_orders
  DROP CONSTRAINT IF EXISTS service_orders_pickup_address_required;
ALTER TABLE public.service_orders
  ADD CONSTRAINT service_orders_pickup_address_required
  CHECK (NOT pickup_delivery OR (pickup_address IS NOT NULL AND btrim(pickup_address) <> ''));

COMMENT ON COLUMN public.appointments.pickup_delivery IS
  'Cliente pediu o sistema de leva e traz (buscar e entregar o carro)';
COMMENT ON COLUMN public.appointments.pickup_address IS
  'Endereço para buscar/entregar o carro (obrigatório se pickup_delivery)';
COMMENT ON COLUMN public.appointments.pickup_notes IS
  'Complemento/referência do endereço do leva e traz';
COMMENT ON COLUMN public.service_orders.pickup_delivery IS
  'Cliente pediu o sistema de leva e traz (buscar e entregar o carro)';
COMMENT ON COLUMN public.service_orders.pickup_address IS
  'Endereço para buscar/entregar o carro (obrigatório se pickup_delivery)';
COMMENT ON COLUMN public.service_orders.pickup_notes IS
  'Complemento/referência do endereço do leva e traz';
