import React from "react";
import { render, screen } from "@testing-library/react";
import Navbar from "../Navbar";

describe("Navbar component", () => {
  it("renders navbar", () => {
    render(<Navbar />);
    expect(screen.getByRole("Logout")).toBeInTheDocument();
  });

});