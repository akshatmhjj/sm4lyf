/**
 * Official merch from MAAL, seedhe maut's own store (maal.seedhemaut.com).
 * Names, prices and stock as listed on the store on 2026-12-09. This site sells nothing:
 * every card links straight to the product on the official store. Photos are the store's own.
 */

export const STORE = "https://maal.seedhemaut.com";
export const LISTED_ON = "9 December 2026";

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

export const merch: MerchItem[] = [
  { handle: "best-in-the-business-tshirt-smts004", name: "Best In The Business T-Shirt", sku: "SMTS-004", drop: "smx", price: 1899, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/BESTINTHEBUSINESST-SHIRT1.webp" },
  { handle: "smx-acid-washed-tour-tshirt-smts008", name: "SMX Acid Washed Tour T-Shirt", sku: "SMTS-008", drop: "smx", price: 1899, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smacidtourtee1_87086f0c-6a6d-4bd2-aca8-7383a69ec882.webp" },
  { handle: "smx-2025-tour-tshirt-smts007", name: "SMX 2025 Tour T-Shirt", sku: "SMTS-007", drop: "smx", price: 1899, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/tourtshirt1.webp" },
  { handle: "limited-edition-invert-tshirt-smts003", name: "Limited Edition Invert T-Shirt", sku: "SMTS-003", drop: "smx", price: 1500, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/inverttee1.webp" },
  { handle: "smx-pattern-polo-shirt-smts006", name: "SMX Pattern Polo Shirt", sku: "SMTS-006", drop: "smx", price: 950, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smpatternpolo1.webp" },
  { handle: "smx-pattern-tshirt-smts005", name: "SMX Pattern T-Shirt", sku: "SMTS-005", drop: "smx", price: 950, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smpatterntee1.webp" },
  { handle: "sxm-pattern-silk-bandana-smbd001", name: "SMX Pattern Silk Bandana", sku: "SMBD-001", drop: "smx", price: 599, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smsilkbandana1.webp" },
  { handle: "smx-limited-edition-mask-snood-smsn002", name: "SMX Limited Edition Mask / Snood", sku: "SMSN-002", drop: "smx", price: 350, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smlimitedmask1.webp" },
  { handle: "nayaab-vinyl-black-smvi003", name: "Nayaab 12\" Vinyl Black Edition", sku: "SMVI-003", drop: "wax", price: 3999, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/nayaabvinylblack1.webp" },
  { handle: "bayaan-vinyl-black-smvi001", name: "Bayaan 12\" Vinyl Black Edition", sku: "SMVI-001", drop: "wax", price: 1999, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/bayaanvinylblack2.webp" },
  { handle: "nayaab-picture-smvi004", name: "Nayaab 12\" Picture Disk Signed Vinyl", sku: "SMVI-004", drop: "wax", price: 5999, soldOut: true, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/nayaabvinyl1.webp" },
  { handle: "bayaan-picture-smvi002", name: "Bayaan 12\" Picture Disk Signed Vinyl", sku: "SMVI-002", drop: "wax", price: 3499, soldOut: true, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/bayaanvinyl1.webp" },
  { handle: "football-sm-smfcf01", name: "SMFC Football", sku: null, drop: "smfc", price: 1500, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/8.png" },
  { handle: "jersey-shorts-smcj03", name: "SMFC Jersey Shorts", sku: null, drop: "smfc", price: 1500, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/7.png" },
  { handle: "sipper-smfcs01", name: "SMFC Sipper", sku: null, drop: "smfc", price: 750, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/5.png" },
  { handle: "iconic-gaming-pad-smgp001", name: "Iconic Gaming Pad - Limited Edition", sku: "SMGP-001", drop: "smfc", price: 599, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/gamepad1_7d5b58f1-a0e0-4d8b-adb0-2bb7556461e2.webp" },
  { handle: "duffle-bag-sm-smfcd001", name: "SMFC Duffle Bag", sku: null, drop: "smfc", price: 500, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/9.png" },
  { handle: "jersey-top-encore-smfcj02", name: "SMFC Jersey Top - Encore", sku: null, drop: "smfc", price: 1999, soldOut: true, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/4.png" },
  { handle: "jersey-top-calm-smfcj01", name: "SMFC Jersey Top - Calm", sku: null, drop: "smfc", price: 1999, soldOut: true, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/2.png" },
  { handle: "danger-11k-volts-tshirt-smts010", name: "Danger 11K Volts T-Shirt", sku: "SMTS-010", drop: "core", price: 1499, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/dangertee1.webp" },
  { handle: "seedhe-maut-logo-tank-smta002", name: "Seedhe Maut Logo Tank", sku: "SMTA-002", drop: "core", price: 1250, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smlogotank1.webp" },
  { handle: "the-minimalist-tshirt-smts002", name: "The Minimalist T-Shirt", sku: "SMTS-002", drop: "core", price: 1250, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/minimalisttee1.webp" },
  { handle: "she-they-maut-crop-top-smcr001", name: "She/They Maut Crop Top", sku: "SMCR-001", drop: "core", price: 1250, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/shetheycroptop1_e7a83cd8-b3bd-4691-8dd5-f35041dfac44.webp" },
  { handle: "seedhe-maut-logo-crop-top-smcr002", name: "Seedhe Maut Logo Crop Top", sku: "SMCR-002", drop: "core", price: 999, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smlogocrop1.webp" },
  { handle: "daily-essential-tshirt-smts001", name: "Daily Essential T-Shirt", sku: "SMTS-001", drop: "core", price: 999, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/dailytee1.webp" },
  { handle: "sm-collectable-1-smcl001", name: "SM Collectable #1", sku: "SMCL-001", drop: "core", price: 999, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smcollectable1.webp" },
  { handle: "killing-it-metal-pin-badge-round-smpb002", name: "Killing It Metal Pin Badge Round", sku: "SMPB-002", drop: "core", price: 499, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/roundpin1.webp" },
  { handle: "killin-it-metal-pin-smpb001", name: "Killin' It Metal Pin Rectangle", sku: "SMPB-001", drop: "core", price: 499, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/killin_itmetalpin1.webp" },
  { handle: "killing-it-mug-smmu001", name: "Killing It X TBSM Tea And Coffee Mug", sku: "SMMU-001", drop: "core", price: 399, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/killin_itmug1.webp" },
  { handle: "seedhe-made-logo-mask-snood-smsn001", name: "Seedhe Made Logo Mask / Snood", sku: "SMSN-001", drop: "core", price: 299, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/smlogomask1.webp" },
  { handle: "tote-bag-smtb-001", name: "Lunchbreak Tote Bag (Limited Edition)", sku: null, drop: "lunch-break", price: 999, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/ToteBag-1.png" },
  { handle: "lunch-box", name: "Lunchbreak Lunch Box (Limited Edition)", sku: null, drop: "lunch-break", price: 799, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/4_85f4ed51-3f00-4005-b75c-f08688cadc03.png" },
  { handle: "into-battle-2025-a2-art-print-smpr001", name: "Into Battle 2025 - A2 Art Print", sku: "SMPR-001", drop: "prints", price: 499, soldOut: false, image: "https://cdn.shopify.com/s/files/1/1005/3537/0021/files/intobattleartprint1.webp" },
];

export const productUrl = (m: MerchItem) => `${STORE}/products/${m.handle}`;
export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;
