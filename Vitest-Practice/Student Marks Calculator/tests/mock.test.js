import { describe, it, expect, vi } from "vitest";

describe("Mocking Practice", () => {

  it("checks whether a mock function was called", () => {
    const sendEmail = vi.fn();

    sendEmail("student@example.com");

    expect(sendEmail).toHaveBeenCalled();
  });

  it("checks how many times a function was called", () => {
    const sendEmail = vi.fn();

    sendEmail("student1@example.com");
    sendEmail("student2@example.com");

    expect(sendEmail).toHaveBeenCalledTimes(2);
  });

  it("checks the arguments passed to a function", () => {
    const sendEmail = vi.fn();

    sendEmail("student@example.com");

    expect(sendEmail).toHaveBeenCalledWith("student@example.com");
  });

});