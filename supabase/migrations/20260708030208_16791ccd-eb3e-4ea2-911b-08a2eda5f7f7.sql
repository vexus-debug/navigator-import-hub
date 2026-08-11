ALTER TABLE public.ld_settings ADD COLUMN IF NOT EXISTS expense_formula text DEFAULT 'Expense allocation used when calculating staff payment per work done:

1. Material — 30%
2. Logistics — 20%
3. Equipment — 20%
4. Salary — within 20%
5. Bonuses — 5% of total income, shared according to grade levels of staff';