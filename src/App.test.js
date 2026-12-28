import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

describe("App Component", () => {
  test("renders navigation links", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: /home/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /restaurants/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /my bookings/i })
    ).toBeInTheDocument();
  });

  test("renders footer", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/all rights reserved/i)
    ).toBeInTheDocument();
  });
});