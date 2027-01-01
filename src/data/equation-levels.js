/**
 * Equation Escape — 7 Middle/High School & GED/ACT/SAT Math Worlds (Ages 11-18)
 * Includes dynamic SVG Coordinate Planes, Right-Triangle Geometry Diagrams, Bar Charts & Step Hints!
 */

function makeQuips(name, extra) {
  return [
    ...extra,
    "I like hamburgers—especially at 25% off! Calculate that fast!",
    `Halt! ${name} locked the dungeon door with an algebra seal!`,
    "Hehehe! Did you remember PEMDAS, or did you add before multiplying?!",
    "Wait up! My slope is rising faster than your combo meter!",
    "Hold still! Let's see if you know your Pythagorean theorem!",
    "Need help? Tap the Hint Scroll or Formula Card anytime!",
    "Bet you can't solve these GED/SAT seals before I catch up!"
  ];
}

function makeDefeatQuips(name) {
  return [
    `Whoa! You shattered every equation seal—way too sharp for ${name}!`,
    "Hmph! My slope-intercept trap didn't even slow you down!",
    "No fair! You're totally ready to crush the GED, ACT, and SAT!",
    `${name} tips its hat—that was some serious math mastery!`
  ];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function numericChoices(ans, spread = 6, prefix = "", suffix = "") {
  const set = new Set([ans]);
  let guard = 0;
  while (set.size < 4 && guard < 50) {
    guard++;
    const cand = ans + randInt(-spread, spread);
    if (cand !== ans) set.add(cand);
  }
  return shuffle(Array.from(set)).map((n) => `${prefix}${n}${suffix}`);
}

function svgSlopeGraph(m, b) {
  // 200x140 SVG coordinate grid from x=-4..4, y=-4..4
  const mapX = (x) => 100 + x * 20;
  const mapY = (y) => 70 - y * 14;
  const x1 = -4, y1 = m * x1 + b;
  const x2 = 4, y2 = m * x2 + b;
  return `<svg viewBox="0 0 200 140" width="210" height="145" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
    ${[-3,-2,-1,1,2,3].map((v) => `<line x1="${mapX(v)}" y1="6" x2="${mapX(v)}" y2="134" stroke="#e2e8f0" stroke-width="1"/>`).join("")}
    ${[-3,-2,-1,1,2,3].map((v) => `<line x1="12" y1="${mapY(v)}" x2="188" y2="${mapY(v)}" stroke="#e2e8f0" stroke-width="1"/>`).join("")}
    <line x1="12" y1="70" x2="188" y2="70" stroke="#1b2a4a" stroke-width="2"/>
    <line x1="100" y1="6" x2="100" y2="134" stroke="#1b2a4a" stroke-width="2"/>
    <line x1="${mapX(x1)}" y1="${mapY(y1)}" x2="${mapX(x2)}" y2="${mapY(y2)}" stroke="#2563eb" stroke-width="3"/>
    <circle cx="${mapX(0)}" cy="${mapY(b)}" r="4.5" fill="#ef4444"/>
    <circle cx="${mapX(1)}" cy="${mapY(m + b)}" r="4.5" fill="#10b981"/>
    <text x="184" y="65" font-size="9" font-family="monospace" fill="#1b2a4a">x</text>
    <text x="105" y="14" font-size="9" font-family="monospace" fill="#1b2a4a">y</text>
  </svg>`;
}

function svgRightTriangle(a, b) {
  return `<svg viewBox="0 0 200 125" width="200" height="125" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
    <polygon points="40,100 160,100 40,25" fill="#dbeafe" stroke="#1b2a4a" stroke-width="3"/>
    <rect x="40" y="88" width="12" height="12" fill="none" stroke="#1b2a4a" stroke-width="2"/>
    <text x="20" y="66" font-size="14" font-weight="bold" font-family="monospace" fill="#1b2a4a">${a}</text>
    <text x="95" y="117" font-size="14" font-weight="bold" font-family="monospace" fill="#1b2a4a">${b}</text>
    <text x="108" y="55" font-size="15" font-weight="bold" font-family="monospace" fill="#dc2626">c = ?</text>
  </svg>`;
}

function svgBarChart(labels, vals) {
  const maxV = Math.max(...vals, 10);
  return `<svg viewBox="0 0 220 120" width="220" height="120" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
    ${vals.map((v, i) => {
      const h = Math.round((v / maxV) * 74);
      const x = 22 + i * 46;
      const y = 96 - h;
      const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ec4899"];
      return `<rect x="${x}" y="${y}" width="30" height="${h}" fill="${colors[i % 4]}" stroke="#1b2a4a" stroke-width="2"/>
              <text x="${x + 15}" y="${y - 4}" text-anchor="middle" font-size="11" font-weight="bold" font-family="monospace">${v}</text>
              <text x="${x + 15}" y="111" text-anchor="middle" font-size="10" font-family="monospace">${labels[i]}</text>`;
    }).join("")}
  </svg>`;
}

export function generateEquationQuestion(levelId) {
  if (levelId === "ratios") {
    const mode = randInt(0, 2);
    if (mode === 0) {
      const price = [20, 40, 60, 80, 100][randInt(0, 4)];
      const pct = [10, 20, 25, 50][randInt(0, 3)];
      const sale = price - (price * pct) / 100;
      return {
        prompt: `A $${price} hoodie is ${pct}% OFF. What is the sale price?`,
        hint: `Find ${pct}% of $${price} (= $${(price * pct) / 100}), then subtract from $${price}!`,
        answer: `$${sale}`,
        choices: numericChoices(sale, 12, "$")
      };
    }
    if (mode === 1) {
      const k = randInt(2, 5);
      const a = randInt(2, 5);
      const b = randInt(3, 7);
      return {
        prompt: `Solve the proportion:  ${a} / ${b}  =  ${a * k} / x`,
        hint: `Notice ${a} × ${k} = ${a * k}, so multiply ${b} × ${k} too!`,
        answer: String(b * k),
        choices: numericChoices(b * k, 6)
      };
    }
    const items = [
      { f: "3/4", p: "75%", wrong: ["34%", "60%", "80%"], hint: "3 ÷ 4 = 0.75 = 75%" },
      { f: "2/5", p: "40%", wrong: ["25%", "20%", "50%"], hint: "2 ÷ 5 = 0.40 = 40%" },
      { f: "7/20", p: "35%", wrong: ["70%", "27%", "14%"], hint: "Multiply top & bottom by 5 → 35/100" }
    ];
    const it = items[randInt(0, items.length - 1)];
    return {
      prompt: `Convert the fraction ${it.f} into a percentage:`,
      hint: it.hint,
      answer: it.p,
      choices: shuffle([it.p, ...it.wrong])
    };
  }

  if (levelId === "exponents") {
    const mode = randInt(0, 2);
    if (mode === 0) {
      const a = randInt(2, 6);
      const b = randInt(2, 5);
      const c = randInt(2, 4);
      const ans = a + b * c;
      return {
        prompt: `Evaluate using PEMDAS:  ${a} + ${b} × ${c}`,
        hint: `Multiply FIRST (${b} × ${c} = ${b * c}), then add ${a}!`,
        answer: String(ans),
        choices: numericChoices(ans, 8)
      };
    }
    if (mode === 1) {
      const base = randInt(2, 5);
      const exp = base <= 3 ? randInt(2, 4) : 2;
      const ans = Math.pow(base, exp);
      return {
        prompt: `Evaluate the exponent:  ${base}^${exp}`,
        hint: `Multiply ${base} by itself ${exp} times!`,
        answer: String(ans),
        choices: numericChoices(ans, 10)
      };
    }
    const n = randInt(4, 12);
    return {
      prompt: `What is √${n * n} + (-3)?`,
      hint: `√${n * n} = ${n}. Then ${n} + (-3) = ${n - 3}!`,
      answer: String(n - 3),
      choices: numericChoices(n - 3, 5)
    };
  }

  if (levelId === "linear") {
    if (Math.random() < 0.5) {
      const m = [-2, -1, 1, 2][randInt(0, 3)];
      const b = randInt(-2, 2);
      const eq = `y = ${m === 1 ? "" : m === -1 ? "-" : m}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`;
      const wrong = Array.from(new Set([
        `y = ${-m === 1 ? "" : -m === -1 ? "-" : -m}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`,
        `y = ${m === 1 ? "" : m === -1 ? "-" : m}x ${b >= 0 ? `- ${b + 1}` : `+ ${Math.abs(b) + 1}`}`,
        `y = ${m + 2 === 1 ? "" : m + 2}x + ${b + 2}`,
        `y = ${m - 2}x - 3`
      ].filter((w) => w !== eq))).slice(0, 3);
      return {
        prompt: `Find the equation of this graphed line (y = mx + b):`,
        svg: svgSlopeGraph(m, b),
        hint: `Red dot is y-intercept b = ${b}. From red to green dot, rise/run slope m = ${m}!`,
        answer: eq,
        choices: shuffle([eq, ...wrong])
      };
    }
    const a = randInt(2, 6);
    const x = randInt(2, 9);
    const k = randInt(3, 11);
    const rhs = a * x - k;
    return {
      prompt: `Solve for x:   ${a}x - ${k} = ${rhs}`,
      hint: `Step 1: Add ${k} to both sides (${a}x = ${rhs + k}). Step 2: Divide by ${a}!`,
      answer: `x = ${x}`,
      choices: numericChoices(x, 4, "x = ")
    };
  }

  if (levelId === "quadratics") {
    if (Math.random() < 0.55) {
      const r1 = randInt(2, 5);
      const r2 = randInt(2, 6);
      const b = r1 + r2;
      const c = r1 * r2;
      const ans = `(x + ${r1})(x + ${r2})`;
      const wrong = Array.from(new Set([
        `(x + ${r1 + 1})(x + ${r2})`,
        `(x - ${r1})(x - ${r2})`,
        `(x + 1)(x + ${c})`,
        `(x + ${r1})(x - ${r2})`
      ].filter((w) => w !== ans))).slice(0, 3);
      return {
        prompt: `Factor the quadratic:  x² + ${b}x + ${c}`,
        hint: `Find two numbers that ADD to ${b} and MULTIPLY to ${c} (${r1} and ${r2})!`,
        answer: ans,
        choices: shuffle([ans, ...wrong])
      };
    }
    const x = randInt(2, 6);
    const ans = x * x + 2 * x;
    return {
      prompt: `If f(x) = x² + 2x, find f(${x}):`,
      hint: `Plug in ${x}: (${x})² + 2(${x}) = ${x * x} + ${2 * x}!`,
      answer: String(ans),
      choices: numericChoices(ans, 8)
    };
  }

  if (levelId === "geometry") {
    if (Math.random() < 0.55) {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
      const [a, b, c] = triples[randInt(0, triples.length - 1)];
      return {
        prompt: `Use Pythagorean Theorem (a² + b² = c²) to find hypotenuse c:`,
        svg: svgRightTriangle(a, b),
        hint: `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}. Take the square root of ${c * c}!`,
        answer: String(c),
        choices: numericChoices(c, 4)
      };
    }
    const a1 = randInt(35, 75);
    const a2 = randInt(35, 75);
    const a3 = 180 - a1 - a2;
    return {
      prompt: `A triangle has angles ${a1}° and ${a2}°. What is the 3rd angle?`,
      hint: `All angles in a triangle always add up to 180°!`,
      answer: `${a3}°`,
      choices: numericChoices(a3, 15, "", "°")
    };
  }

  if (levelId === "stats") {
    const mode = randInt(0, 3);
    if (mode === 0) {
      const vals = [randInt(4, 12), randInt(4, 12), randInt(4, 12), randInt(4, 12)];
      const sum = vals.reduce((s, v) => s + v, 0);
      const rem = sum % 4;
      if (rem !== 0) vals[0] += 4 - rem;
      const mean = vals.reduce((s, v) => s + v, 0) / 4;
      return {
        prompt: `Find the MEAN (average) of the 4 test scores shown:`,
        svg: svgBarChart(["T1", "T2", "T3", "T4"], vals),
        hint: `Add all 4 bars (${vals.join(" + ")} = ${mean * 4}), then divide by 4!`,
        answer: String(mean),
        choices: numericChoices(mean, 4)
      };
    }
    if (mode === 1) {
      const vals = [randInt(3, 14), randInt(3, 14), randInt(3, 14), randInt(3, 14), randInt(3, 14)];
      const sorted = [...vals].sort((a, b) => a - b);
      const med = sorted[2];
      return {
        prompt: `Find the MEDIAN (middle value) of: ${vals.join(", ")}`,
        hint: `Sort them in order (${sorted.join(", ")}). The middle number is ${med}!`,
        answer: String(med),
        choices: numericChoices(med, 4)
      };
    }
    if (mode === 2) {
      const vals = [randInt(3, 15), randInt(3, 15), randInt(3, 15), randInt(3, 15)];
      const range = Math.max(...vals) - Math.min(...vals);
      return {
        prompt: `Find the RANGE (max − min) of the 4 bars shown:`,
        svg: svgBarChart(["A", "B", "C", "D"], vals),
        hint: `Highest bar (${Math.max(...vals)}) minus lowest bar (${Math.min(...vals)}) = ${range}!`,
        answer: String(range),
        choices: numericChoices(range, 4)
      };
    }
    const probBank = [
      { prompt: "A bag has 3 red and 5 blue marbles. What is the probability of drawing RED?", hint: "3 red out of 3 + 5 = 8 total → 3/8!", answer: "3/8", wrong: ["5/8", "3/5", "1/3"] },
      { prompt: "You flip a fair coin twice. What is the probability of getting TWO HEADS?", hint: "1/2 × 1/2 = 1/4!", answer: "1/4", wrong: ["1/2", "3/4", "1/3"] },
      { prompt: "You roll a fair 6-sided die. What is the probability of rolling a number > 4?", hint: "Numbers > 4 are {5, 6} → 2/6 = 1/3!", answer: "1/3", wrong: ["1/2", "1/6", "2/3"] },
      { prompt: "A spinner has 4 equal slices (1, 2, 3, 4). What is the probability of landing on an ODD number?", hint: "Odd slices are {1, 3} → 2/4 = 1/2!", answer: "1/2", wrong: ["1/4", "3/4", "1/3"] }
    ];
    const pItem = probBank[randInt(0, probBank.length - 1)];
    return { prompt: pItem.prompt, hint: pItem.hint, answer: pItem.answer, choices: shuffle([pItem.answer, ...pItem.wrong]) };
  }

  // LV 7: ACT/SAT Multi-Step Word Problems (16 unique problems with non-repeating bag!)
  const bank = [
    { prompt: "A train travels at 60 mph for 2.5 hours. How many miles does it cover?", hint: "Distance = Rate × Time → 60 × 2.5 = 150 miles!", answer: "150 miles", wrong: ["120 miles", "180 miles", "135 miles"] },
    { prompt: "If 3x + y = 19 and y = 4, what is the value of x?", hint: "Substitute y = 4: 3x + 4 = 19 → 3x = 15 → x = 5!", answer: "5", wrong: ["4", "6", "7"] },
    { prompt: "A circle has radius r = 5. What is its area (A = πr²)?", hint: "Plug r = 5 into πr² → π × 5² = 25π!", answer: "25π", wrong: ["10π", "5π", "50π"] },
    { prompt: "You roll a fair 6-sided die. What is the probability of rolling an EVEN number?", hint: "Even numbers are {2, 4, 6} → 3 out of 6 = 1/2!", answer: "1/2", wrong: ["1/3", "1/6", "2/3"] },
    { prompt: "Sales tax is 15%. How much tax do you pay on a $40 video game?", hint: "10% of $40 is $4, 5% is $2 → 15% is $6!", answer: "$6", wrong: ["$4", "$8", "$10"] },
    { prompt: "A $60 jacket is 25% off. What is the sale price?", hint: "25% of $60 is $15 → $60 − $15 = $45!", answer: "$45", wrong: ["$40", "$48", "$35"] },
    { prompt: "If f(x) = 2x² − 3, what is f(4)?", hint: "2(4²) − 3 = 2(16) − 3 = 32 − 3 = 29!", answer: "29", wrong: ["25", "13", "35"] },
    { prompt: "A rectangle has perimeter 30 and length 9. What is its width?", hint: "2(9) + 2w = 30 → 2w = 12 → w = 6!", answer: "6", wrong: ["12", "5", "7"] },
    { prompt: "What is the slope of the line passing through (2, 3) and (6, 11)?", hint: "m = (11 − 3) / (6 − 2) = 8 / 4 = 2!", answer: "2", wrong: ["4", "1/2", "3"] },
    { prompt: "Solve for x: 5(x − 2) = 25", hint: "Divide both sides by 5: x − 2 = 5 → x = 7!", answer: "7", wrong: ["5", "9", "3"] },
    { prompt: "A triangle has angles 45° and 65°. What is the third angle?", hint: "180° − (45° + 65°) = 180° − 110° = 70°!", answer: "70°", wrong: ["60°", "80°", "75°"] },
    { prompt: "If 4 notebooks cost $10, how much do 10 notebooks cost?", hint: "Each notebook is $2.50 → 10 × $2.50 = $25!", answer: "$25", wrong: ["$20", "$24", "$30"] },
    { prompt: "Simplify: (x³)(x⁴)", hint: "When multiplying same bases, ADD exponents: 3 + 4 = 7 → x⁷!", answer: "x⁷", wrong: ["x¹²", "2x⁷", "x¹"] },
    { prompt: "A car uses 3 gallons of gas to go 96 miles. What is its mpg?", hint: "96 ÷ 3 = 32 miles per gallon!", answer: "32 mpg", wrong: ["28 mpg", "36 mpg", "30 mpg"] },
    { prompt: "If 2x + 3y = 18 and x = 3, what is y?", hint: "2(3) + 3y = 18 → 6 + 3y = 18 → 3y = 12 → y = 4!", answer: "4", wrong: ["3", "5", "6"] },
    { prompt: "What is the circumference of a circle with diameter d = 10 (C = πd)?", hint: "C = π × 10 = 10π!", answer: "10π", wrong: ["25π", "5π", "20π"] }
  ];
  if (!generateEquationQuestion._lv7Bag || generateEquationQuestion._lv7Bag.length === 0) {
    generateEquationQuestion._lv7Bag = shuffle(bank);
  }
  const item = generateEquationQuestion._lv7Bag.pop();
  return {
    prompt: item.prompt,
    hint: item.hint,
    answer: item.answer,
    choices: shuffle([item.answer, ...item.wrong])
  };
}

export const LEVELS = [
  {
    id: "ratios", index: 0, number: 1, name: "Ratio & Percent Bazaar", subtitle: "Fractions, percents & proportions!", badge: "6.RP–7.RP",
    focus: "Fractions, Percents, Discounts & Proportions", mazeW: 15, mazeH: 11, monsterCount: 3, questionsNeeded: 5, paceSec: 36,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/nursery_tiles.png",
    palette: { floorA: "#fff6e8", floorB: "#fbead4", wallFill: "#89b7e5", wallTop: "#b8d9f8", wallStroke: "#3e6494", accent: "#f59e0b", badgeBg: "#fef3c7" },
    monsters: [{ id: "teddy", name: "Discount Teddy", sprite: "./assets/sprites/monsters/sleepy-teddy.png", quips: makeQuips("Discount Teddy", ["25% off giant burgers! Calculate the sale price!", "Can you solve my ratio before I catch you?!", "Bazaar math duel—GO!"]), defeatQuips: makeDefeatQuips("Discount Teddy") }],
    boss: { id: "mimic", name: "Merchant Mimic", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Merchant Mimic", ["CLINK! Convert my fractions into percents!", "Proportions unlock the Bazaar gate!", "Merchant Boss battle!"]), defeatQuips: makeDefeatQuips("Merchant Mimic") }
  },
  {
    id: "exponents", index: 1, number: 2, name: "Exponent Vault", subtitle: "PEMDAS, powers & roots!", badge: "6.EE–8.EE",
    focus: "Signed Integers, PEMDAS, Exponents & Roots", mazeW: 17, mazeH: 11, monsterCount: 4, questionsNeeded: 5, paceSec: 35,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/elementary_tiles.png",
    palette: { floorA: "#f4f6fb", floorB: "#e5ecf7", wallFill: "#4d78b8", wallTop: "#75a1de", wallStroke: "#243b63", accent: "#3b82f6", badgeBg: "#dbeafe" },
    monsters: [{ id: "goblin", name: "PEMDAS Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("PEMDAS Goblin", ["Parentheses, Exponents, Multiply, Divide!", "Don't add before you multiply!", "Power up your exponents!"]), defeatQuips: makeDefeatQuips("PEMDAS Goblin") }],
    boss: { id: "owl", name: "Vault Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Vault Owl", ["HOO! Square roots and powers guard this vault!", "Master PEMDAS to escape!", "Exponent Boss battle!"]), defeatQuips: makeDefeatQuips("Vault Owl") }
  },
  {
    id: "linear", index: 2, number: 3, name: "Slope & Line Canyon", subtitle: "Solve equations & read y=mx+b!", badge: "Algebra I",
    focus: "Multi-Step Linear Equations & Slope Graphs", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/highschool_tiles.png",
    palette: { floorA: "#f3f4f6", floorB: "#e5e7eb", wallFill: "#4f6d9a", wallTop: "#7393c2", wallStroke: "#25344d", accent: "#10b981", badgeBg: "#d1fae5" },
    monsters: [{ id: "imp", name: "Slope Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Slope Imp", ["Rise over run! Read my graphed line!", "Solve 3x - 7 = 14 before I zoom past!", "Slope Canyon duel!"]), defeatQuips: makeDefeatQuips("Slope Imp") }],
    boss: { id: "dragon", name: "Linear Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Linear Dragon", ["ROAR! Match my y = mx + b line!", "Find the y-intercept and slope fast!", "Linear Boss battle!"]), defeatQuips: makeDefeatQuips("Linear Dragon") }
  },
  {
    id: "quadratics", index: 3, number: 4, name: "Quadratic Fortress", subtitle: "Factoring & f(x) functions!", badge: "Algebra II",
    focus: "Factoring Quadratics & Functions f(x)", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 40,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/college_tiles.png",
    palette: { floorA: "#faf5eb", floorB: "#efe4d1", wallFill: "#8b5a3c", wallTop: "#b57c58", wallStroke: "#4a2c1a", accent: "#d97706", badgeBg: "#fef3c7" },
    monsters: [{ id: "mimic2", name: "Parabola Phantom", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Parabola Phantom", ["Factor x² + 5x + 6 to crack my armor!", "Plug into f(x) and watch the sparks fly!", "Quadratic Fortress challenge!"]), defeatQuips: makeDefeatQuips("Parabola Phantom") }],
    boss: { id: "count", name: "Count Quadratic", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Count Quadratic", ["I vant to factor your polynomials! Ah ah ah!", "Two numbers that add to b and multiply to c!", "Quadratic Boss!"]), defeatQuips: makeDefeatQuips("Count Quadratic") }
  },
  {
    id: "geometry", index: 4, number: 5, name: "Geometry Citadel", subtitle: "Pythagorean theorem & angles!", badge: "Geometry",
    focus: "Pythagorean Theorem, Angles & Triangles", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/workplace_tiles.png",
    palette: { floorA: "#eef2f6", floorB: "#dfe7ef", wallFill: "#5c6f82", wallTop: "#8399ae", wallStroke: "#2c3844", accent: "#0ea5e9", badgeBg: "#e0f2fe" },
    monsters: [{ id: "owl2", name: "Pythagoras Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Pythagoras Owl", ["a² + b² = c²! Find the hypotenuse!", "Triangle angles always total 180°!", "Geometry Citadel awaits!"]), defeatQuips: makeDefeatQuips("Pythagoras Owl") }],
    boss: { id: "dragon2", name: "Citadel Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Citadel Dragon", ["Check the Formula Sheet if you need it!", "Solve every triangle seal to pass!", "Geometry Boss battle!"]), defeatQuips: makeDefeatQuips("Citadel Dragon") }
  },
  {
    id: "stats", index: 5, number: 6, name: "Data & Probability Lab", subtitle: "Charts, means & odds!", badge: "Stats",
    focus: "Reading Bar Charts, Mean/Median & Probability", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/dungeon_tiles.png",
    palette: { floorA: "#e6e2ec", floorB: "#d6d0e0", wallFill: "#5e5478", wallTop: "#7f73a1", wallStroke: "#2e2740", accent: "#f97316", badgeBg: "#ffedd5" },
    monsters: [{ id: "imp2", name: "Histogram Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Histogram Imp", ["Add the bars and divide by 4 to find the mean!", "Data charts are pure ACT/GED gold!", "Stats Lab showdown!"]), defeatQuips: makeDefeatQuips("Histogram Imp") }],
    boss: { id: "goblin2", name: "Probability Boss", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Probability Boss", ["What are the odds you outrun me?!", "Read those charts with laser precision!", "Stats Boss battle!"]), defeatQuips: makeDefeatQuips("Probability Boss") }
  },
  {
    id: "actsat", index: 6, number: 7, name: "ACT/SAT Boss Tower", subtitle: "Real-world exam synthesis!", badge: "GED/ACT/SAT",
    focus: "Multi-Step GED, ACT & SAT Word Problems", mazeW: 23, mazeH: 17, monsterCount: 5, questionsNeeded: 6, paceSec: 44,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/vampire_tiles.png",
    palette: { floorA: "#f2e7ee", floorB: "#e5d5df", wallFill: "#742a4a", wallTop: "#9b3d66", wallStroke: "#3b1124", accent: "#a855f7", badgeBg: "#f3e8ff" },
    monsters: [{ id: "dragon3", name: "Exam-Prep Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Exam-Prep Dragon", ["Distance = Rate × Time! Ready for the Tower?!", "Use your Formula Card & crush these word problems!", "Final Tower warm-up!"]), defeatQuips: makeDefeatQuips("Exam-Prep Dragon") }],
    boss: { id: "count2", name: "Grand Equation Count", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Grand Equation Count", ["Final Boss! Conquer these GED/ACT/SAT challenges!", "Show me your complete math mastery!", "Grand Victory awaits!"]), defeatQuips: makeDefeatQuips("Grand Equation Count") }
  }
];

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
