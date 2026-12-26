import { events, families } from "./wedding.ts";
// First colour is the main fabric; subsequent colours describe details or tonal matches.
const inventory: [string, string, string][] = [
  [
    "Forest Green Kanjivaram Silk Saree",
    "Forest Green,Antique Gold",
    "Let the wide border show with a neatly pleated pallu.",
  ],
  ["Sage Green Anarkali", "Sage", "Add pearl drops and low sandals for the afternoon."],
  [
    "Emerald Embroidered Chiffon Saree",
    "Emerald",
    "Try a slim bracelet to balance the embroidery.",
  ],
  ["Olive Sharara Suit", "Olive", "Pin the dupatta at one shoulder to keep your hands free."],
  [
    "Emerald Embroidered Kurta",
    "Emerald,Antique Gold",
    "Choose plain trousers to frame the embroidery.",
  ],
  ["Olive Brocade Nehru Jacket", "Olive", "Keep the kurta underneath simple and light."],
  ["Forest Green Angrakha Kurta", "Forest Green", "Let the crossover neckline stand alone."],
  ["Sage Floral Bandi Set", "Sage", "Wear tan juttis with the soft green print."],
  [
    "Cyan Mirrorwork Lehenga",
    "Cyan,Powder Blue",
    "Drape the pale dupatta loosely over one shoulder.",
  ],
  ["Sky Blue Organza Saree", "Sky Blue", "Try a structured blouse under the sheer organza."],
  ["Aqua Anarkali", "Aqua", "Choose flat embroidered sandals for the carnival."],
  ["Turquoise Silk Sharara", "Turquoise", "Keep the hem just clear of the ground."],
  ["Powder Blue Kurta Set", "Powder Blue,Aqua", "Loop a light stole around your neck."],
  ["Turquoise Indo-Western Jacket", "Turquoise", "Pair with tailored white trousers."],
  ["Sky Blue Nehru Set", "Sky Blue", "Add a small patterned pocket square."],
  ["Cyan Asymmetric Kurta", "Cyan", "Let a slim trouser highlight the uneven hem."],
  [
    "Magenta Embroidered Lehenga",
    "Magenta,Fuchsia,Metallic Accents",
    "Pin your dupatta before the dancing starts.",
  ],
  [
    "Purple Sequinned Lehenga",
    "Purple,Metallic Accents",
    "Pair the sequins with understated studs.",
  ],
  [
    "Royal Blue Mirrorwork Lehenga",
    "Royal Blue,Metallic Accents",
    "Try a sleek bun to show the neckline.",
  ],
  ["Emerald Zari Lehenga", "Emerald,Metallic Accents", "Echo the zari with fine gold bangles."],
  [
    "Royal Blue Jacket and Kurta",
    "Royal Blue,Metallic Accents",
    "Pick a breathable kurta for the dance floor.",
  ],
  ["Emerald Embellished Bandhgala", "Emerald", "Skip a tie and fasten the high collar."],
  [
    "Fuchsia and Magenta Brocade Bandi",
    "Fuchsia,Magenta",
    "Try tonal trousers with the bold brocade.",
  ],
  ["Purple Asymmetric Achkan", "Purple", "Wear simple loafers with the longer cut."],
  [
    "Yellow Silk Saree",
    "Haldi Yellow,Sunshine Yellow",
    "Try jasmine in your hair instead of a necklace.",
  ],
  ["Marigold Floral Lehenga", "Marigold", "Add a fresh flower bracelet."],
  [
    "Mustard Gold-Bordered Anarkali",
    "Mustard,Soft Gold",
    "Wear small gold hoops to match the edging.",
  ],
  ["Saffron Salwar Suit", "Saffron", "Drape the scarf back over both shoulders."],
  [
    "Sunshine Yellow Kurta",
    "Sunshine Yellow,Haldi Yellow",
    "Choose a washable fabric for turmeric.",
  ],
  ["Mustard Nehru Jacket", "Mustard", "Layer over a light cotton kurta."],
  ["Marigold Kurta and Dhoti", "Marigold,Saffron", "Secure the dhoti pleats before the ceremony."],
  ["Soft Gold Silk Waistcoat", "Soft Gold", "Pair with a cheerful yellow kurta."],
  [
    "Red Maharashtrian Nauvari",
    "Traditional Red,Gold",
    "Add green glass bangles to the nine-yard drape.",
  ],
  ["Green Silk Nauvari", "Green,Gold", "Wear a close-fitting thushi above the silk border."],
  ["Saffron Silk Nauvari", "Saffron", "Try a traditional nath and a low bun."],
  ["Ivory Nauvari Saree", "Ivory,Gold", "Contrast the pale silk with green bangles."],
  [
    "Ivory Dhoti Kurta with Saffron Pheta",
    "Ivory,Saffron",
    "Add a pheta if you enjoy wearing one.",
  ],
  ["Silk Kurta and Dhotar", "Blue,Ivory,Gold", "Drape an uparna over the silk kurta."],
  ["Green Kurta and Bandi", "Green", "Try a tonal waistcoat with a plain kurta."],
  ["Red Kurta and Dhotar", "Traditional Red,Ivory", "Keep the dhotar light for the morning."],
  ["Burgundy Brocade Silk Saree", "Burgundy,Wine,Gold", "Frame the brocade with a short necklace."],
  ["Emerald Zari Lehenga", "Emerald,Gold", "Pair with statement earrings and a soft updo."],
  [
    "Royal Blue Banarasi Silk Saree",
    "Royal Blue,Gold",
    "Display the woven pallu over your shoulder.",
  ],
  ["Ivory Threadwork Lehenga", "Ivory", "Add colour with a gemstone necklace."],
  ["Ivory Royal Sherwani", "Ivory,Gold", "Choose a textured stole for subtle contrast."],
  [
    "Royal Blue Asymmetric Sherwani",
    "Royal Blue",
    "Balance the diagonal cut with tapered trousers.",
  ],
  ["Burgundy Sherwani", "Burgundy,Wine,Gold", "Add a simple brooch above the pocket."],
  ["Emerald Bandhgala", "Emerald", "Pair with dark trousers and polished shoes."],
];
export const looks = inventory.map(([name, colours, tip], index) => {
  const event = Math.floor(index / 8);
  return {
    name,
    colours: colours.split(","),
    tip,
    event,
    style: index % 8 < 4 ? "Women" : "Men",
    src: `./looks/${event}-${index % 8}.webp`,
  };
});
export const palette = (event: number) => events[event]?.palette ?? Object.keys(families);
export function matches(event: number, style: string, colour: string) {
  const allowed = event < 0 ? families[colour] : [colour];
  return looks
    .filter((l) => (event < 0 || l.event === event) && (!style || style === l.style))
    .map((l) => ({ ...l, rank: colour ? l.colours.findIndex((c) => allowed.includes(c)) : 0 }))
    .filter((l) => l.rank >= 0)
    .sort((a, b) => a.rank - b.rank);
}
