/**
 * Central site configuration — single source of truth.
 *
 * Planned domain (NOT yet purchased or verified): swimtimeconvertertool.com
 * Do NOT set SITE_URL to the planned domain or flip PRODUCTION_DOMAIN_VERIFIED
 * to true until ownership and DNS/HTTPS verification are complete.
 */
export const SITE_NAME = 'Swim Time Converter';
export const PLANNED_DOMAIN = 'swimtimeconvertertool.com';
export const PRODUCTION_DOMAIN_VERIFIED = false;
export const SITE_URL = 'https://swimtimeconverter.example';
export const SITE_DESCRIPTION =
  'Convert swimming times between SCY, SCM and LCM with our swim time converter. Compare pool performances, course differences and standard formulas.';

/** Set to a real monitored inbox before publishing. Leave empty if unconfigured. */
export const CONTACT_EMAIL = '';

export const HEADER_NAV = [
  { label: 'Calculator', href: '/#calculator' },
  { label: 'Courses', href: '/swimming-courses/' },
  { label: 'Methodology', href: '/methodology/' },
  { label: 'FAQ', href: '/#faq' },
] as const;

export const FOOTER_EXPLORE_NAV = [
  { label: 'Calculator', href: '/#calculator' },
  { label: 'Swimming Courses', href: '/swimming-courses/' },
  { label: 'How It Works', href: '/how-it-works/' },
  { label: 'Methodology', href: '/methodology/' },
] as const;

export const FOOTER_INFO_NAV = [
  { label: 'About', href: '/about/' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions/' },
] as const;

/** All canonical, public, indexable routes for sitemap.xml. Excludes 404. */
export const SITEMAP_PATHS = [
  '/',
  '/about/',
  '/how-it-works/',
  '/swimming-courses/',
  '/methodology/',
  '/contact/',
  '/privacy-policy/',
  '/terms-and-conditions/',
] as const;
