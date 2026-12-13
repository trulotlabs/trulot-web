import type { Metadata } from "next";
import Link from "next/link";
import ScreeningForm from "./ScreeningForm";

const title = "How to Screen a San Diego Lot for ADU Potential Before You Make an Offer";
const description = "Check parcel zoning, permit history, access, grading and utilities before you price ADU potential into a San Diego property offer.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/san-diego-adu-lot-screening" },
  robots: { index: process.env.VERCEL_ENV === "production", follow: true },
};

export default function AduLotScreeningPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-slate-900">
      <Link href="/" className="font-semibold">TruLot</Link>
      <article className="mt-8 space-y-7 leading-relaxed">
        <h1 className="text-4xl font-semibold leading-tight">{title}</h1>
        <p>A lot can look promising on a map and still need expensive site work. Before you price a backyard unit into an offer, verify the parcel, read the permit history and sketch how you would actually build it.</p>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Confirm the parcel and the rules</h2>
          <p>Match the address to its assessor’s parcel number. Check the base zone, overlays and permit summary. Confirm which jurisdiction regulates the property and check current guidance for the type of ADU you’re considering.</p>
          <p className="underline"><a href="https://www.sandiego.gov/development-services/zoning">City zoning and permit portal</a> · <a href="https://www.sandiego.gov/development-services/forms-publications/information-bulletins/400">City ADU guidance</a></p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Read the permit history before counting units</h2>
          <p>City records link 740 and 742 47th St to APN 547-050-16-00. Project PRJ-1087740 describes 12 ADUs in six buildings and shows Inspecting. Six associated combination permits at 742 show Cancelled after a recorded October 2024 issue date. Check the current permit package and any replacement approvals before pricing those units into an offer.</p>
          <p>A separate issued right-of-way project, PRJ-1108177, includes water and sewer work and driveway and sidewalk improvements. Price that scope alongside the buildings.</p>
          <p className="underline"><a href="https://data.sandiego.gov/datasets/development-permits/">City development permit records</a></p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Trace what has to fit on the site</h2>
          <p>Sketch the existing buildings, proposed footprint, walking route, construction access and utility routes. Flag slope, retaining walls, easements, utility capacity and parking implications. Get elevations when slope could change the layout or foundation.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Decide what you can afford to assume</h2>
          <p>Pursue a plausible permit path with a workable layout and room for site work in the budget. Investigate any open question that could change the offer. Pass at the asking price when the deal only works with unverified units or unusually low site costs.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Screen a San Diego property</h2>
          <p>Enter the parcel number and what you’re considering. You can find the APN by searching the <a className="underline" href="https://www.sandiego.gov/development-services/zoning">City zoning and permit portal</a> by address.</p>
          <ScreeningForm />
        </section>
      </article>
    </main>
  );
}
