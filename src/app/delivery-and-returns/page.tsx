import type { Metadata } from "next";
import Link from "next/link";
import { GAMEX_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/price";
import { POLICY_PATH, RETURN_DAYS, DELIVERY_DAYS, DISPATCH_TEXT, DELIVERY_RATES, MIN_DELIVERY_PKR } from "@/lib/gamex-commerce";

const description = `GameX delivers across Pakistan in about ${DELIVERY_DAYS} from ${formatPrice(MIN_DELIVERY_PKR)}. Report faulty items within ${RETURN_DAYS} days of delivery. GameX covers return shipping.`;

export const metadata: Metadata = {
  title: "Delivery & Return Policy",
  description,
  alternates: { canonical: POLICY_PATH },
  openGraph: { type: "website", title: "Delivery & Return Policy | GameX Pakistan", description, url: POLICY_PATH, images: ["/icon.png"] },
  twitter: { card: "summary", title: "Delivery & Return Policy | GameX Pakistan", description, images: ["/icon.png"] },
};

export default function DeliveryAndReturnsPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-12 font-sans text-slate-800 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-brand hover:underline">← Back to GameX</Link>
        <h1 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">Delivery &amp; Return Policy</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Shop gaming PCs, components and accessories with GameX Pakistan. Please review the delivery and return terms before confirming your order.
        </p>
        <section className="mt-8 rounded-2xl border border-slate-200 p-5 sm:p-7">
          <h2 className="text-xl font-bold text-slate-900">Delivery across Pakistan</h2>
          <dl className="mt-4 space-y-4 text-sm leading-6">
            <div><dt className="font-bold">Delivery area</dt><dd>All Pakistan.</dd></div>
            <div><dt className="font-bold">Dispatch</dt><dd>{DISPATCH_TEXT}</dd></div>
            <div><dt className="font-bold">Estimated delivery</dt><dd>{DELIVERY_DAYS}. Delivery may vary by location and courier service.</dd></div>
          </dl>
          <h3 className="mt-5 text-base font-bold text-slate-900">Delivery charges</h3>
          <p className="mt-1 text-sm leading-6">
            The minimum delivery charge is {formatPrice(MIN_DELIVERY_PKR)}. The final amount depends on your destination
            and the product. Confirm the delivery charge with GameX before ordering.
          </p>
          <table className="mt-4 w-full text-left text-sm">
            <caption className="sr-only">Maximum delivery charges across Pakistan in PKR</caption>
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th scope="col" className="rounded-l-lg px-3 py-2">Product</th>
                <th scope="col" className="rounded-r-lg px-3 py-2 text-right">Maximum charge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {Object.values(DELIVERY_RATES).map(({ label, max }) => (
                <tr key={label}>
                  <th scope="row" className="px-3 py-2 font-medium">{label}</th>
                  <td className="whitespace-nowrap px-3 py-2 text-right tabular-nums">{formatPrice(max)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            For other monitor sizes, unlisted accessories or orders with several items, contact GameX for a delivery quote.
          </p>
        </section>
        <section id="returns" className="mt-5 rounded-2xl border border-slate-200 p-5 sm:p-7">
          <h2 className="text-xl font-bold text-slate-900">Returns for faulty products within {RETURN_DAYS} days</h2>
          <dl className="mt-4 space-y-4 text-sm leading-6">
            <div><dt className="font-bold">Return window</dt><dd>Contact GameX within {RETURN_DAYS} days of delivery if the product is faulty.</dd></div>
            <div><dt className="font-bold">Eligibility</dt><dd>Only faulty products qualify for a return. We do not accept change-of-mind returns.</dd></div>
            <div><dt className="font-bold">Return delivery charges</dt><dd>GameX pays return shipping for eligible faulty products.</dd></div>
            <div><dt className="font-bold">Product warranty</dt><dd>Warranty periods vary by product and remain separate from the return window. Contact us to confirm coverage before ordering.</dd></div>
          </dl>
          <h3 className="mt-6 text-base font-bold">How to request a return</h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6">
            <li>Send your order details and a description of the fault to <a href={`https://wa.me/${GAMEX_WHATSAPP_NUMBER}`} className="font-semibold text-brand underline">GameX on WhatsApp</a> within the return window.</li>
            <li>GameX will review the issue and provide return instructions.</li>
            <li>Follow the instructions to arrange return delivery.</li>
          </ol>
        </section>
        <p className="mt-6 text-sm leading-6 text-slate-600">
          If you have a question about shipping, returns or warranty, <Link href="/#contact" className="font-semibold text-brand underline">contact GameX</Link> before ordering.
        </p>
      </div>
    </main>
  );
}
