import { describe, it, expect } from "vitest";

describe("Vitest Matchers Practice", () => {

  it("checks exact values", () => {
    expect(10).toBe(10);
  });

  it("checks arrays", () => {
    expect([1, 2, 3]).toEqual([1, 2, 3]);
  });

  it("checks truthy values", () => {
    expect("Hello").toBeTruthy();
  });

  it("checks falsy values", () => {
    expect(0).toBeFalsy();
  });

  it("checks array contains a value", () => {
    expect(["Python", "JavaScript"]).toContain("Python");
  });

  it("checks greater than", () => {
    expect(100).toBeGreaterThan(50);
  });

  it("checks less than", () => {
    expect(20).toBeLessThan(50);
  });

  it("checks an error", () => {
    const errorFunction = () => {
      throw new Error("Something went wrong");
    };

    expect(errorFunction).toThrow("Something went wrong");
  });

});