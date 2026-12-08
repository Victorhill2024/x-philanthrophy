const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.APPLY_THEME || "./apply_theme.js");

const OUT = process.argv[2] || "X-Concept-Pitch.pptx";

const THEME = {
  name: "X Black White Yellow",
  headFontFace: "Impact",
  bodyFontFace: "Arial",
  colors: {
    dk1: "0A0A0A", lt1: "FFFFFF", dk2: "2A2A2A", lt2: "F3F2EE",
    accent1: "FFD400", accent2: "0A0A0A", accent3: "595959", accent4: "9A9A9A", accent5: "161616", accent6: "E8E6DF",
    hlink: "0A0A0A", folHlink: "595959",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "X: Build the builders (concept note)";
pres.author = "X (working name)";
pres.company = "X (working name)";
const C = pres.SchemeColor;
const INK = C.text1, WHITE = C.background1, BONE = C.background2, Y = C.accent1, GRAPH = C.accent3, SMOKE = C.accent4, INK2 = C.accent5, INK3 = C.text2, LINE = C.accent6;

const W = 13.333, H = 7.5, M = 0.6;
const FOOT = "X  ·  CONCEPT NOTE  ·  WORKING NAME";

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "X_TITLE",
  background: { color: INK },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 2.0, w: 8.4, h: 2.9, fontFace: THEME.headFontFace, fontSize: 72, color: WHITE, valign: "bottom", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: M, y: 5.15, w: 7.0, h: 1.3, fontFace: THEME.bodyFontFace, fontSize: 18, color: SMOKE, valign: "top", align: "left", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "X_SECTION",
  background: { color: Y },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 1.7, w: 11.2, h: 2.6, fontFace: THEME.headFontFace, fontSize: 60, color: INK, valign: "bottom", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: M, y: 4.55, w: 10.2, h: 1.9, fontFace: THEME.bodyFontFace, fontSize: 20, color: INK, valign: "top", align: "left", margin: 0 }, text: "" } },
    { text: { text: FOOT, options: { x: M, y: 6.95, w: 6, h: 0.3, fontSize: 10, color: INK, fontFace: THEME.bodyFontFace, margin: 0, charSpacing: 2 } } },
  ],
  slideNumber: { x: 12.2, y: 6.95, w: 0.55, h: 0.3, fontSize: 10, color: INK, align: "right" },
});
for (const [name, bg, fg, sub] of [["X_LIGHT", WHITE, INK, GRAPH], ["X_DARK", INK, WHITE, SMOKE]]) {
  pres.defineSlideMaster({
    title: name,
    background: { color: bg },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: M, y: 0.45, w: 12.1, h: 0.95, fontFace: THEME.headFontFace, fontSize: 38, color: fg, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { text: { text: FOOT, options: { x: M, y: 6.95, w: 6, h: 0.3, fontSize: 10, color: sub, fontFace: THEME.bodyFontFace, margin: 0, charSpacing: 2 } } },
    ],
    slideNumber: { x: 12.2, y: 6.95, w: 0.55, h: 0.3, fontSize: 10, color: sub, align: "right" },
  });
}

// ---------- helpers ----------
let n = 0;
const id = (s) => `${s}-${++n}`;
const box = (s, x, y, w, h, fill, extra = {}) =>
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: id("box"), ...extra });
const txt = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, fontFace: THEME.bodyFontFace, fontSize: 15, color: INK, valign: "top", objectName: id("txt"), ...o });
const head = (s, text, o) => txt(s, text, { fontFace: THEME.headFontFace, fontSize: 28, ...o });
const label = (s, text, o) => txt(s, text, { fontSize: 11, bold: true, charSpacing: 2, color: GRAPH, ...o });
const shadow = () => ({ type: "outer", color: "0A0A0A", opacity: 0.16, blur: 12, offset: 4, angle: 90 });
const circleNum = (s, x, y, d, num, fill = Y, color = INK) => {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill, width: 0 }, objectName: id("dot") });
  txt(s, num, { x, y, w: d, h: d, align: "center", valign: "middle", fontFace: THEME.headFontFace, fontSize: d * 26, color });
};
// The Crossing X motif
const crossX = (s, cx, cy, len, thick, under, over) => {
  s.addShape(pres.shapes.RECTANGLE, { x: cx - len / 2, y: cy - thick / 2, w: len, h: thick, rotate: -45, fill: { color: under }, line: { color: under, width: 0 }, objectName: id("x-under") });
  s.addShape(pres.shapes.RECTANGLE, { x: cx - len / 2, y: cy - thick / 2, w: len, h: thick, rotate: 45, fill: { color: over }, line: { color: over, width: 0 }, objectName: id("x-over") });
};
const arrow = (s, x, y, w, color = INK) =>
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color, width: 2.5, endArrowType: "triangle" }, objectName: id("arrow") });

const slide = (master, section) => pres.addSlide({ masterName: master, sectionTitle: section });

// =====================================================================
pres.addSection({ title: "The idea" });

// 1 — Title
{
  const s = slide("X_TITLE", "The idea");
  crossX(s, 10.9, 3.75, 6.2, 1.15, "FFFFFF", HEX.accent1);
  s.addText([{ text: "BUILD THE\n" }, { text: "BUILDERS", options: { color: Y } }], { placeholder: "title" });
  s.addText("A self-funding engine that turns quality fashion into paid tech careers for young Nigerians.\nConcept note and structure  ·  x.org + x.store  ·  X is a working name", { placeholder: "body" });
  s.addNotes("X is two brands with one purpose. x.store is a social enterprise that sells hand-picked, quality-checked fashion at the lowest price. x.org is the foundation it funds: free tech training, real mentors and paid placements for young Nigerians. This deck covers the idea, how the money moves, the operator model for stores, the programme, and what we need next. X is a working name.");
}

// 2 — The idea in one line
{
  const s = slide("X_LIGHT", "The idea");
  s.addText("The idea in one line", { placeholder: "title" });
  txt(s, [
    { text: "x.store", options: { bold: true } },
    { text: " sells quality, at its cheapest. " },
    { text: "x.org", options: { bold: true, highlight: "FFD400" } },
    { text: " turns the profit into free training, real mentors and paid placements for young Nigerians." },
  ], { x: M, y: 1.65, w: 11.6, h: 1.6, fontSize: 28, fontFace: THEME.bodyFontFace, bold: false });
  const stats = [
    ["25–30%", "of every store sale goes to x.org, split automatically at payment"],
    ["≈ ₦450k", "takes one builder from application to a paid placement (estimate)"],
    ["6 months", "from application to a first payslip in a partner company"],
  ];
  stats.forEach(([big, small], i) => {
    const x = M + i * 4.1;
    box(s, x, 3.75, 3.8, 2.75, i === 0 ? HEX.accent1 : HEX.lt2);
    head(s, big, { x: x + 0.3, y: 4.0, w: 3.3, h: 1.1, fontSize: 44, color: INK });
    txt(s, small, { x: x + 0.3, y: 5.2, w: 3.2, h: 1.1, fontSize: 15, color: INK });
  });
  s.addNotes("If you remember one thing: the store pays for the school. Every sale splits at the till, 25 to 30 percent goes to x.org, and that money buys training, mentors, data and a paid placement. About 450 thousand naira takes one person from application to their first payslip.");
}

// 3 — The problem
{
  const s = slide("X_DARK", "The idea");
  s.addText([{ text: "Talent is everywhere. " }, { text: "Opportunity isn't. Yet.", options: { color: Y } }], { placeholder: "title" });
  // the closed loop
  const cx = 3.6, cy = 4.15;
  s.addShape(pres.shapes.OVAL, { x: cx - 2.35, y: cy - 2.35, w: 4.7, h: 4.7, fill: { color: INK }, line: { color: HEX.accent3, width: 2, dashType: "dash" }, objectName: id("loop") });
  box(s, cx - 1.6, cy - 1.75, 3.2, 0.9, HEX.accent5);
  head(s, "NO EXPERIENCE", { x: cx - 1.6, y: cy - 1.75, w: 3.2, h: 0.9, align: "center", valign: "middle", color: WHITE, fontSize: 24 });
  box(s, cx - 1.6, cy + 0.85, 3.2, 0.9, HEX.accent5);
  head(s, "NO JOB", { x: cx - 1.6, y: cy + 0.85, w: 3.2, h: 0.9, align: "center", valign: "middle", color: WHITE, fontSize: 24 });
  txt(s, "the closed door", { x: cx - 1.6, y: cy - 0.3, w: 3.2, h: 0.5, align: "center", color: SMOKE, fontSize: 14, italic: true });
  // barriers
  const items = [
    ["Courses cost too much", "Good tech training is priced for people who already earn."],
    ["Data costs too much", "Learning online needs data and a device most can't fund."],
    ["Nobody opens the first door", "Employers want experience; nobody gives the first chance."],
  ];
  items.forEach(([t, d], i) => {
    const y = 1.75 + i * 1.32;
    circleNum(s, 7.2, y + 0.05, 0.55, String(i + 1));
    txt(s, t, { x: 8.0, y, w: 4.7, h: 0.45, fontSize: 20, bold: true, color: WHITE });
    txt(s, d, { x: 8.0, y: y + 0.5, w: 4.7, h: 0.6, fontSize: 15, color: SMOKE });
  });
  box(s, 7.2, 5.85, 5.5, 0.75, HEX.accent1);
  head(s, "X OPENS THE FIRST DOOR.", { x: 7.45, y: 5.85, w: 5.1, h: 0.75, valign: "middle", fontSize: 26, color: INK });
  s.addNotes("Young Nigerians are sharp and hungry, but they hit a loop: no experience means no job, and no job means no experience. Training is expensive, data is expensive, and nobody gives the first chance. X exists to open that first door.");
}

// 4 — Two brands
{
  const s = slide("X_LIGHT", "The idea");
  s.addText("Two brands, one purpose", { placeholder: "title" });
  // x.store card
  box(s, M, 1.65, 5.5, 4.95, HEX.dk1, { shadow: shadow() });
  label(s, "THE ENGINE", { x: M + 0.4, y: 1.95, w: 4.5, h: 0.3, color: Y });
  head(s, "x.store", { x: M + 0.4, y: 2.3, w: 4.7, h: 0.8, fontSize: 44, color: WHITE });
  txt(s, "Quality, at its cheapest.", { x: M + 0.4, y: 3.1, w: 4.7, h: 0.45, fontSize: 18, bold: true, color: Y });
  txt(s, [
    { text: "Hand-picked pieces from top labels", options: { bullet: true, breakLine: true } },
    { text: "Every piece checked on 12 points", options: { bullet: true, breakLine: true } },
    { text: "Stores run by Operator Partners, plus online", options: { bullet: true, breakLine: true } },
    { text: "Fashion today; gadgets and more later", options: { bullet: true } },
  ], { x: M + 0.4, y: 3.75, w: 4.8, h: 2.4, fontSize: 15, color: WHITE, paraSpaceAfter: 8 });
  // arrow
  arrow(s, 6.35, 4.1, 0.65, INK);
  txt(s, "25–30%\nof every sale", { x: 6.15, y: 4.3, w: 1.05, h: 0.8, fontSize: 11, bold: true, align: "center", color: INK });
  // x.org card
  box(s, 7.25, 1.65, 5.5, 4.95, HEX.accent1, { shadow: shadow() });
  label(s, "THE MISSION", { x: 7.65, y: 1.95, w: 4.5, h: 0.3, color: INK });
  head(s, "x.org", { x: 7.65, y: 2.3, w: 4.7, h: 0.8, fontSize: 44, color: INK });
  txt(s, "Build the builders.", { x: 7.65, y: 3.1, w: 4.7, h: 0.45, fontSize: 18, bold: true, color: INK });
  txt(s, [
    { text: "Free training in AI-era tech skills", options: { bullet: true, breakLine: true } },
    { text: "A working mentor from week 1", options: { bullet: true, breakLine: true } },
    { text: "A 12-week paid placement", options: { bullet: true, breakLine: true } },
    { text: "Every naira on a public ledger", options: { bullet: true } },
  ], { x: 7.65, y: 3.75, w: 4.8, h: 2.4, fontSize: 15, color: INK, paraSpaceAfter: 8 });
  s.addNotes("The store never leads with charity. Its promise is simple: the best pieces for less. The story of where pieces come from and what they fund lives on the About page and the receipt. x.org is about people, not clothes. The store is only its funding engine, and that engine can later sell other categories, such as gadgets.");
}

// =====================================================================
pres.addSection({ title: "How it works" });

// 5 — Flow
{
  const s = slide("X_LIGHT", "How it works");
  s.addText("How the money moves", { placeholder: "title" });
  const steps = [
    ["Give", "People and companies give quality items they no longer use."],
    ["Sort", "X hand-picks, cleans and checks every piece on 12 points."],
    ["Sell", "Operator stores and the online shop sell at the lowest price."],
    ["Split", "25–30% of every sale goes to x.org, automatically at payment."],
    ["Build", "x.org pays for training, mentors, data and paid placements."],
    ["Lift", "Builders get hired, then mentor and hire the next ones."],
  ];
  const cw = 1.85, gap = 0.21;
  steps.forEach(([t, d], i) => {
    const x = M + i * (cw + gap);
    const hot = i === 3;
    box(s, x, 1.9, cw, 4.3, hot ? HEX.accent1 : HEX.lt2);
    circleNum(s, x + 0.25, 2.15, 0.6, String(i + 1), hot ? HEX.dk1 : HEX.accent1, hot ? Y : INK);
    head(s, t.toUpperCase(), { x: x + 0.25, y: 3.0, w: cw - 0.4, h: 0.6, fontSize: 26 });
    txt(s, d, { x: x + 0.25, y: 3.7, w: cw - 0.45, h: 2.3, fontSize: 14 });
    if (i < steps.length - 1) arrow(s, x + cw - 0.05, 2.45, gap + 0.1, INK);
  });
  txt(s, "Step 6 feeds step 1: placed builders and partner companies become givers, sponsors and hosts.", { x: M, y: 6.35, w: 11.5, h: 0.4, fontSize: 14, italic: true, color: GRAPH });
  s.addNotes("Six steps. Items come in, X sorts and grades them, stores sell them, and at the moment of payment 25 to 30 percent goes to x.org. That pays for the programme. Builders who get placed come back as mentors, givers and hirers, so the loop feeds itself.");
}

// 6 — Goodwill reversed
{
  const s = slide("X_LIGHT", "How it works");
  s.addText("Inspired by Goodwill, built the other way round", { placeholder: "title" });
  const hdr = (t, fill, color) => ({ text: t, options: { bold: true, fill: { color: fill }, color, fontSize: 14 } });
  const rows = [
    [hdr("", HEX.lt1, INK), hdr("Goodwill (US)", HEX.lt2, INK), hdr("X (Nigeria)", HEX.accent1, INK)],
    ["Money flow", "Down: local members keep their revenue and pay small dues (under 1%) to the national body", "Up: 25–30% of every store's gross sales goes to x.org"],
    ["Who runs stores", "~150 independent local nonprofits", "Operator Partners: businesses and organisations already in each city"],
    ["Who picks locations", "Each local member", "X chooses the cities; operators propose sites inside them"],
    ["Who pays rent and staff", "The local member", "The operator, from their 70–75% share"],
    ["The mission", "Job training and services, run locally", "One national programme: training, mentors, paid placements"],
  ].map((r, i) => (i === 0 ? r : r.map((c, j) => ({ text: c, options: { bold: j === 0, fontSize: 14, color: INK, fill: { color: j === 2 ? "FFF6C2" : HEX.lt1 } } }))));
  s.addTable(rows, { x: M, y: 1.65, w: 12.1, colW: [2.5, 4.8, 4.8], border: { type: "solid", pt: 1, color: HEX.accent6 }, fontFace: THEME.bodyFontFace, valign: "middle", margin: [0.1, 0.14, 0.1, 0.14], rowH: 0.72, objectName: id("table") });
  txt(s, "Goodwill figures: GII 2025 audited statements (~$26M dues) against ~$7B network revenue. See docs/02.", { x: M, y: 6.45, w: 11.5, h: 0.35, fontSize: 10, color: GRAPH });
  s.addNotes("We studied Goodwill closely. At Goodwill money flows down: local members keep almost everything and pay well under one percent to the national body. We deliberately reverse that. Operators fund and run the stores and keep 70 to 75 percent; 25 to 30 percent flows up to x.org, which runs one national programme. That keeps the mission funded and the brand consistent.");
}

pres.addSection({ title: "Operator model" });
// 7 — Section: operator model
{
  const s = slide("X_SECTION", "Operator model");

  s.addText("WE PICK THE CITIES. OPERATORS RUN THE STORES.", { placeholder: "title" });
  s.addText("Operator Partners fund the location (rent, power, staff, fit-out) and keep 70–75% of sales. X supplies the stock, brand and systems. 25–30% of every sale funds the builders.", { placeholder: "body" });
  s.addNotes("This is the heart of the structure. We don't need capital to open stores; we need partners who already have space and know their city.");
}

// 8 — Who does what
{
  const s = slide("X_LIGHT", "Operator model");
  s.addText("Who does what", { placeholder: "title" });
  const rows = [
    ["", "X", "Operator Partner"],
    ["Cities", "Chooses which cities to enter, and in what order", "Applies for a city and proposes the site"],
    ["Location", "Approves the site against the brand standard", "Finds, leases and pays: rent, power, fit-out, security"],
    ["Stock", "Sources, grades and supplies it on consignment", "Sells it; returns unsold stock after 90 days"],
    ["Brand and tech", "Brand, store kit, POS, online shop, ledger, training", "Runs the floor to standard; every sale through the POS"],
    ["People", "Trains operator staff on grading, pricing and service", "Hires and pays staff (wage floor in the agreement)"],
    ["Money", "Receives 25–30% of gross; runs x.org", "Keeps 70–75% of gross; owns their profit or loss"],
  ].map((r, i) =>
    r.map((c, j) => ({
      text: c,
      options: i === 0
        ? { bold: true, fontSize: 14, color: j === 1 ? INK : j === 2 ? WHITE : INK, fill: { color: j === 1 ? HEX.accent1 : j === 2 ? HEX.dk1 : HEX.lt1 } }
        : { bold: j === 0, fontSize: 14, color: INK, fill: { color: i % 2 ? HEX.lt2 : HEX.lt1 } },
    }))
  );
  s.addTable(rows, { x: M, y: 1.6, w: 12.1, colW: [2.1, 5.0, 5.0], border: { type: "solid", pt: 1, color: HEX.accent6 }, fontFace: THEME.bodyFontFace, valign: "middle", margin: [0.08, 0.14, 0.08, 0.14], rowH: 0.62, objectName: id("table") });
  txt(s, "Why consignment: X keeps ownership of every piece until it sells, so donated goods are clearly sold for the charity's benefit. Confirm with a Nigerian lawyer before the first signing.", { x: M, y: 6.1, w: 12.1, h: 0.6, fontSize: 13, italic: true, color: GRAPH });
  s.addNotes("Clear lines. X owns the brand, the stock and the systems. The operator owns the location and the floor. Stock is on consignment: X keeps ownership until the sale, which keeps it clear that donated goods are sold for the charity. We need legal sign-off on that structure.");
}

// 9 — The split
{
  const s = slide("X_DARK", "Operator model");
  s.addText([{ text: "Every ₦100 of sales" }], { placeholder: "title" });
  // bar
  box(s, M, 1.75, 8.6, 1.25, HEX.dk2);
  head(s, "₦70–75  OPERATOR", { x: M + 0.3, y: 1.75, w: 8.0, h: 1.25, valign: "middle", fontSize: 30, color: WHITE });
  box(s, M + 8.6, 1.75, 3.5, 1.25, HEX.accent1);
  head(s, "₦25–30  x.org", { x: M + 8.85, y: 1.75, w: 3.1, h: 1.25, valign: "middle", fontSize: 30, color: INK });
  txt(s, "rent · staff · power · fit-out · their profit", { x: M + 0.3, y: 3.1, w: 8, h: 0.35, fontSize: 13, color: SMOKE });
  txt(s, "training · mentors · data · stipends", { x: M + 8.85, y: 3.1, w: 3.3, h: 0.35, fontSize: 13, color: SMOKE });
  // ramp
  const ramp = [["25%", "RAMP", "An operator's first 6 months: room to cover fit-out and find their footing"], ["30%", "STANDARD", "From month 7 onward: the steady rate partners plan around"]];
  ramp.forEach(([p, k, d], i) => {
    const x = M + i * 3.2;
    box(s, x, 3.85, 2.95, 2.7, HEX.accent5);
    head(s, p, { x: x + 0.3, y: 4.0, w: 2.4, h: 1.0, fontSize: 54, color: Y });
    label(s, k, { x: x + 0.3, y: 5.0, w: 2.4, h: 0.3, color: WHITE });
    txt(s, d, { x: x + 0.3, y: 5.35, w: 2.45, h: 1.1, fontSize: 13, color: SMOKE });
  });
  arrow(s, M + 2.97, 5.2, 0.2, WHITE);
  const how = [
    ["Split at payment.", "Card, transfer and online sales use Paystack split payments: x.org's share settles straight to x.org."],
    ["Cash is logged.", "Cash sales go through the X POS and are swept weekly."],
    ["Gross, not profit.", "Simple to check; it can't be argued down with expenses."],
  ];
  txt(s, how.flatMap(([a, b], i) => [
    { text: a + " ", options: { bold: true, color: WHITE } },
    { text: b, options: { color: SMOKE, breakLine: i < how.length - 1 } },
  ]), { x: 7.25, y: 3.85, w: 5.45, h: 2.7, fontSize: 15, paraSpaceAfter: 14 });
  s.addNotes("The split is on gross sales, not profit, because gross is simple to verify. It's 25 percent for an operator's first six months, then 30 percent. Card and online payments split automatically through Paystack, so x.org's money never sits in the operator's account. Cash goes through the POS and is swept weekly.");
}

// 10 — One store, one month
{
  const s = slide("X_LIGHT", "Operator model");
  s.addText("Does it work for the operator?", { placeholder: "title" });
  s.addChart(pres.charts.BAR, [{ name: "Monthly sales (₦M)", labels: ["Break-even at 25%", "Break-even at 30%", "Target (₦300k operator profit at 30%)"], values: [0.9, 0.97, 1.45] }], {
    x: M, y: 1.6, w: 6.8, h: 4.6, barDir: "col",
    chartColors: [HEX.accent3, HEX.dk1, HEX.accent1],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '"₦"0.00"M"', dataLabelFontSize: 14, dataLabelColor: HEX.dk1, dataLabelFontFace: "+mn-lt",
    showTitle: true, title: "Monthly sales needed (₦ millions)", titleFontSize: 14, titleColor: HEX.dk1, titleFontFace: "+mn-lt",
    catAxisLabelColor: HEX.accent3, catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt",
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false,
    valAxisMinVal: 0, valAxisMaxVal: 1.7, objectName: id("chart"),
  });
  const stats = [["≈ ₦435k", "to x.org a month from one healthy store (₦1.45M sales at 30%): close to one builder funded per store per month"], ["450–500", "graded pieces a store needs every month, at ~₦4,200 average and 70–80% sell-through"]];
  stats.forEach(([b, d], i) => {
    const y = 1.7 + i * 2.25;
    box(s, 7.85, y, 4.85, 2.0, i === 0 ? HEX.accent1 : HEX.lt2);
    head(s, b, { x: 8.15, y: y + 0.2, w: 4.3, h: 0.85, fontSize: 44 });
    txt(s, d, { x: 8.15, y: y + 1.05, w: 4.3, h: 0.85, fontSize: 13 });
  });
  txt(s, "Assumptions per store: fixed costs ₦600k/month (rent ₦200k, 2 staff ₦240k, power ₦100k, other ₦60k); variable costs ~8% of sales. Replace with real quotes per city.", { x: M, y: 6.3, w: 12.1, h: 0.5, fontSize: 10, color: GRAPH });
  s.addNotes("Break-even sales are fixed costs divided by the operator's share minus variable costs. With 600 thousand naira of fixed costs, an operator breaks even at about 0.9 million naira a month at 25 percent, and about 0.97 million at 30. Moving from 25 to 30 percent shifts break-even by less than 100 thousand naira. At 1.45 million in sales the operator makes about 300 thousand and x.org receives about 435 thousand: nearly one builder per store per month.");
}

// 11 — Insight
{
  const s = slide("X_SECTION", "Operator model");
  s.addText("THE RATE ISN'T THE RISK. SUPPLY IS.", { placeholder: "title" });
  s.addText("In this model, X's core job is sourcing. Our first 2,500 pieces are about 5 months of stock for one store. The donation pipeline sets how many cities we can open, not capital.", { placeholder: "body" });
  s.addNotes("This is the most important finding from the numbers. Each new city needs about 450 to 500 quality pieces every month. So before we sign operators, we build the supply: corporate giving drives, estate clear-outs, alumni and customer giving, and diaspora channels.");
}

// =====================================================================
pres.addSection({ title: "The programme" });

// 12 — Programme
{
  const s = slide("X_LIGHT", "The programme");
  s.addText("Three steps from ready to hired", { placeholder: "title" });
  const steps = [["01", "Apply", "20 minutes online, a short task and a friendly call. No degree needed."], ["02", "Learn & build", "10 weeks of live classes and real projects, with a working mentor."], ["03", "Get placed & paid", "12 weeks inside a partner company, with a monthly stipend."]];
  steps.forEach(([n_, t, d], i) => {
    const x = M + i * 4.1;
    box(s, x, 1.6, 3.8, 2.45, i === 1 ? HEX.accent1 : HEX.lt2);
    head(s, n_, { x: x + 0.3, y: 1.75, w: 1.5, h: 0.8, fontSize: 44 });
    txt(s, t, { x: x + 0.3, y: 2.55, w: 3.3, h: 0.45, fontSize: 20, bold: true });
    txt(s, d, { x: x + 0.3, y: 3.05, w: 3.25, h: 0.9, fontSize: 14 });
  });
  label(s, "FOUR TRACKS · COHORT 01 RUNS TWO", { x: M, y: 4.35, w: 6, h: 0.3 });
  ["AI Product Management", "Product Design", "Copywriting & Content", "Applied AI Skills"].forEach((t, i) => {
    const x = M + i * 3.07;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.7, w: 2.9, h: 0.55, rectRadius: 0.08, fill: { color: i === 0 ? HEX.dk1 : HEX.lt1 }, line: { color: HEX.dk1, width: 1.5 }, objectName: id("chip") });
    txt(s, t, { x, y: 4.7, w: 2.9, h: 0.55, align: "center", valign: "middle", fontSize: 14, bold: true, color: i === 0 ? Y : INK });
  });
  label(s, "ONE COHORT · ABOUT 6 MONTHS", { x: M, y: 5.55, w: 6, h: 0.3 });
  const ph = [["APPLY 3W", 3, HEX.lt2, INK], ["SELECT 2W", 2, HEX.accent6, INK], ["LEARN 8 WEEKS", 8, HEX.dk1, WHITE], ["BUILD 2W", 2, HEX.accent3, WHITE], ["PAID PLACEMENT 12 WEEKS", 12, HEX.accent1, INK]];
  const tot = 27, tw = 12.1;
  let x = M;
  ph.forEach(([t, f, fill, col]) => {
    const w = (f / tot) * tw;
    box(s, x, 5.9, w - 0.04, 0.6, fill);
    txt(s, t, { x: x + 0.08, y: 5.9, w: w - 0.16, h: 0.6, valign: "middle", fontSize: 10, bold: true, color: col, fit: "shrink" });
    x += w;
  });
  s.addNotes("The programme is deliberately simple. Apply in 20 minutes, learn and build for 10 weeks with a mentor, then 12 weeks of paid work at a partner company. Four tracks built for the AI era; Cohort 01 runs two of them, about five builders. The whole journey takes about six months.");
}

// 13 — Cost per builder
{
  const s = slide("X_LIGHT", "The programme");
  s.addText("What one builder costs", { placeholder: "title" });
  const rows = [
    ["Item", "Cost to X"],
    ["Training (cohort-based; in-house practitioners or a partner course)", "₦150k – ₦300k"],
    ["Data + device stipend (₦20k × 3 months)", "₦60k"],
    ["Mentorship (volunteer practitioners; small honorarium pool)", "₦20k"],
    ["Paid placement stipend (₦100k × 3 months, half co-funded by the host)", "₦150k"],
    ["First-day outfit (from x.store, at cost)", "₦0 cash"],
    ["Total per builder", "≈ ₦380k – ₦530k"],
  ].map((r, i) => r.map((c, j) => ({
    text: c,
    options: { bold: i === 0 || i === 6, fontSize: 14, color: i === 0 ? WHITE : INK, align: j === 1 ? "right" : "left", fill: { color: i === 0 ? HEX.dk1 : i === 6 ? HEX.accent1 : i % 2 ? HEX.lt1 : HEX.lt2 } },
  })));
  s.addTable(rows, { x: M, y: 1.6, w: 7.9, colW: [5.6, 2.3], border: { type: "solid", pt: 1, color: HEX.accent6 }, fontFace: THEME.bodyFontFace, valign: "middle", margin: [0.08, 0.14, 0.08, 0.14], rowH: 0.66, objectName: id("table") });
  box(s, 8.95, 1.6, 3.75, 4.6, HEX.dk1, { shadow: shadow() });
  label(s, "WE ROUND TO", { x: 9.3, y: 1.95, w: 3, h: 0.3, color: SMOKE });
  head(s, "₦450k", { x: 9.3, y: 2.3, w: 3.2, h: 1.2, fontSize: 66, color: Y });
  txt(s, "per builder, start to paid placement. It's the 'sponsor a builder' amount on x.org.", { x: 9.3, y: 3.6, w: 3.1, h: 1.2, fontSize: 15, color: WHITE });
  txt(s, "Host partners co-fund half the stipend, so they invest in talent they get to hire.", { x: 9.3, y: 4.9, w: 3.1, h: 1.1, fontSize: 13, color: SMOKE });
  s.addNotes("These are planning assumptions. Training is the biggest variable, depending on whether we teach in-house or use a partner course. The placement stipend is 100 thousand naira a month for three months, half paid by the host company. We use 450 thousand naira as the headline cost of one builder.");
}

// 14 — Trust
{
  const s = slide("X_DARK", "The programme");
  s.addText([{ text: "Every naira, " }, { text: "in public", options: { color: Y } }], { placeholder: "title" });
  const t = [
    ["Split at payment", "x.org's share never sits in an operator's account. Paystack splits it as the customer pays."],
    ["A live public ledger", "Money in by source (store sales, sponsors, partners, round-ups) and money out by use, updated automatically."],
    ["Mission Share ≥ 80%", "We publish how much of what x.org receives reaches builders after its own costs."],
    ["Audited every year", "Annual audited accounts, linked from the ledger. Builder names only with consent."],
  ];
  t.forEach(([a, b], i) => {
    const x = M + (i % 2) * 6.15, y = 1.7 + Math.floor(i / 2) * 2.5;
    box(s, x, y, 5.9, 2.2, HEX.accent5);
    circleNum(s, x + 0.3, y + 0.3, 0.6, String(i + 1));
    txt(s, a, { x: x + 1.15, y: y + 0.32, w: 4.5, h: 0.5, fontSize: 20, bold: true, color: WHITE });
    txt(s, b, { x: x + 1.15, y: y + 0.9, w: 4.5, h: 1.15, fontSize: 15, color: SMOKE });
  });
  s.addNotes("Trust is the product for donors and partners. The money splits at the till, every naira shows up on a public ledger, we publish our Mission Share, and accounts are audited every year.");
}

// =====================================================================
pres.addSection({ title: "Structure and plan" });

// 15 — Structure
{
  const s = slide("X_LIGHT", "Structure and plan");
  s.addText("Legal and organisational structure", { placeholder: "title" });
  // top node
  box(s, 3.35, 1.55, 6.6, 1.05, HEX.dk1);
  txt(s, [{ text: "X FOUNDATION", options: { bold: true, color: Y, breakLine: true } }, { text: "Incorporated Trustees (CAMA 2020) · Board of 3–5 trustees", options: { color: WHITE } }], { x: 3.6, y: 1.6, w: 6.1, h: 0.95, fontSize: 14, valign: "middle", align: "center" });
  s.addShape(pres.shapes.LINE, { x: 6.65, y: 2.6, w: 0, h: 0.45, line: { color: HEX.dk1, width: 2 }, objectName: id("ln") });
  s.addShape(pres.shapes.LINE, { x: 3.4, y: 3.05, w: 6.5, h: 0, line: { color: HEX.dk1, width: 2 }, objectName: id("ln") });
  for (const xx of [3.4, 9.9]) s.addShape(pres.shapes.LINE, { x: xx, y: 3.05, w: 0, h: 0.35, line: { color: HEX.dk1, width: 2 }, objectName: id("ln") });
  box(s, 0.95, 3.4, 4.9, 1.3, HEX.accent1);
  txt(s, [{ text: "x.org: programmes", options: { bold: true, breakLine: true } }, { text: "Training, mentors, placements, public ledger" }], { x: 1.2, y: 3.45, w: 4.4, h: 1.2, fontSize: 14, valign: "middle" });
  box(s, 7.45, 3.4, 4.9, 1.3, HEX.lt2);
  txt(s, [{ text: "x.store: trading division", options: { bold: true, breakLine: true } }, { text: "Brand, sourcing, grading, online shop. Separate books; a trading subsidiary once volume grows" }], { x: 7.7, y: 3.45, w: 4.4, h: 1.2, fontSize: 14, valign: "middle" });
  s.addShape(pres.shapes.LINE, { x: 9.9, y: 4.7, w: 0, h: 0.4, line: { color: HEX.dk1, width: 2, dashType: "dash" }, objectName: id("ln") });
  box(s, 7.45, 5.1, 4.9, 1.2, HEX.lt1, { line: { color: HEX.dk1, width: 1.5 } });
  txt(s, [{ text: "Operator Partners (per city)", options: { bold: true, breakLine: true } }, { text: "Operator Agreement: brand licence, consignment stock, 25→30% split" }], { x: 7.7, y: 5.15, w: 4.4, h: 1.1, fontSize: 14, valign: "middle" });
  label(s, "REGISTRATIONS TO START", { x: 0.95, y: 5.0, w: 5, h: 0.3 });
  txt(s, [
    { text: "CAC: Incorporated Trustees; SCUML (AML)", options: { bullet: true, breakLine: true } },
    { text: "Tax ID and exemption review; VAT on store sales", options: { bullet: true, breakLine: true } },
    { text: "NDPA 2023 data protection; trademark search", options: { bullet: true } },
  ], { x: 0.95, y: 5.35, w: 6.0, h: 1.15, fontSize: 13, paraSpaceAfter: 4 });
  txt(s, "Verify each with a Nigerian lawyer and accountant.", { x: 0.95, y: 6.5, w: 6, h: 0.3, fontSize: 10, italic: true, color: GRAPH });
  s.addNotes("One registered charity, Incorporated Trustees under CAMA 2020, with two faces. x.org runs the programmes. x.store is a trading division with its own books, and once volume grows it moves into a wholly owned trading company that gives its profits to the foundation. Operators sign an Operator Agreement per city. All of this needs proper legal and tax advice.");
}

// 16 — Roadmap
{
  const s = slide("X_LIGHT", "Structure and plan");
  s.addText("Roadmap: start with one store, then multiply", { placeholder: "title" });
  const ph = [
    ["0", "Foundation", "Weeks 0–6", "Final name and trademark · CAC filing · grade and tag 2,500 pieces · brand locked"],
    ["1", "Launch", "Weeks 6–12", "x.store online + pop-ups, run by us · x.org opens Cohort 01 · 3 placement partners signed"],
    ["2", "Cohort 01", "Weeks 12–26", "~5 builders in 2 tracks · corporate giving drives · public ledger live"],
    ["3", "Prove it", "Weeks 26–52", "Placements running · first impact report · supply pipeline at ~500 pieces/month"],
    ["4", "Operators", "Month 12+", "First Operator Partner city (Lagos), then Abuja, Port Harcourt, Ibadan"],
  ];
  s.addShape(pres.shapes.LINE, { x: M + 0.3, y: 2.35, w: 11.5, h: 0, line: { color: HEX.dk1, width: 3 }, objectName: id("ln") });
  const cw = 2.3, gap = 0.15;
  ph.forEach(([k, t, when, d], i) => {
    const x = M + i * (cw + gap);
    circleNum(s, x + 0.05, 2.0, 0.7, k, i === 4 ? HEX.dk1 : HEX.accent1, i === 4 ? Y : INK);
    label(s, when.toUpperCase(), { x, y: 2.95, w: cw, h: 0.3 });
    head(s, t.toUpperCase(), { x, y: 3.3, w: cw, h: 0.6, fontSize: 24 });
    txt(s, d, { x, y: 3.95, w: cw - 0.1, h: 2.4, fontSize: 14 });
  });
  txt(s, "We run the first store ourselves: you can't sell a model you haven't run.", { x: M, y: 6.35, w: 11.5, h: 0.4, fontSize: 14, italic: true, color: GRAPH });
  s.addNotes("We start small and prove it. We run the first store ourselves online and through pop-ups to learn the real numbers, launch Cohort 01 with about five builders, and build the supply pipeline. From about month twelve we bring in the first Operator Partner, in Lagos.");
}

// 17 — Risks
{
  const s = slide("X_LIGHT", "Structure and plan");
  s.addText("Risks we're planning for", { placeholder: "title" });
  const rows = [
    ["Risk", "How we handle it"],
    ["Supply runs dry after the first 2,500 pieces", "Corporate drives and home pickups from month 1; supply targets set before each new city"],
    ["Buyers assume it's low-grade “okrika”", "Hand-picking, 12-point check, condition grades, premium presentation"],
    ["Operators under-report cash sales", "All sales through the X POS; card splits at payment; monthly audit rights"],
    ["Programme costs outrun income", "Cohort size set by money already swept, never by hope; partner co-funding"],
    ["Legal and tax treatment of trading", "Ring-fenced books from day 1; consignment structure; advice before scaling"],
  ].map((r, i) => r.map((c, j) => ({ text: c, options: { bold: i === 0 || j === 0, fontSize: 14, color: i === 0 ? WHITE : INK, fill: { color: i === 0 ? HEX.dk1 : i % 2 ? HEX.lt2 : HEX.lt1 } } })));
  s.addTable(rows, { x: M, y: 1.6, w: 12.1, colW: [4.6, 7.5], border: { type: "solid", pt: 1, color: HEX.accent6 }, fontFace: THEME.bodyFontFace, valign: "middle", margin: [0.1, 0.14, 0.1, 0.14], rowH: 0.78, objectName: id("table") });
  s.addNotes("The biggest risk is supply, which is why sourcing gets attention from day one. Others: perception of second-hand goods, operators under-reporting cash, costs running ahead of income, and legal treatment of trading. Each has a concrete mitigation.");
}

// 18 — Ways in + next steps
{
  const s = slide("X_DARK", "Structure and plan");
  s.addText([{ text: "Four ways in. " }, { text: "Pick your door.", options: { color: Y } }], { placeholder: "title" });
  const doors = [["APPLY", "Young Nigerians, 18–35, ready to build"], ["SPONSOR", "Fund a builder: ≈ ₦450k start to paid placement"], ["HOST", "Give a trained builder 12 weeks of paid work"], ["OPERATE", "Run x.store in your city; keep 70–75%"]];
  doors.forEach(([k, d], i) => {
    const x = M + i * 3.07;
    box(s, x, 1.65, 2.85, 2.3, i === 0 ? HEX.accent1 : HEX.accent5);
    head(s, k, { x: x + 0.25, y: 1.85, w: 2.4, h: 0.75, fontSize: 32, color: i === 0 ? INK : WHITE });
    txt(s, d, { x: x + 0.25, y: 2.7, w: 2.4, h: 1.1, fontSize: 14, color: i === 0 ? INK : SMOKE });
  });
  label(s, "WHAT WE NEED NEXT", { x: M, y: 4.35, w: 6, h: 0.3, color: Y });
  const next = [
    ["Name and registration", "lock the final name; start CAC and SCUML"],
    ["3 placement partners", "companies ready to host Cohort 01"],
    ["Supply partners", "corporate giving drives to keep stock flowing"],
    ["First operator conversations", "Lagos spaces: malls, hubs, retailers"],
  ];
  next.forEach(([a, b], i) => {
    const x = M + (i % 2) * 6.15, y = 4.8 + Math.floor(i / 2) * 0.95;
    circleNum(s, x, y, 0.5, String(i + 1));
    txt(s, [{ text: a, options: { bold: true, color: WHITE, breakLine: true } }, { text: b, options: { color: SMOKE } }], { x: x + 0.7, y: y - 0.05, w: 5.2, h: 0.85, fontSize: 14 });
  });
  s.addNotes("There are four ways to join: apply, sponsor, host or operate. What we need now: the final name and registration, three placement partners for Cohort 01, supply partners for giving drives, and the first operator conversations in Lagos. The concept preview website shows how both sites would look.");
}

// 19 — Close
{
  const s = slide("X_TITLE", "Structure and plan");
  crossX(s, 10.9, 3.75, 6.2, 1.15, "FFFFFF", HEX.accent1);
  s.addText([{ text: "THANK " }, { text: "YOU", options: { color: Y } }], { placeholder: "title" });
  s.addText("x.store: Quality, at its cheapest.  ·  x.org: Build the builders.\nConcept preview site: [preview link]  ·  Contact: [name, email]", { placeholder: "body" });
  s.addNotes("Close on the two lines: x.store, quality at its cheapest; x.org, build the builders. Share the preview site link and contact details.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
