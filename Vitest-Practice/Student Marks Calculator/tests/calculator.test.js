import { describe, it, expect } from "vitest";

import {
  calculateTotal,
  calculatePercentage,
  calculateGrade,
  isPassed,
  validateMarks
} from "../src/calculator.js";

describe("Student Marks Calculator", () => {

  // Total marks tests
  describe("calculateTotal", () => {
    it("calculates total marks correctly", () => {
      expect(calculateTotal([80, 75, 90, 85, 70])).toBe(400);
    });

    it("calculates total for zero marks", () => {
      expect(calculateTotal([0, 0, 0])).toBe(0);
    });

    it("calculates total for a single subject", () => {
      expect(calculateTotal([80])).toBe(80);
    });
  });

  // Percentage tests
  describe("calculatePercentage", () => {
    it("calculates percentage correctly", () => {
      expect(calculatePercentage([80, 70, 90])).toBe(80);
    });

    it("calculates 100 percent", () => {
      expect(calculatePercentage([100, 100])).toBe(100);
    });
  });

  // Grade tests
  describe("calculateGrade", () => {
    it("returns F for 39 percent", () => {
        expect(calculateGrade(39)).toBe("F");
    });
    it("returns D for 40 percent", () => {
        expect(calculateGrade(40)).toBe("D");
    });
    it("returns B for 89 percent", () => {
        expect(calculateGrade(89)).toBe("B");
    });
    it("returns A for 100 percent", () => {
        expect(calculateGrade(100)).toBe("A");
    });
  });

  // Pass/fail tests
  describe("isPassed", () => {
    it("returns true when all subjects are passed", () => {
      expect(isPassed([40, 50, 60])).toBe(true);
    });

    it("returns false when a subject is failed", () => {
      expect(isPassed([40, 20, 60])).toBe(false);
    });
  });

  // Validation tests
  describe("validateMarks", () => {
    it("accepts valid marks", () => {
      expect(validateMarks([80, 70, 90])).toBe(true);
    });

    it("rejects marks above 100", () => {
      expect(() => validateMarks([120, 80])).toThrow();
    });

    it("rejects negative marks", () => {
      expect(() => validateMarks([-10, 80])).toThrow();
    });

    it("rejects an empty array", () => {
      expect(() => validateMarks([])).toThrow();
    });

    it("rejects non-array input", () => {
      expect(() => validateMarks("80,70")).toThrow();
    });
  });

});