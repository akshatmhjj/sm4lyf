/**
 * Official merch from MAAL, seedhe maut's own store (maal.seedhemaut.com).
 * Names, prices and stock as listed on the store on the date in merch.json. This site sells nothing:
 * every card links straight to the product on the official store. Photos are the store's own.
 */
import data from "./merch.json";

export const STORE = "https://maal.seedhemaut.com";
export const LISTED_ON = data.listedOn;

export const DROPS = [
  { id: "smx", label: "SMX", blurb: "Ten years of seedhe maut: the tour tees, pattern pieces and masks." },
  { id: "wax", label: "Vinyl", blurb: "Bayaan and Nayaab on 12-inch, including signed picture disks." },
  { id: "smfc", label: "SMFC", blurb: "The seedhe maut football club line: jerseys, shorts, the ball and kit." },
  { id: "core", label: "Core", blurb: "The everyday stuff: logo tees, tanks, crops, pins, the mug." },
  { id: "lunch-break", label: "Lunch Break", blurb: "Limited-edition pieces for the Lunch Break mixtape." },
  { id: "prints", label: "Prints", blurb: "Art prints for the wall." },
] as const;

export type DropId = (typeof DROPS)[number]["id"];

export type MerchItem = {
  handle: string;
  name: string;
  /** The store's own product code, e.g. SMTS-004. */
  sku: string | null;
  drop: DropId;
  /** Indian rupees, as listed. */
  price: number;
  soldOut: boolean;
  image: string;
};

/** The pieces themselves live in merch.json, refreshed from the store with `npm run merch`. */
export const merch: MerchItem[] = data.items as MerchItem[];

export const productUrl = (m: MerchItem) => `${STORE}/products/${m.handle}`;
export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;
