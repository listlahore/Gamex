import { PackageCheck } from "lucide-react";
import { getStockStatus, STOCK_OPTIONS } from "@/lib/gamex-commerce";
import { getWarranty } from "@/lib/product-warranty";
import { ProductWarrantyFields } from "./ProductWarrantyFields";

export function BuildOfferFields({ specs = [] }: { specs?: readonly string[] }) {
  return (
    <>
      <div className="mt-6">
        <label htmlFor="stockStatus" className="block text-sm font-bold text-brand-deep">
          <PackageCheck aria-hidden="true" className="mr-1.5 inline h-4 w-4 text-brand" />
          Stock Availability <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <select
          id="stockStatus"
          name="stockStatus"
          defaultValue={getStockStatus(specs) ?? ""}
          aria-describedby="stock-help"
          className="mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
        >
          <option value="">Not confirmed — ask GameX</option>
          {Object.keys(STOCK_OPTIONS).map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        <p id="stock-help" className="mt-1.5 text-xs leading-5 text-slate-600">
          Choose the status of the complete PC. This does not change its visibility on the website.
        </p>
      </div>
      <ProductWarrantyFields initial={getWarranty(specs)} />
    </>
  );
}
