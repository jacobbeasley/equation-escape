import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { GAME_CONFIG } from "../src/config.js";
import { LEVELS, LEVEL_LESSONS, generateEquationQuestion } from "../src/data/equation-levels.js";
import { generateLevelMaze, findPath } from "../src/maze-gen.js";
import { createProfile, loadState, setResumeScene, addHallOfFameEntry, STORAGE_KEY } from "../src/storage.js";

function makeMemStorage() {
  const map = new Map();
  return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k) };
}

test("same-origin isolation guard: unique storageKey, cachePrefix, and manifest id", () => {
  assert.equal(GAME_CONFIG.storageKey, "eqe_game_state_v1");
  assert.equal(STORAGE_KEY, "eqe_game_state_v1");
  assert.equal(GAME_CONFIG.cachePrefix, "eqe-pwa-");
  const manifest = JSON.parse(fs.readFileSync(path.resolve("manifest.webmanifest"), "utf8"));
  assert.equal(manifest.id, "/equation-escape/");
  const sw = fs.readFileSync(path.resolve("sw.js"), "utf8");
  assert.ok(sw.includes('const CACHE_PREFIX = "eqe-pwa-"'));
});

test("all 7 Equation Escape worlds have valid mazes, sprites, 10+ quips, hints, and valid questions", () => {
  assert.equal(LEVELS.length, 7);
  for (const lvl of LEVELS) {
    const maze = generateLevelMaze(lvl, 2027);
    const p = findPath(maze.grid, maze.w, maze.h, maze.start.x, maze.start.y, maze.exit.x, maze.exit.y);
    assert.ok(p && p.length > 0, `Exit unreachable in ${lvl.id}`);
    for (const m of [...lvl.monsters, lvl.boss]) {
      assert.ok(m.quips.length >= 10);
      assert.ok(m.defeatQuips.length >= 4);
      assert.ok(fs.existsSync(path.resolve(m.sprite)));
    }
    for (let i = 0; i < 8; i++) {
      const q = generateEquationQuestion(lvl.id);
      assert.ok(q.prompt && q.answer && q.hint);
      assert.ok(q.choices.includes(q.answer));
      assert.equal(new Set(q.choices).size, q.choices.length);
    }
  }
});

test("all 7 Equation Escape worlds have valid lessons, clean linear graphs, and valid questions", () => {
  let totalSlides = 0;
  for (const lvl of LEVELS) {
    const slides = LEVEL_LESSONS[lvl.id];
    assert.ok(Array.isArray(slides) && slides.length === 3, `Expected 3 lesson slides for ${lvl.id}`);
    totalSlides += slides.length;
    for (const s of slides) {
      assert.ok(s.icon && s.title && Array.isArray(s.bullets) && s.bullets.length >= 2 && s.spoken);
    }
  }
  assert.equal(totalSlides, 21);

  let sawGraph = false;
  for (let i = 0; i < 60; i++) {
    const q = generateEquationQuestion("linear");
    for (const ch of q.choices) {
      assert.ok(!/\b0x\b/.test(ch), `Awkward 0x in choice: ${ch}`);
      assert.ok(!/[+-]\s*0\b/.test(ch), `Awkward +/- 0 in choice: ${ch}`);
    }
    if (q.svg) {
      sawGraph = true;
      for (const tick of ["-4", "-2", "2", "4"]) {
        assert.ok(q.svg.includes(`>${tick}<`), `Missing axis tick ${tick} in svgSlopeGraph`);
      }
    }
  }
  assert.ok(sawGraph, "Expected at least one graphed linear equation question");
});

test("profile & Hall of Fame storage", () => {
  const mem = makeMemStorage();
  const { profile } = createProfile("Ava", "ava", mem, 555);
  setResumeScene({ screen: "maze", profileId: profile.id, levelId: "ratios" }, mem);
  assert.equal(loadState(mem).resumeScene.screen, "maze");
  addHallOfFameEntry({ name: "Ava", heroId: "ava", stars: 26, levelReached: 7, levelName: "ACT/SAT Boss Tower", outcome: "victory" }, mem);
  assert.equal(loadState(mem).hallOfFame[0].stars, 26);
});
