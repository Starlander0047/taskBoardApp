import React from "react";
import { render, screen } from "@testing-library/react";
import Task from "../Task";

describe("Task component", () => {
  const mockTask = {
    title: "Test Task",
    value: "Do something important",
    status: "Todo",
    assigned: ["Asad"],
  };

  it("renders task title and value", () => {
    render(<Task task={mockTask} />);
    expect(screen.getByText(/test task/i)).toBeInTheDocument();
    expect(screen.getByText(/do something important/i)).toBeInTheDocument();
  });

  it("renders task status", () => {
    render(<Task task={mockTask} />);
    expect(screen.getByText(/Todo/i)).toBeInTheDocument();
  });
});