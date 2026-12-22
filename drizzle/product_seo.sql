-- Apply before deploying the SEO editor. Existing products use automatic defaults.
CREATE TABLE IF NOT EXISTS product_seo (
  product_id varchar(100) PRIMARY KEY REFERENCES products(id) ON DELETE CASCADE,
  settings jsonb NOT NULL
);
