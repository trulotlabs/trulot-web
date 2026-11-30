import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import trulotMark from "@/public/trulot-mark.png";
import { getDevelopmentProject, monarchHillside } from "@/lib/development-projects";
import { canonicalParcelPath } from "@/lib/parcel-slug";

type Props = { params: Promise<{ slug: string }> };
const project = monarchHillside;
const sources = project.sources;

export function generateStaticParams() { return [{ slug: project.slug }]; }
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getDevelopmentProject((await params).slug);
  if (!p) return { title: "Project not found | TruLot", robots: { index: false } };
  return {
    title: `${p.name} — San Diego Development Intelligence | TruLot`,
    description: "Evidence-backed project profile: 249 apartments and 39 townhomes, public permits, development team and financing context on Market Street in San Diego.",
    robots: { index: false, follow: false },
    alternates: { canonical: `/project/san-diego/${p.slug}` },
    openGraph: { title: `${p.name} | TruLot`, description: "288 residential units · Market Street, San Diego · Project intelligence preview", type: "website" },
  };
}

function Evidence({ ids }: { ids: (keyof typeof sources)[] }) {
  return <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#356b58]">{ids.map(id => <a key={id} href={`#source-${id}`} className="underline decoration-[#a2b9ac] underline-offset-2">{sources[id].label.split(" · ")[0]}</a>)}</span>;
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="scroll-mt-6 border-t border-[#d5dcd3] py-8 sm:py-10"><h2 className="mb-5 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>{children}</section>;
}

export default async function DevelopmentProjectPage({ params }: Props) {
  const p = getDevelopmentProject((await params).slug);
  if (!p) notFound();
  const total = p.site.apartments + p.site.townhomes;
  return (
    <main className="min-h-screen bg-[#f3f0e8] text-[#13251f]">
      <header className="border-b border-[#d5dcd3]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-10">
          <Link href="/" className="flex items-center gap-2 text-xs font-bold tracking-[0.25em]"><Image src={trulotMark} alt="" width={22} height={22} />TRULOT</Link>
          <span className="rounded-full border border-[#bccabe] px-3 py-1 text-xs font-medium text-[#52645d]">Development intelligence · Pilot preview</span>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-10">
        <div className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1d6b50]">Project profile / San Diego</p>
            <h1 className="mt-4 text-5xl font-medium leading-[0.97] tracking-[-0.055em] sm:text-7xl">{p.name}</h1>
            <p className="mt-4 text-lg text-[#52645d]">{p.location}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3"><span className="rounded-full bg-[#d6e8d9] px-3 py-1.5 text-sm font-semibold text-[#24533c]">Construction reported in progress</span><span className="text-sm text-[#52645d]">Evidence reviewed {p.reviewed}</span></div>
            <p className="mt-6 max-w-xl leading-7 text-[#52645d]">A mixed-income residential development spanning the hillside near Euclid Avenue Station. The City’s 2024 entitlement notice describes two components: Monarch Hillside apartments and Market Street Residences.</p>
            <Evidence ids={["city", "apartments", "townhomes"]} />
            <div className="mt-6 flex flex-wrap gap-3"><a className="rounded bg-[#1d6b50] px-4 py-3 text-sm font-semibold text-white" href={sources.architect.url}>See architect’s renderings ↗</a><a className="rounded border border-[#a6b8ab] px-4 py-3 text-sm font-semibold" href="https://www.google.com/maps/search/?api=1&query=4744%20Market%20St%20San%20Diego%20CA">View site on map ↗</a></div>
          </div>
          <div className="self-start rounded-xl bg-[#132e25] p-6 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a9cbb9]">Combined project scope</p>
            <p className="mt-3 text-7xl font-medium tracking-[-0.06em]">{total}</p>
            <p className="text-sm text-[#d0dfd4]">residential units described in City notice</p>
            <div className="mt-7 flex h-3 overflow-hidden rounded-full" aria-hidden="true"><div className="bg-[#9bc7aa]" style={{width: `${p.site.apartments / total * 100}%`}}/><div className="flex-1 bg-[#e7c68a]"/></div>
            <div className="mt-4 grid grid-cols-2 gap-4"><div><p className="text-3xl font-semibold">{p.site.apartments}</p><p className="text-sm text-[#c5d8cc]">Apartments · 5 buildings</p></div><div><p className="text-3xl font-semibold">{p.site.townhomes}</p><p className="text-sm text-[#c5d8cc]">Townhomes · 6 buildings</p></div></div>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/20 pt-5"><div><p className="text-2xl font-medium">{p.site.acres}</p><p className="text-xs text-[#c5d8cc]">Acres · combined site</p></div><div><p className="text-2xl font-medium">2028</p><p className="text-xs text-[#c5d8cc]">Reported apartment target</p></div></div>
            <p className="mt-5 text-xs leading-5 text-[#c5d8cc]">Scope: City notice dated July 11, 2024. Completion: BuildSD estimate; not a verified construction schedule.</p>
          </div>
        </div>

        <nav aria-label="Project sections" className="mb-2 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#d5dcd3] py-4 text-sm font-medium text-[#356b58]">{[["scope","Scope"],["timeline","Timeline"],["team","Team"],["capital","Financing"],["parcels","Site & records"],["sources","Sources"]].map(([id,label]) => <a key={id} href={`#${id}`} className="hover:underline">{label}</a>)}</nav>
        <Section id="scope" title="What is being built">
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-lg border border-[#d5dcd3] bg-white/60 p-6"><p className="text-xs uppercase tracking-widest text-[#52645d]">Eastern component</p><h3 className="mt-2 text-xl font-semibold">Monarch Hillside Apartments</h3><p className="mt-3 leading-7 text-[#52645d]">249 apartments in five buildings; construction permit describes four- and five-story buildings, basement parking, a rooftop deck, leasing and recreation space, EV charging and outdoor amenities. Pool covered by a separate permit.</p><Evidence ids={["city","permits","architect"]}/></article>
            <article className="rounded-lg border border-[#d5dcd3] bg-white/60 p-6"><p className="text-xs uppercase tracking-widest text-[#52645d]">Western component</p><h3 className="mt-2 text-xl font-semibold">Market Street Residences</h3><p className="mt-3 leading-7 text-[#52645d]">39 homes across six two- and three-story buildings. BuildSD reported townhome construction underway in July 2026. Completion date and tenure not confirmed.</p><Evidence ids={["city","townhomes"]}/></article>
          </div>
        </Section>
        <Section id="timeline" title="Project timeline">
          <ol className="space-y-4 border-l-2 border-[#b8cdbd] pl-6">{[
            ["July 11, 2024", "Revised entitlement notice", "Process Two neighborhood development permit and public service easement vacation application.", ["city"]],
            ["July 15, 2024", "Planning group recommendation", "Recommendation for approval; not a final City decision.", ["planning"]],
            ["September 9, 2025", "Bond financing closing reported", "CalHFA lists the financing commitment as closed.", ["calhfa"]],
            ["September 25, 2025", "Building permit issued", `${p.buildingPermit} · ${p.construction} · TruLot permit record.`, ["permits"]],
            ["February–July 2026", "Construction reported", "Independent reporting describes the apartments and townhomes under construction; current inspections not independently refreshed.", ["apartments", "townhomes"]],
          ].map(([date,title,body,ids]) => <li key={String(date)} className="relative"><span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-[#f3f0e8] bg-[#1d6b50]"/><p className="text-xs font-semibold uppercase tracking-wide text-[#52645d]">{String(date)}</p><h3 className="mt-1 font-semibold">{String(title)}</h3><p className="mt-1 text-sm leading-6 text-[#52645d]">{String(body)}</p><Evidence ids={ids as (keyof typeof sources)[]}/></li>)}</ol>
        </Section>
        <Section id="team" title="Development team">
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">{[
            ["Developer", "Monarch Group / Klein Financial Corporation", ["cdlac","contractor"]],
            ["Apartment architect", "AO Architects", ["architect"]],
            ["Apartment general contractor", "Next Phase Construction, Inc.", ["contractor"]],
            ["Townhome architect", "GLO Architecture", ["townhomes"]],
            ["Entitlement applicant", "Atlantis Group Land Use Consultants", ["city"]],
          ].map(([label,value,ids]) => <div key={String(label)}><dt className="text-xs uppercase tracking-wide text-[#52645d]">{String(label)}</dt><dd className="mt-1 font-semibold">{String(value)}<Evidence ids={ids as (keyof typeof sources)[]}/></dd></div>)}</dl>
          <p className="mt-6 rounded border border-[#d5dcd3] bg-white/50 p-4 text-sm leading-6 text-[#52645d]">Contractor diligence: work packages, procurement contacts, open bid opportunities, and subcontract award status are not verified. No active bid solicitation is implied.</p>
        </Section>
        <Section id="capital" title="Financing & affordability">
          <div className="grid gap-4 sm:grid-cols-2"><article className="rounded-lg border border-[#d5dcd3] bg-white/60 p-5"><p className="text-3xl font-medium">$58.5M</p><p className="mt-2 text-sm leading-6 text-[#52645d]">CalHFA reported $13.5M in tax-exempt loan commitment and $45M in recycled bonds, closing September 9, 2025. This is not total development cost or the complete capital stack.</p><Evidence ids={["calhfa"]}/></article><article className="rounded-lg border border-[#d5dcd3] bg-white/60 p-5"><p className="text-3xl font-medium">50 restricted units</p><p className="mt-2 text-sm leading-6 text-[#52645d]">CDLAC reviewed an affordable component of 51 units, including one unrestricted manager unit. The cited allocation targeted 30% and 50% AMI. It does not establish the full project’s current restricted-unit count.</p><Evidence ids={["cdlac"]}/></article></div>
          <p className="mt-5 text-sm leading-6 text-[#52645d]">Unknown: current rents, lease-up schedule, total project budget, equity contributions and other debt. No underwriting or loan recommendation is provided.</p>
        </Section>
        <Section id="parcels" title="Site & public records">
          <p className="leading-7 text-[#52645d]">The City notice identifies an 8.23-acre project site at the following six addresses. Addresses are not assumed to correspond one-to-one with tax parcels.</p>
          <div className="mt-4 flex flex-wrap gap-2">{p.addresses.map(a => <span key={a} className="rounded border border-[#c9d3c9] bg-white/50 px-3 py-2 text-sm">{a} Market St</span>)}</div>
          <div className="mt-6 rounded-lg border border-[#d5dcd3] bg-white/60 p-5"><p className="text-xs uppercase tracking-wide text-[#52645d]">Verified TruLot parcel linkage</p><Link className="mt-2 inline-block font-semibold text-[#1d6b50] underline" href={canonicalParcelPath(p.linkedParcel.apn,p.linkedParcel.address)}>4744 Market St · APN 547-090-03-00 ↗</Link><p className="mt-2 text-sm text-[#52645d]">{p.linkedParcel.acres} acres in TruLot’s April 2026 parcel snapshot. Remaining parcel IDs and full site geometry require verification.</p></div>
          <div className="mt-5 rounded-lg border border-[#decba3] bg-[#fff6e2] p-5 text-sm leading-6 text-[#604c27]"><p className="font-semibold">Zoning discrepancy · unresolved</p><p className="mt-2">City’s 2024 entitlement notice identifies the combined site as CC-3-6. TruLot’s April 2026 mapped parcel record returned RM-1-1 for the linked APN. Current official zoning and parcel coverage require reconciliation; no zoning or capacity determination is made here.</p><Evidence ids={["city"]}/></div>
          <p className="mt-5 text-sm text-[#52645d]">Entitlement: <strong>{p.entitlement}</strong> · Construction: <strong>{p.construction}</strong> · Building permit: <strong>{p.buildingPermit}</strong></p>
          <Evidence ids={["city","permits"]}/>
        </Section>
        <Section id="sources" title="Evidence & limitations">
          <p className="mb-5 max-w-3xl leading-7 text-[#52645d]">This is a curated public-record preview, not a live inspection feed. Recorded information, third-party reports and unresolved gaps are identified above. No project boundaries, current permit standing or final approval terms are inferred from incomplete records.</p>
          <ul className="divide-y divide-[#d5dcd3] rounded-lg border border-[#d5dcd3] bg-white/50 px-5">{Object.entries(sources).map(([id,s]) => <li id={`source-${id}`} key={id} className="scroll-mt-6 py-4"><a className="font-medium text-[#1d6b50] underline underline-offset-2" href={s.url}>{s.label} ↗</a><p className="mt-1 text-xs text-[#52645d]">{s.date}</p></li>)}</ul>
        </Section>
        <footer className="border-t border-[#d5dcd3] pt-6 text-sm leading-6 text-[#52645d]">TruLot · Development intelligence preview · Evidence reviewed {p.reviewed}. <a href="mailto:hello@trulot.com?subject=Monarch%20Hillside%20project%20feedback" className="text-[#1d6b50] underline">Send feedback or corrections</a>.</footer>
      </div>
    </main>
  );
}
