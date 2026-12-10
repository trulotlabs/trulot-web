// Curated project evidence, separate from parcel entitlement/capacity calculations.
// A future project registry may replace this pilot without changing the route.
export const monarchHillside = {
  slug: "monarch-hillside",
  name: "Monarch Hillside",
  subtitle: "Monarch Hillside & Market Street Residences",
  location: "Market Street · Chollas View · San Diego, CA",
  reviewed: "November 30, 2026",
  addresses: [4730, 4744, 4838, 4844, 4850, 4858],
  linkedParcel: { apn: "5470900300", address: "4744 Market St", acres: "5.079" },
  site: { acres: 8.23, apartments: 249, townhomes: 39 },
  entitlement: "PRJ-1114217",
  construction: "PRJ-1128697",
  buildingPermit: "PMT-3330966",
  sources: {
    city: { label: "City of San Diego · Revised Notice of Future Decision", date: "July 11, 2024", url: "https://docs.sandiego.gov/citybulletin_publicnotices/LandUseAndDevelopment/PN%201300%20PRJ%201114217%20NFD%207-11-2024%204730%20Market%20St%20Revised.pdf.pdf" },
    planning: { label: "Chollas Valley Community Planning Group · Annual report", date: "2024–2025", url: "https://www.sandiego.gov/sites/default/files/2025-04/annual-report-cvcpg-2024-2025.pdf" },
    permits: { label: "City of San Diego · Public permit lookup", date: "TruLot permit snapshot: April 26, 2026", url: "https://opendsd.sandiego.gov/web/approvals/" },
    architect: { label: "AO · Monarch Hillside architectural project", date: "Reviewed November 30, 2026", url: "https://www.aoarchitects.com/project/monarch-hillside/" },
    contractor: { label: "Next Phase Construction · Project announcement", date: "Reviewed November 30, 2026", url: "https://www.linkedin.com/posts/next-phase-construction_multifamily-sandiego-construction-activity-7399210571423752192-XwAR" },
    apartments: { label: "BuildSD · Monarch Hillside", date: "February 20, 2026", url: "https://buildsd.org/projects/monarch-hillside" },
    townhomes: { label: "BuildSD · Market Street Townhomes", date: "July 2, 2026", url: "https://buildsd.org/projects/market-street-townhomes" },
    cdlac: { label: "California Debt Limit Allocation Committee · Staff report", date: "December 11, 2024", url: "https://www.treasurer.ca.gov/cdlac/meeting/2024/1211/ebinder.pdf" },
    calhfa: { label: "CalHFA · Multifamily loan commitments", date: "December 11, 2025", url: "https://www.calhfa.ca.gov/about/events/board-meetings/books/2025/20251211/20251211-package-board.pdf" },
  },
} as const;

export function getDevelopmentProject(slug: string) {
  return slug === monarchHillside.slug ? monarchHillside : null;
}

export function getProjectForParcel(apn: string) {
  return apn.replace(/\D/g, "") === monarchHillside.linkedParcel.apn ? monarchHillside : null;
}
