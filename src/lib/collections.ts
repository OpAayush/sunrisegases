export const PRODUCT_COLLECTIONS = [
  'gases',
  'gas-mixtures',
  'specialty-gases',
  'refrigerants',
  'cryogenic',
  'medical',
  'welding',
  'equipment',
  'fire-safety',
  'balloons',
  'biomass-fuel',
] as const;

export const ROUTED = [
  ...PRODUCT_COLLECTIONS,
  'industries',
] as const;

// Static pages only. Branch pages (/locations/<slug>/) are derived from BUSINESS.branches in the sitemap.
export const STATIC_PAGES = [
  '/',
  '/gases/',
  '/gas-mixtures/',
  '/specialty-gases/',
  '/refrigerants/',
  '/cryogenic/',
  '/medical/',
  '/welding/',
  '/equipment/',
  '/fire-safety/',
  '/balloons/',
  '/biomass-fuel/',
  '/industries/',
  '/about/',
  '/quality-and-safety/', '/privacy-policy/',
  '/contact/',
  '/service-area/',
  '/locations/',
];
