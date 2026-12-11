import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { solvePuzzle } from "./solver.js";

describe("Puzzle Solver", () => {
  it("should return correct answer from PortaOne example", () => {
    const result = solvePuzzle([
      "608017",
      "248460",
      "962282",
      "994725",
      "177092",
    ]);

    assert.strictEqual(result, "24846080177092");
  });

  it("should return the same string when only one fragment is provided", () => {
    const result = solvePuzzle(["123456"]);

    assert.strictEqual(result, "123456");
  });

  it("should return the first string when no combinations are possible", () => {
    const result = solvePuzzle(["123456", "789021", "345690"]);

    assert.strictEqual(result, "123456");
  });

  it("should return the longest possible combination when multiple paths exist", () => {
    const result = solvePuzzle(["1122", "2299", "2233", "3344"]);

    assert.strictEqual(result, "11223344");
  });

  it("should correctly merge fragments of different length", () => {
    const result = solvePuzzle(["1122", "2233445566778899", "990055", "556"]);

    assert.strictEqual(result, "11223344556677889900556");
  });

  it("should throw an error when input array is empty", () => {
    assert.throws(() => {
      solvePuzzle([]);
    }, /Fragments list is empty/);
  });

  it("should throw an error when one of input fragments contains not only digits", () => {
    const fragments = ["apple", "123456"];

    assert.throws(() => {
      solvePuzzle(fragments);
    }, /must contain only digits/);
  });

  it("should throw an error when one of input fragments is too short", () => {
    const fragments = ["12", "123456"];

    assert.throws(() => {
      solvePuzzle(fragments);
    }, /Every fragment must contain at least 3 digits/);
  });
});
