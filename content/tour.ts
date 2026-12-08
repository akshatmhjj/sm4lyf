/**
 * Live dates, from official and press sources only. Every leg names where its dates come
 * from; if a date moves, change it here and the tour page and map follow.
 *
 * To add a show: add a line to the right leg's `shows` (date as YYYY-MM-DD) and, if the city
 * is new, its coordinates to CITIES. The test checks every city has a place on the map.
 */

export type City = { name: string; country: string; lat: number; lng: number };

export const CITIES: Record<string, City> = {
  // Asia-Pacific
  singapore: { name: "Singapore", country: "SG", lat: 1.35, lng: 103.82 },
  melbourne: { name: "Melbourne", country: "AUS", lat: -37.81, lng: 144.96 },
  sydney: { name: "Sydney", country: "AUS", lat: -33.87, lng: 151.21 },
  brisbane: { name: "Brisbane", country: "AUS", lat: -27.47, lng: 153.03 },
  perth: { name: "Perth", country: "AUS", lat: -31.95, lng: 115.86 },
  // UK & Europe
  manchester: { name: "Manchester", country: "UK", lat: 53.48, lng: -2.24 },
  london: { name: "London", country: "UK", lat: 51.51, lng: -0.13 },
  birmingham: { name: "Birmingham", country: "UK", lat: 52.49, lng: -1.89 },
  dublin: { name: "Dublin", country: "IE", lat: 53.35, lng: -6.26 },
  edinburgh: { name: "Edinburgh", country: "UK", lat: 55.95, lng: -3.19 },
  amsterdam: { name: "Amsterdam", country: "NL", lat: 52.37, lng: 4.9 },
  frankfurt: { name: "Frankfurt", country: "DE", lat: 50.11, lng: 8.68 },
  paris: { name: "Paris", country: "FR", lat: 48.86, lng: 2.35 },
  // North America
  philadelphia: { name: "Philadelphia", country: "PA", lat: 39.95, lng: -75.17 },
  toronto: { name: "Toronto", country: "ON", lat: 43.65, lng: -79.38 },
  vancouver: { name: "Vancouver", country: "BC", lat: 49.28, lng: -123.12 },
  "new-york": { name: "New York", country: "NY", lat: 40.71, lng: -74.01 },
  seattle: { name: "Seattle", country: "WA", lat: 47.61, lng: -122.33 },
  "san-francisco": { name: "San Francisco", country: "CA", lat: 37.77, lng: -122.42 },
  "san-jose": { name: "San Jose", country: "CA", lat: 37.34, lng: -121.89 },
  "los-angeles": { name: "Los Angeles", country: "CA", lat: 34.05, lng: -118.24 },
  chicago: { name: "Chicago", country: "IL", lat: 41.88, lng: -87.63 },
  // India
  jaipur: { name: "Jaipur", country: "IN", lat: 26.91, lng: 75.79 },
  bhopal: { name: "Bhopal", country: "IN", lat: 23.26, lng: 77.41 },
  indore: { name: "Indore", country: "IN", lat: 22.72, lng: 75.86 },
  lucknow: { name: "Lucknow", country: "IN", lat: 26.85, lng: 80.95 },
  chandigarh: { name: "Chandigarh", country: "IN", lat: 30.73, lng: 76.78 },
  dehradun: { name: "Dehradun", country: "IN", lat: 30.32, lng: 78.03 },
  hyderabad: { name: "Hyderabad", country: "IN", lat: 17.39, lng: 78.49 },
  bengaluru: { name: "Bengaluru", country: "IN", lat: 12.97, lng: 77.59 },
  raipur: { name: "Raipur", country: "IN", lat: 21.25, lng: 81.63 },
  nagpur: { name: "Nagpur", country: "IN", lat: 21.15, lng: 79.09 },
  kolkata: { name: "Kolkata", country: "IN", lat: 22.57, lng: 88.36 },
  ahmedabad: { name: "Ahmedabad", country: "IN", lat: 23.02, lng: 72.57 },
  pune: { name: "Pune", country: "IN", lat: 18.52, lng: 73.86 },
  mumbai: { name: "Mumbai", country: "IN", lat: 19.08, lng: 72.88 },
  gurugram: { name: "Delhi NCR", country: "IN", lat: 28.46, lng: 77.03 },
};

export type Show = { date: string; city: keyof typeof CITIES; venue?: string; note?: string };

export type Leg = {
  id: string;
  title: string;
  kicker: string;
  blurb: string;
  map: "world" | "india";
  source: { label: string; url: string };
  shows: Show[];
};

export const LEGS: Leg[] = [
  {
    id: "rolling-loud",
    title: "Rolling Loud India",
    kicker: "Festival",
    blurb: "Day two of the festival's second edition in Mumbai, on a bill with Karan Aujla, Skepta and Schoolboy Q.",
    map: "india",
    source: {
      label: "Rolling Stone India",
      url: "https://rollingstoneindia.com/rolling-loud-india-2026-lineup-metro-boomin-skepta-burna-boy-karan-aujla/",
    },
    shows: [{ date: "2026-12-13", city: "mumbai", note: "Day two" }],
  },
  {
    id: "smx-world",
    title: "SMX World Tour",
    kicker: "10 years of seedhe maut · 2026",
    blurb: "Ten years, taken around the world: Singapore and Australia in April, then the UK, North America and Europe from September.",
    map: "world",
    source: {
      label: "Official tour poster · seedhemaut.com",
      url: "https://www.seedhemaut.com/wp-content/webp-express/webp-images/uploads/2026/06/SMX-World-Tour-New_11zon-1667x2048.jpg.webp",
    },
    shows: [
      { date: "2026-04-01", city: "singapore" },
      { date: "2026-04-03", city: "melbourne" },
      { date: "2026-04-04", city: "sydney" },
      { date: "2026-04-05", city: "brisbane" },
      { date: "2026-04-09", city: "melbourne" },
      { date: "2026-04-11", city: "perth" },
      { date: "2026-09-02", city: "manchester" },
      { date: "2026-09-03", city: "london" },
      { date: "2026-09-05", city: "birmingham" },
      { date: "2026-09-08", city: "dublin" },
      { date: "2026-09-10", city: "philadelphia" },
      { date: "2026-09-12", city: "toronto" },
      { date: "2026-09-14", city: "vancouver" },
      { date: "2026-09-16", city: "new-york" },
      { date: "2026-09-18", city: "seattle" },
      { date: "2026-09-20", city: "san-francisco" },
      { date: "2026-09-21", city: "san-jose" },
      { date: "2026-09-22", city: "los-angeles" },
      { date: "2026-09-24", city: "chicago" },
      { date: "2026-09-27", city: "edinburgh" },
      { date: "2026-09-29", city: "amsterdam" },
      { date: "2026-09-30", city: "frankfurt" },
      { date: "2026-10-01", city: "paris" },
    ],
  },
  {
    id: "smx-india",
    title: "SMX India Tour",
    kicker: "10 years of seedhe maut · 2025",
    blurb: "Fifteen cities, plenty that big tours skip, from Jaipur to a home-ground closer in Delhi NCR. Dates as announced.",
    map: "india",
    source: { label: "Rolling Stone India", url: "https://rollingstoneindia.com/seedhe-maut-smx-tour-dates-tickets-cities/" },
    shows: [
      { date: "2025-11-01", city: "jaipur" },
      { date: "2025-11-07", city: "bhopal" },
      { date: "2025-11-08", city: "indore", venue: "Phoenix Marketcity" },
      { date: "2025-11-09", city: "lucknow", venue: "Phoenix Marketcity" },
      { date: "2025-11-15", city: "chandigarh", venue: "Omaxe" },
      { date: "2025-11-16", city: "dehradun" },
      { date: "2025-11-29", city: "hyderabad" },
      { date: "2025-11-30", city: "bengaluru", venue: "Phoenix Marketcity" },
      { date: "2025-12-06", city: "raipur" },
      { date: "2025-12-07", city: "nagpur" },
      { date: "2025-12-13", city: "kolkata" },
      { date: "2025-12-14", city: "ahmedabad" },
      { date: "2025-12-20", city: "pune" },
      { date: "2025-12-21", city: "mumbai", venue: "Nesco Center" },
      { date: "2025-12-27", city: "gurugram", venue: "Open Gymkhana Grounds" },
    ],
  },
];

export const TICKETS = "https://www.seedhemaut.com";

export function formatShowDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
}
