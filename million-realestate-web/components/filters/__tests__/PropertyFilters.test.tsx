import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { PropertyFilters } from "../PropertyFilters";

const pushMock = jest.fn();

type MockSearchParams = {
  get: (key: string) => string | null;
  toString: () => string;
};

function createSearchParams(params: Record<string, string> = {}): MockSearchParams {
  const usp = new URLSearchParams(params);
  return {
    get: (key: string) => usp.get(key),
    toString: () => usp.toString(),
  };
}

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: pushMock,
  }),
  useSearchParams: () => createSearchParams(),
}));

describe("PropertyFilters", () => {
  beforeEach(() => {
    pushMock.mockClear();
  });

  test("submits filters and updates URL with name and address", () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const navigation = require("next/navigation") as {
      useSearchParams: () => MockSearchParams;
    };

    navigation.useSearchParams = () => createSearchParams();

    render(<PropertyFilters />);

    const nameInput = screen.getByPlaceholderText("Ex: xxxx ..");
    const addressInput = screen.getByPlaceholderText("City, Province...");

    fireEvent.change(nameInput, { target: { value: "Beach" } });
    fireEvent.change(addressInput, { target: { value: "Miami" } });

    const applyButton = screen.getByRole("button", { name: /aply/i });
    fireEvent.click(applyButton);

    expect(pushMock).toHaveBeenCalledWith("/?name=Beach&address=Miami");
  });

  test("clear button resets filters and redirects to root", () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const navigation = require("next/navigation") as {
      useSearchParams: () => MockSearchParams;
    };

    navigation.useSearchParams = () =>
      createSearchParams({
        name: "Something",
        address: "Somewhere",
        minPrice: "100000",
      });

    render(<PropertyFilters />);

    const clearButton = screen.getByRole("button", { name: /clear/i });
    fireEvent.click(clearButton);

    expect(pushMock).toHaveBeenCalledWith("/");
    expect(
      screen.getByPlaceholderText("Ex: xxxx ..") as HTMLInputElement
    ).toHaveValue("");
    expect(
      screen.getByPlaceholderText("City, Province...") as HTMLInputElement
    ).toHaveValue("");
  });

  test("shows error message when min price is greater than max price", () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const navigation = require("next/navigation") as {
      useSearchParams: () => MockSearchParams;
    };

    navigation.useSearchParams = () => createSearchParams();

    render(<PropertyFilters />);

    const minInput = screen.getByPlaceholderText("$200,000.00");
    const maxInput = screen.getByPlaceholderText("$600,000.00");

    fireEvent.change(minInput, { target: { value: "600000" } });
    fireEvent.change(maxInput, { target: { value: "100000" } });

    const applyButton = screen.getByRole("button", { name: /Aply/i });
    fireEvent.click(applyButton);

    expect(
      screen.getByText(/The minimum price cannot be higher than the maximum./i)
    ).toBeInTheDocument();
    expect(pushMock).not.toHaveBeenCalled();
  });
});
