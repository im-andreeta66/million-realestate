import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { Pagination } from "../../ui/Pagination";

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

describe("Pagination", () => {
  beforeEach(() => {
    pushMock.mockClear();
  });

  test("shows page 1 when there is no page param and disables Previous", () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const navigation = require("next/navigation") as {
      useSearchParams: () => MockSearchParams;
    };

    navigation.useSearchParams = () => createSearchParams();

    render(<Pagination hasNextPage={true} />);

    expect(screen.getByText(/Page 1/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /previous/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /next/i })).toBeEnabled();
  });

  test("click Next moves to next page and keeps other params", () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const navigation = require("next/navigation") as {
      useSearchParams: () => MockSearchParams;
    };

    navigation.useSearchParams = () =>
      createSearchParams({ name: "Beach", page: "1" });

    render(<Pagination hasNextPage={true} />);

    const nextButton = screen.getByRole("button", { name: /next/i });
    fireEvent.click(nextButton);

    expect(pushMock).toHaveBeenCalledWith("/?name=Beach&page=2");
  });

  test("click Previous from page 2 goes back to page 1 and removes page param if alone", () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const navigation = require("next/navigation") as {
      useSearchParams: () => MockSearchParams;
    };

    navigation.useSearchParams = () => createSearchParams({ page: "2" });

    render(<Pagination hasNextPage={true} />);

    const prevButton = screen.getByRole("button", { name: /previous/i });
    fireEvent.click(prevButton);

    expect(pushMock).toHaveBeenCalledWith("/?");
  });
});
