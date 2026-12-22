import type { Category, Product } from "@/services/productApi";

/**
 * Shown when the public catalogue API is down, so the demo stays usable.
 * IDs start at 900001 to stay clear of the API's own, which count up from 1:
 * a saved cart must never turn into different products when the API recovers.
 */
const FIRST_ID = 900001;

const category = (index: number, name: string, image: string): Category => ({
	id: FIRST_ID + index,
	name,
	image: `/samples/${image}.svg`,
});

const clothes = category(0, "Clothes", "shirt");
const electronics = category(1, "Electronics", "headphones");
const furniture = category(2, "Furniture", "armchair");
const home = category(3, "Home", "coffee");

export const sampleCategories: Category[] = [clothes, electronics, furniture, home];

const items: [title: string, price: number, category: Category, image: string, description: string][] = [
	["Cotton Crew T-Shirt", 24, clothes, "shirt", "Midweight organic cotton with a relaxed fit and a ribbed collar."],
	["Wireless Headphones", 129, electronics, "headphones", "Over-ear headphones with noise cancelling and 30 hours of battery life."],
	["Reading Armchair", 340, furniture, "armchair", "A deep seat, a high back and a solid oak frame."],
	["Stoneware Mug", 16, home, "coffee", "Holds 350 ml. Dishwasher and microwave safe."],
	["Field Watch", 95, clothes, "watch", "A clear dial, a canvas strap and water resistance to 50 m."],
	["14-inch Laptop", 1150, electronics, "laptop", "A light aluminium body, 16 GB of memory and a matte display."],
	["Three-Seat Sofa", 890, furniture, "sofa", "Removable, washable covers in a hard-wearing weave."],
	["Hardback Notebook", 14, home, "book-open", "192 dotted pages that lie flat when open."],
	["Round Sunglasses", 58, clothes, "glasses", "Polarised lenses in a lightweight acetate frame."],
	["Smartphone", 699, electronics, "smartphone", "A 6.1-inch display with all-day battery life."],
	["Table Lamp", 72, furniture, "lamp", "Warm, dimmable light with a linen shade."],
	["Herb Growing Kit", 29, home, "sprout", "Basil, parsley and mint, with pots and soil included."],
	["Canvas Backpack", 84, clothes, "backpack", "Holds 22 litres, with a padded laptop sleeve."],
	["Compact Camera", 480, electronics, "camera", "Pocket-sized, with a bright lens and manual controls."],
	["Double Bed Frame", 520, furniture, "bed-double", "Solid pine with a slatted base. No box spring needed."],
	["Folding Umbrella", 22, home, "umbrella", "Opens with one hand and stands up to strong wind."],
];

export const sampleProducts: Product[] = items.map(([title, price, productCategory, image, description], index) => ({
	id: FIRST_ID + index,
	title,
	price,
	description,
	category: productCategory,
	images: [`/samples/${image}.svg`],
}));
