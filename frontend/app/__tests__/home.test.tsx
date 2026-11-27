import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "../page";

describe("home page", () => {
  it("introduces Berith as a Christian matchmaking project", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /build a love rooted in faith/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/for adults 18\+/i)).toBeInTheDocument();
    expect(
      screen.getByText(/matching, messaging and the courtship features are still being built/i),
    ).toBeInTheDocument();
  });

  it("links visitors to account registration and sign-in", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: /join berith/i })).toHaveAttribute(
      "href",
      "/register",
    );
    expect(screen.getByRole("link", { name: /sign in/i })).toHaveAttribute(
      "href",
      "/login",
    );
  });
});
