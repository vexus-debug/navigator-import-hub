ALTER TABLE public.ld_settings ADD COLUMN IF NOT EXISTS sharing_formula text;
UPDATE public.ld_settings SET sharing_formula = COALESCE(sharing_formula, $$The sharing formula is shared according to stages of work.

1. Wax Pattern: ₦600 – ₦1000 per unit (depending on grade level of staff)
2. Metal Trimming: ₦600 – ₦1000 per unit (depending on grade level)
3. Porcelain Building: ₦1500 – ₦2000 per unit (depending on grade level)
4. Denture: 20% of the total cost
5. Orthodontic Appliance: 20% of the total cost

Grade levels of staff:
- OL: ₦600 / ₦1500
- SL: ₦700 / ₦1500
- PL: ₦800 / ₦1600
- CL: ₦900 / ₦1700
- AL: ₦1000 / ₦2000

Repeat attracts a fine of 25%.$$);