export type Shape = "shirt" | "tee" | "dress" | "blazer" | "trousers" | "agbada";
export type Grade = "Pristine" | "Excellent" | "Very good";
export type Rail = "Work" | "Weekend" | "Occasion" | "Outerwear" | "Native" | "Accessories";

export type Piece = {
  id: string;
  name: string;
  rail: Rail;
  price: number;
  retail: number; // estimated new price, illustrative
  grade: Grade;
  note: string;
  size: string;
  measure: string;
  fabric: string;
  shape: Shape;
  color: string;
};

export const RAILS: Rail[] = ["Work", "Weekend", "Occasion", "Outerwear", "Native", "Accessories"];

export const PIECES: Piece[] = [
  { id: "X-0412", name: "Linen shirt, sky blue", rail: "Work", price: 4500, retail: 32000, grade: "Excellent", note: "Faint wear at the cuff, barely visible. Otherwise as new.", size: "M", measure: "Chest 104 cm · Length 74 cm", fabric: "100% linen", shape: "shirt", color: "#BFD4E6" },
  { id: "X-0877", name: "Wrap dress, ankara print", rail: "Occasion", price: 6000, retail: 45000, grade: "Pristine", note: "Worn once. Colours bright, seams perfect.", size: "S", measure: "Bust 88 cm · Length 118 cm", fabric: "Cotton wax print", shape: "dress", color: "#C8553D" },
  { id: "X-0233", name: "Tailored blazer, charcoal", rail: "Work", price: 12000, retail: 95000, grade: "Excellent", note: "Sharp shoulders, full lining intact. Pressed and ready.", size: "L", measure: "Chest 110 cm · Length 76 cm", fabric: "Wool blend", shape: "blazer", color: "#3A3A3A" },
  { id: "X-0105", name: "Heavy cotton tee, bone", rail: "Weekend", price: 2500, retail: 18000, grade: "Pristine", note: "Thick, structured cotton. No marks, no fading.", size: "M", measure: "Chest 106 cm · Length 70 cm", fabric: "100% cotton, 240 gsm", shape: "tee", color: "#EEEAE0" },
  { id: "X-1190", name: "Agbada, 3-piece, ivory", rail: "Native", price: 15000, retail: 120000, grade: "Excellent", note: "Embroidery complete and bright. Cap included.", size: "XL", measure: "Width 150 cm · Length 140 cm", fabric: "Brocade", shape: "agbada", color: "#E8E1CF" },
  { id: "X-0059", name: "Pleated trousers, stone", rail: "Work", price: 3500, retail: 28000, grade: "Very good", note: "Light wear at the hem. Crease holds sharp.", size: "32", measure: "Waist 82 cm · Inseam 78 cm", fabric: "Cotton twill", shape: "trousers", color: "#B9AE98" },
  { id: "X-0640", name: "Oxford shirt, white", rail: "Work", price: 4000, retail: 30000, grade: "Pristine", note: "Crisp collar, every button original.", size: "L", measure: "Chest 112 cm · Length 78 cm", fabric: "Cotton oxford", shape: "shirt", color: "#F7F7F4" },
  { id: "X-0718", name: "Slip dress, black", rail: "Occasion", price: 5500, retail: 40000, grade: "Excellent", note: "Fluid drape, no pulls. Hem freshly finished.", size: "M", measure: "Bust 92 cm · Length 112 cm", fabric: "Satin", shape: "dress", color: "#161616" },
  { id: "X-0322", name: "Graphic tee, washed black", rail: "Weekend", price: 3000, retail: 20000, grade: "Very good", note: "Soft vintage fade, print fully intact.", size: "L", measure: "Chest 112 cm · Length 72 cm", fabric: "100% cotton", shape: "tee", color: "#2A2A2A" },
  { id: "X-0951", name: "Field jacket, olive", rail: "Outerwear", price: 9500, retail: 70000, grade: "Excellent", note: "All zips and snaps work. Pockets clean.", size: "M", measure: "Chest 112 cm · Length 72 cm", fabric: "Cotton canvas", shape: "blazer", color: "#5C6142" },
  { id: "X-0488", name: "Wide-leg trousers, black", rail: "Occasion", price: 4500, retail: 35000, grade: "Pristine", note: "Never hemmed, never altered. Full length.", size: "30", measure: "Waist 76 cm · Inseam 80 cm", fabric: "Crepe", shape: "trousers", color: "#0F0F0F" },
  { id: "X-1033", name: "Kaftan shirt, indigo", rail: "Native", price: 5000, retail: 38000, grade: "Excellent", note: "Deep indigo, embroidery at the neck crisp.", size: "L", measure: "Chest 118 cm · Length 84 cm", fabric: "Cotton, adire dye", shape: "shirt", color: "#2B3A67" },
];

export const getPiece = (id: string) => PIECES.find((p) => p.id.toLowerCase() === id.toLowerCase());

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");

export const savePct = (p: Piece) => Math.round((1 - p.price / p.retail) * 100);
