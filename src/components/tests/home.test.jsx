import React from "react";
import { render, screen } from "@testing-library/react";
import Home from "../Home";

describe("Home component", () => {
  it("renders without crashing", () => {
    render(<Home />);
    expect(screen.getByText(/Welcome/i)).toBeInTheDocument();
  });

});