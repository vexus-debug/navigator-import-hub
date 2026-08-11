
ALTER TABLE public.ld_inventory
  ADD COLUMN IF NOT EXISTS name text,
  ADD COLUMN IF NOT EXISTS min_stock numeric;

-- Backfill from existing values
UPDATE public.ld_inventory SET name = item_name WHERE name IS NULL;
UPDATE public.ld_inventory SET min_stock = reorder_level WHERE min_stock IS NULL;

-- Sync trigger: keep name<->item_name and min_stock<->reorder_level aligned
CREATE OR REPLACE FUNCTION public.sync_ld_inventory_aliases()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.name IS NULL AND NEW.item_name IS NOT NULL THEN NEW.name := NEW.item_name; END IF;
  IF NEW.item_name IS NULL AND NEW.name IS NOT NULL THEN NEW.item_name := NEW.name; END IF;
  IF TG_OP = 'UPDATE' THEN
    IF NEW.name IS DISTINCT FROM OLD.name AND NEW.item_name IS NOT DISTINCT FROM OLD.item_name THEN
      NEW.item_name := NEW.name;
    ELSIF NEW.item_name IS DISTINCT FROM OLD.item_name AND NEW.name IS NOT DISTINCT FROM OLD.name THEN
      NEW.name := NEW.item_name;
    END IF;
    IF NEW.min_stock IS DISTINCT FROM OLD.min_stock AND NEW.reorder_level IS NOT DISTINCT FROM OLD.reorder_level THEN
      NEW.reorder_level := NEW.min_stock;
    ELSIF NEW.reorder_level IS DISTINCT FROM OLD.reorder_level AND NEW.min_stock IS NOT DISTINCT FROM OLD.min_stock THEN
      NEW.min_stock := NEW.reorder_level;
    END IF;
  END IF;
  IF NEW.min_stock IS NULL AND NEW.reorder_level IS NOT NULL THEN NEW.min_stock := NEW.reorder_level; END IF;
  IF NEW.reorder_level IS NULL AND NEW.min_stock IS NOT NULL THEN NEW.reorder_level := NEW.min_stock; END IF;
  RETURN NEW;
END; $$;

DROP TRIGGER IF EXISTS ld_inventory_sync_aliases ON public.ld_inventory;
CREATE TRIGGER ld_inventory_sync_aliases
  BEFORE INSERT OR UPDATE ON public.ld_inventory
  FOR EACH ROW EXECUTE FUNCTION public.sync_ld_inventory_aliases();
