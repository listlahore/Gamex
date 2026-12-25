-- Owner-confirmed on 25 December 2026. Only update the exact versions seen
-- with no availability. Updating updated_at makes the operation single-use.
UPDATE custom_builds AS b
SET specs = array_append(b.specs, 'Availability: In stock'::text),
    updated_at = now()
FROM (VALUES
  ('pre-build-1-f4414b7c', 'gaming-pc-4', TIMESTAMPTZ '2026-12-22T13:13:26.205Z'),
  ('pre-build-1-21b760fd', 'gaming-pc-3', TIMESTAMPTZ '2026-12-22T13:09:10.171Z'),
  ('heheh-7d8aa992', 'gaming-pc-2', TIMESTAMPTZ '2026-12-22T13:12:24.425Z'),
  ('build-1-f35cd058', 'gaming-pc', TIMESTAMPTZ '2026-12-22T13:11:30.814Z')
) AS confirmed(id, slug, seen_at)
WHERE b.id = confirmed.id
  AND b.slug = confirmed.slug
  AND b.is_visible
  AND date_trunc('milliseconds', b.updated_at) = confirmed.seen_at
  AND NOT EXISTS (
    SELECT 1 FROM unnest(b.specs) AS spec(line)
    WHERE line ~* '^[[:space:]]*availability[[:space:]]*:'
  );
