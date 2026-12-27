-- Existing public Used products that had no warranty on 27 December 2026.
-- These versions predate the last delivery policy update (the sitemap floor).
-- A later edit, including clearing the warranty, must never be overwritten.
UPDATE products AS p
SET specs = array_append(p.specs, 'Warranty: 15 Days GameX Warranty'::text),
    updated_at = now()
FROM (VALUES
  ('ddr4-16gb-3200mhz-446daa2c', 'ddr4-16gb-3200mhz'),
  ('256gb-nvme-c1672fc5', '256gb-nvme'),
  ('ddr4-4gb-2133-2400-2666-a35c79f8', 'ddr4-4gb-2133-2400-2666'),
  ('512gb-nvme-gen-4-7609e967', '512gb-nvme-gen-4'),
  ('ddr4-8gb-3200mhz-c24a6b52', 'ddr4-8gb-3200mhz'),
  ('ddr4-8gb-2133-2400-2666-2646e074', 'ddr4-8gb-2133-2400-2666'),
  ('ryzen-5-2600x-cc624949', 'ryzen-5-2600x'),
  ('ryzen-5-3600-67d6069b', 'ryzen-5-3600'),
  ('ryzen-5-5600-42eba004', 'ryzen-5-5600'),
  ('ryzen-5-5600x-db59f3b2', 'ryzen-5-5600x'),
  ('ryzen-9-3900x-1925ebb7', 'ryzen-9-3900x'),
  ('asus-b450m-dragon-34f71485', 'asus-b450m-dragon'),
  ('asus-prime-a320m-k-22d5cea3', 'asus-prime-a320m-k'),
  ('asus-rog-strix-x870-a-gaming-wifi-c8d89480', 'asus-rog-strix-x870-a-gaming-wifi'),
  ('tuf-b450m-pro-gaming-ca537eca', 'tuf-b450m-pro-gaming'),
  ('ddr4-16gb-2400-2666-b99b9566', 'ddr4-16gb-2400-2666'),
  ('radeon-rx-7700-xt-gaming-oc-12g-5e8a008b', 'radeon-rx-7700-xt-gaming-oc-12g'),
  ('gigabyte-radeon-rx-7800-xt-gaming-oc-16g-4106b9da', 'gigabyte-radeon-rx-7800-xt-gaming-oc-16g'),
  ('geforce-rtx-3070-gaming-oc-8g-ea855d32', 'geforce-rtxtm-3070-gaming-oc-8g'),
  ('geforce-rtx-3070-ti-gaming-oc-8g-96237168', 'geforce-rtxtm-3070-ti-gaming-oc-8g'),
  ('geforce-rtx-3080-gaming-oc-10g-c4c5d62f', 'geforce-rtxtm-3080-gaming-oc-10g'),
  ('geforce-rtx-4060-ti-gaming-oc-16g-183886e5', 'geforce-rtx-4060-ti-gaming-oc-16g'),
  ('geforce-rtx-4070-gaming-oc-12g-8dc00777', 'geforce-rtx-4070-gaming-oc-12g'),
  ('geforce-rtx-4070-ti-super-gaming-oc-16g-9dd98a0a', 'geforce-rtx-4070-ti-super-gaming-oc-16g'),
  ('h110-6th-gen-c520ba34', 'h110-6th-gen'),
  ('core-i5-6th-32b1071f', 'core-i5-6th'),
  ('msi-a320m-pro-m2-c5097e80', 'msi-a320m-pro-m2'),
  ('msi-b450-tomahawk-76e25c71', 'msi-b450-tomahawk'),
  ('msi-b450m-bazooka-plus-b6daca49', 'msi-b450m-bazooka-plus'),
  ('radeon-rx-9070-xt-gaming-oc-16g-a77cfef5', 'radeon-rx-9070-xt-gaming-oc-16g'),
  ('ryzen-5-2600-76f56e6d', 'ryzen-5-2600'),
  ('gigabyte-b450m-ds3h-5ac02a63', 'gigabyte-b450m-ds3h'),
  ('b450m-msi-mortar-85656ba7', 'b450m-msi-mortar'),
  ('rtx-3060ti-gigabyte-trio-8c220174', 'rtx-3060ti-gigabyte-trio'),
  ('msi-rtx-2060-ventus-6g-oc-860308ac', 'msi-rtx-2060-ventus-6g-oc'),
  ('asus-dual-oc-rtx-3060-a9a7c9a8', 'asus-dual-oc-rtx-3060'),
  ('gtx-1660-super-ti-gigabyte-trio-96893de0', 'gtx-1660-super-ti-gigabyte-trio'),
  ('gtx-1660-super-ti-msi-gaming-x-e628aec6', 'gtx-1660-super-ti-msi-gaming-x'),
  ('heheh-4471e88c', 'gigabyte-gtx-1660-ti'),
  ('gigabyte-rtx-2060-gaming-oc-f23d72e1', 'gigabyte-rtx-2060-gaming-oc'),
  ('msi-geforce-rtx-3060-gaming-x-917dba85', 'msi-geforce-rtx-3060-gaming-x'),
  ('msi-rtx-2060-gaming-x-9834d995', 'msi-rtx-2060-gaming-x'),
  ('msi-rtx-2070-gaming-x-d93b6371', 'msi-rtx-2070-gaming-x'),
  ('msi-rtx-2070-ventus-ac416a83', 'msi-rtx-2070-ventus'),
  ('msi-1660-super-ti-ventus-oc-65b76886', 'msi-1660-super-ti-ventus-oc')
) AS confirmed(id, slug)
WHERE p.id = confirmed.id
  AND p.slug = confirmed.slug
  AND p.is_visible
  AND lower(btrim(p.tag)) = 'used'
  AND p.updated_at < TIMESTAMPTZ '2026-12-26T19:40:00.001Z'
  AND NOT EXISTS (
    SELECT 1 FROM unnest(p.specs) AS spec(line)
    WHERE line ~* '^[[:space:]]*warranty[[:space:]]*:'
  );
