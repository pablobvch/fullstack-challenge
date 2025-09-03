import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

global.fetch = jest.fn();

describe("App Component", () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test("loads and displays initial transactions", async () => {
    fetch.mockResolvedValueOnce({
      json: async () => [
        { id: 1, amount: 100, description: "Test transaction" },
      ],
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("$100 - Test transaction")).toBeInTheDocument();
    });
  });

  test("submits a new transaction and updates the list", async () => {
    fetch.mockResolvedValueOnce({
      json: async () => [],
    });

    render(<App />);

    fetch.mockResolvedValueOnce({
      json: async () => ({ id: 2, amount: 50, description: "New transaction" }),
    });

    fireEvent.change(screen.getByTestId("amount-input"), {
      target: { value: "50" },
    });
    fireEvent.change(screen.getByTestId("description-input"), {
      target: { value: "New transaction" },
    });

    fireEvent.click(screen.getByTestId("submit-button"));

    await waitFor(() => {
      expect(screen.getByText("$50 - New transaction")).toBeInTheDocument();
    });
  });
});
