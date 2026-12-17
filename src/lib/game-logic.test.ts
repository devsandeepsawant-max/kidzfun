import { describe, it, expect } from "vitest";
import {
  createMathRound,
  checkMathAnswer,
  filterWorldsByAge,
  validateStarterPass,
} from "./game-logic";
import { LEARNING_WORLDS } from "./kidsfun-data";

describe("createMathRound", () => {
  it("generates 6 distinct options containing the exact answer", () => {
    const round = createMathRound("sprouts");
    expect(round.options).toHaveLength(6);
    expect(new Set(round.options).size).toBe(6);
    expect(round.options).toContain(round.answer);
    expect(round.prompt.length).toBeGreaterThan(0);
  });

  it("supports explorer difficulty with larger sums or multiplication", () => {
    const round = createMathRound("inventors");
    expect(round.options).toHaveLength(6);
    expect(round.options).toContain(round.answer);
    expect(round.answer).toBeGreaterThan(0);
  });
});

describe("checkMathAnswer", () => {
  it("returns true only when picked value matches round answer", () => {
    const round = createMathRound("builders");
    expect(checkMathAnswer(round, round.answer)).toBe(true);
    const wrong = round.options.find((opt) => opt !== round.answer)!;
    expect(checkMathAnswer(round, wrong)).toBe(false);
  });
});

describe("filterWorldsByAge", () => {
  it("returns only worlds matching the requested age band", () => {
    const filtered = filterWorldsByAge(LEARNING_WORLDS, "3-5");
    expect(filtered.length).toBeGreaterThanOrEqual(3);
    expect(filtered.every((w) => w.ageBands.includes("3-5"))).toBe(true);
  });
});

describe("validateStarterPass", () => {
  it("rejects empty child name or invalid email", () => {
    const badName = validateStarterPass({
      childName: "  ",
      parentEmail: "parent@example.com",
      ageBand: "6-8",
    });
    expect(badName.valid).toBe(false);
    expect(badName.errors.childName).toBeDefined();

    const badEmail = validateStarterPass({
      childName: "Maya",
      parentEmail: "not-an-email",
      ageBand: "6-8",
    });
    expect(badEmail.valid).toBe(false);
    expect(badEmail.errors.parentEmail).toBeDefined();
  });

  it("accepts clean valid input", () => {
    const ok = validateStarterPass({
      childName: "Maya",
      parentEmail: "parent@example.com",
      ageBand: "6-8",
    });
    expect(ok.valid).toBe(true);
    expect(ok.errors).toEqual({});
  });
});

