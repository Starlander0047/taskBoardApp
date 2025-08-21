import React from "react";
import { render, screen } from "@testing-library/react";
import Dashboard from "../Dashboard";

describe("Dashboard component", () => {
  it("renders dashboard heading", () => {
    render(<Dashboard />);
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
  });

});
// ********** Yaha par ek button bana kar test karna hai