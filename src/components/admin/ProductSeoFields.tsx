import type { ProductSeo } from "@/lib/product-seo";

export function ProductSeoFields({ seo, slug }: { seo?: ProductSeo; slug?: string | null }) {
  const style = "mt-1 block w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-normal text-slate-900";
  return (
    <fieldset className="mt-7 space-y-4 rounded-xl border border-brand/20 bg-slate-50 p-5 text-sm font-semibold text-slate-900">
      <legend className="px-2 text-lg font-bold">SEO Settings</legend>
      <p className="font-normal text-slate-600">Optional. Leave title, description and image text blank for automatic values.</p>
      <label className="block">SEO Title
        <input className={style} name="seoTitle" maxLength={150} defaultValue={seo?.title} placeholder="Product name Price in Pakistan | GameX" />
      </label>
      <label className="block">Meta Description
        <textarea className={style} rows={3} name="seoDescription" maxLength={320} defaultValue={seo?.description} placeholder="Auto from product details, price and availability" />
      </label>
      <label className="flex items-center gap-2 font-normal">
        <input type="checkbox" name="seoExcerpt" defaultChecked={seo?.useExcerpt} />
        Use the product description as the automatic excerpt when Meta Description is blank.
      </label>
      <label className="block">URL Slug
        <span className="block font-normal text-slate-600">gamex.pk/product/</span>
        <input className={style} name="seoSlug" maxLength={120} defaultValue={slug ?? ""} placeholder="product-name" />
        <span className="font-normal text-slate-600">{slug ? "Blank keeps the current URL. Previous links redirect automatically." : "Blank generates a URL from the name."} Use only letters, numbers and hyphens.</span>
      </label>
      <label className="block">Focus Keyword
        <input className={style} name="seoFocus" maxLength={150} defaultValue={seo?.focusKeyword} placeholder="Main search phrase" />
      </label>
      <label className="block">Product Tags
        <input className={style} name="seoTags" maxLength={500} defaultValue={seo?.tags.join(", ")} placeholder="Gaming case, Micro ATX, Airflow" />
      </label>
      <label className="block">Cover Image ALT Text
        <input className={style} name="coverAlt" maxLength={250} defaultValue={seo?.coverAlt} placeholder="Describe the product and visible details" />
      </label>
    </fieldset>
  );
}
