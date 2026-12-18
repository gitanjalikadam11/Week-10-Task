import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Student from "./Student";

describe("Student Component", () => {

  it("allows users to enter a student name", async () => {
  const user = userEvent.setup();

  render(<Student />);

  const nameInput = screen.getByLabelText("Student Name");

  await user.type(nameInput, "Gitanjali");

  expect(nameInput).toHaveValue("Gitanjali");
  });

  it("shows error when form fields are empty", async () => {
  const user = userEvent.setup();

  render(<Student />);

  await user.click(
    screen.getByRole("button", { name: "Add Student" })
  );

  expect(screen.getByRole("alert"))
    .toHaveTextContent("Please fill all fields");
  });

  it("adds a student successfully", async () => {
  const user = userEvent.setup();

  render(<Student />);

  await user.type(
    screen.getByLabelText("Student Name"),
    "Rahul"
  );

  await user.type(
    screen.getByLabelText("Email"),
    "rahul@example.com"
  );

  await user.click(
    screen.getByRole("button", { name: "Add Student" })
  );

  expect(
    screen.getByText("Rahul - rahul@example.com")
  ).toBeInTheDocument();
  });

});