// Prices, copied by hand from Katrina's Housecall Pro online booking page
// (the "Book Online" link) on 2026-12-04. When she changes a price there,
// change it here too. If she later gets a Housecall Pro API key, this file
// can be filled in automatically at build time instead.
export const PRICES_CHECKED = 'December 4, 2026';

export interface PriceItem {
  name: string;
  price: number;
  unit?: string; // e.g. 'per sq ft'; blank means a flat price
  from?: boolean; // true when the price is a starting point
  note?: string;
}

export interface PriceGroup {
  id: string; // anchor on the Prices page
  title: string;
  intro?: string;
  service?: string; // service page slug this group belongs to
  items: PriceItem[];
}

export const PRICE_GROUPS: PriceGroup[] = [
  {
    id: 'carpet',
    title: 'Carpet cleaning',
    service: 'carpet-cleaning',
    intro:
      'Every carpet price includes spot treatment, a deep clean, steam cleaning and deodorizer. No added fees.',
    items: [
      { name: 'Any 2 areas', price: 140 },
      { name: 'Any 3 areas', price: 195 },
      { name: 'Any 4 areas', price: 255 },
      { name: 'Any 5 areas', price: 320 },
      { name: 'Any 6 areas', price: 375 },
      { name: 'Each additional room', price: 75, note: 'up to about 200 sq ft' },
      { name: 'Stairs', price: 75 },
      { name: 'Hallway or landing', price: 35 },
      { name: 'Pet enzyme treatment', price: 40 },
      { name: 'Scotchgard protection', price: 25, unit: 'per room', note: 'rooms up to about 200 sq ft' },
    ],
  },
  {
    id: 'upholstery',
    title: 'Upholstery',
    service: 'upholstery-cleaning',
    items: [
      { name: 'Chair, fully upholstered (recliner or club chair)', price: 70 },
      { name: 'Loveseat or overstuffed chair', price: 100 },
      { name: 'Sofa, straight, 6 to 9 feet', price: 135 },
      { name: 'Sectional, 2 piece', price: 220 },
      { name: 'Sectional, 3 piece', price: 260 },
      { name: 'Ottoman, standard size', price: 30 },
      { name: 'Cushion, single, up to 18 inches', price: 25 },
      { name: 'Dining chair, two cushions', price: 40 },
      { name: 'Loose seat cushion', price: 10 },
      { name: 'Pillow, 10 to 13 inches', price: 10 },
      { name: 'Outdoor cushion', price: 30, from: true, note: 'depends on size' },
    ],
  },
  {
    id: 'mattresses-headboards',
    title: 'Mattresses and headboards',
    service: 'leather-mattress-and-headboard-cleaning',
    items: [
      { name: 'Mattress, twin or full', price: 110 },
      { name: 'Mattress, queen', price: 135 },
      { name: 'Mattress, king', price: 150 },
      { name: 'Headboard', price: 150, from: true, note: 'varies with size' },
    ],
  },
  {
    id: 'rugs',
    title: 'Area rugs',
    service: 'rug-cleaning',
    intro:
      'Nylon, polyester and polypropylene rugs I clean right where they sit. Wool, silk and cotton rugs get pre-treated with WoolSafe products and cleaned with the truck mount, and I prefer to take them to my facility to dry for three days.',
    items: [
      { name: 'Throw rug, 2 x 3, synthetic', price: 25 },
      { name: 'Runner, up to 8 feet', price: 40 },
      { name: '5 x 7, synthetic', price: 50 },
      { name: '8 x 10, synthetic', price: 75 },
      { name: '5 x 7, wool, silk or cotton', price: 125 },
      { name: '8 x 10, wool, silk or cotton', price: 150 },
      { name: '10 x 12, wool, silk or cotton', price: 200 },
    ],
  },
  {
    id: 'tile-floors',
    title: 'Tile, grout and hard floors',
    service: 'tile-and-grout-cleaning',
    intro: 'Grout sealing and showers are extra, on top of the cleaning price. I’ll price a shower when you book.',
    items: [
      // Confirmed $0.75 on 2026-12-04. The booking page also lists an old $0.60 entry.
      { name: 'Tile and grout cleaning', price: 0.75, unit: 'per sq ft' },
      { name: 'Grout or tile sealing', price: 0.35, unit: 'per sq ft', note: 'extra, added to the cleaning' },
      { name: 'Luxury vinyl plank and laminate tile', price: 0.4, unit: 'per sq ft' },
      { name: 'Hardwood, laminate or concrete', price: 0.35, unit: 'per sq ft', from: true, note: 'free estimate' },
      {
        name: 'Lanai floor scrubbing, up to 250 sq ft',
        price: 159.99,
        note: 'includes the screen framing; $0.70 per sq ft beyond 250',
      },
    ],
  },
  {
    id: 'vehicles',
    title: 'RVs and vehicles',
    service: 'rv-and-boat-cleaning',
    items: [
      { name: 'RV carpet', price: 200, from: true, note: 'depends on how much carpet' },
      { name: 'RV upholstery', price: 300, from: true, note: 'depends on how much upholstery' },
      { name: 'Car or truck carpet', price: 150 },
      { name: 'Car or truck upholstery, up to 4 seats', price: 200 },
    ],
  },
];

export const formatPrice = (p: PriceItem) => {
  const n = Number.isInteger(p.price) ? `$${p.price}` : `$${p.price.toFixed(2)}`;
  return `${p.from ? 'From ' : ''}${n}${p.unit ? ` ${p.unit}` : ''}`;
};
