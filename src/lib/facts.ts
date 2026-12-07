export const COLLECTION_LABELS: Record<string, string> = {
  gases: 'Industrial gases',
  'gas-mixtures': 'Gas mixtures',
  'specialty-gases': 'Specialty gases',
  refrigerants: 'Refrigerants',
  cryogenic: 'Cryogenic products',
  medical: 'Medical gases & equipment',
  welding: 'Welding & gas cutting',
  equipment: 'Gas equipment',
  'fire-safety': 'Fire safety',
  balloons: 'Advertising balloons',
  'biomass-fuel': 'Biomass fuel',
  industries: 'Industries',
};

export const OPENAI_CATEGORIES: Record<string, string> = {
  gases: 'Industrial > Industrial Gases',
  'gas-mixtures': 'Industrial > Gas Mixtures',
  'specialty-gases': 'Industrial > Specialty Gases',
  refrigerants: 'Industrial > Refrigerants',
  cryogenic: 'Industrial > Cryogenic Products',
  medical: 'Medical > Medical Gases & Equipment',
  welding: 'Industrial > Welding & Cutting Equipment',
  equipment: 'Industrial > Gas Handling Equipment',
  'fire-safety': 'Safety > Fire Safety > Fire Extinguishers',
  balloons: 'Marketing & Events > Advertising Balloons',
  'biomass-fuel': 'Industrial > Biomass Fuel',
};

const pkg = (d: any) => d.packaging?.map((p: any) => `${p.type}: ${p.sizes.join(', ')}`).join('; ');
const titleize = (s: string) => s.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export function buildFacts(c: string, d: any): [string, string][] {
  if (d.keyFacts?.length) return d.keyFacts.map((k: any) => [k.label, k.value]);
  const f: [string, string | undefined][] = [];
  if (c === 'gases') {
    f.push(
      ['Formula', d.formula],
      ['Grades & purity', d.grades?.map((g: any) => `${g.name} ${g.purity}`).join('; ')],
      ['Supply forms', d.supplyForms?.join(', ')],
      ['Packaging', pkg(d)],
      ['Hazard class', d.safety?.hazardClass],
    );
  } else if (c === 'gas-mixtures') {
    f.push(
      ['Composition', d.components?.map((x: any) => `${x.gas} ${x.ratio}`).join(' + ')],
      ['Packaging', pkg(d)],
      ['Hazard class', d.safety?.hazardClass],
    );
  } else if (c === 'specialty-gases') {
    f.push(['Purity', d.purity], ['Certification', d.certification], ['Traceability', d.traceability]);
  } else if (c === 'refrigerants') {
    f.push(
      ['Grade', d.grade],
      ['Ozone depletion potential (ODP)', String(d.odp)],
      ['Global warming potential (GWP)', String(d.gwp)],
      ['Retrofit / compatibility', d.retrofitCompatibility?.join(', ')],
      ['Packaging', pkg(d)],
      ['Hazard class', d.safety?.hazardClass],
    );
  } else if (c === 'cryogenic') {
    f.push(
      ['Boil-off / sublimation', d.sublimationOrBoilOff],
      ['Storage & handling', d.storageAndHandling],
      ['Forms', d.forms?.join(', ')],
      ['Grade', d.grade],
    );
  } else if (c === 'equipment' || c === 'medical' || c === 'welding' || c === 'biomass-fuel') {
    d.specs?.forEach((s: any) => f.push([s.label, s.value]));
    if (d.compatibleWith?.length) f.push(['Compatible with', d.compatibleWith.join(', ')]);
  } else if (c === 'fire-safety') {
    f.push(
      ['Extinguishing agent', d.agentType],
      ['Fire classes', d.fireClassRating?.join(', ')],
      ['Sizes', d.sizes?.join(', ')],
      ['Discharge time', d.dischargeTime],
      ['Inspection / refill', d.refillInterval],
    );
  } else if (c === 'balloons') {
    f.push(
      ['Sizes', d.sizes?.join(', ')],
      ['Helium requirement', d.heliumRequirement],
      ['Customisation', d.customization?.join(', ')],
    );
  } else if (c === 'industries') {
    f.push(['Relevant products', d.relevantProducts?.map(titleize).join(', ')]);
  }
  f.push(
    ['Compliance', 'BIS-certified & CCOE (PESO) approved cylinders; MSDS & test certificates on request'],
    ['Availability', 'Open 24 hours, 7 days a week'],
    ['Delivery', 'Own fleet across Nagpur, MIDC Hingna, Butibori, Kalmeshwar, Kamptee and within 200 km'],
  );
  return f.filter(([, v]) => v && v !== 'undefined') as [string, string][];
}
