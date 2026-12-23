-- Tipos de carroceria e acréscimos de preço por serviço

CREATE TYPE public.vehicle_body_type AS ENUM ('hatch', 'sedan', 'suv', 'pickup', 'caminhonete');

-- Coluna no veículo
ALTER TABLE public.vehicles
  ADD COLUMN IF NOT EXISTS body_type public.vehicle_body_type;

-- Ajustes de preço por tipo no catálogo de serviços
-- Formato JSONB: { "hatch": 0, "sedan": 30, "suv": 80, "pickup": 50, "caminhonete": 120 }
-- Valores = acréscimo em R$ sobre o preço base (price)
ALTER TABLE public.service_catalog
  ADD COLUMN IF NOT EXISTS price_adjustments JSONB NOT NULL DEFAULT '{}'::jsonb;

COMMENT ON COLUMN public.service_catalog.price_adjustments IS
  'Acréscimo (R$) por tipo de carroceria: hatch, sedan, suv, pickup, caminhonete. Ex: {"suv": 80, "pickup": 50, "caminhonete": 120}';

COMMENT ON COLUMN public.vehicles.body_type IS
  'Tipo de carroceria do veículo: hatch, sedan, suv, pickup, caminhonete';
