import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { PropertyCard } from "../PropertyCard";
import type { Property } from "@/lib/api";

describe("PropertyCard", () => {
  const mockProperty: Property = {
    id: "P-1001",
    idOwner: "OWNER-001",
    name: "Vista del Mar",
    address: "Ocean View 123",
    price: 500000,
    imageUrl: "/images/properties/property1.png",
  };

  it("renders name, address and price", () => {
    render(<PropertyCard property={mockProperty} />);

    expect(screen.getByText("Vista del Mar")).toBeInTheDocument();
    expect(screen.getByText("Ocean View 123")).toBeInTheDocument();

    const priceElement = screen.getByText(/\$/);
    expect(priceElement).toBeInTheDocument();
  });

  it("links to the detail page", () => {
    render(<PropertyCard property={mockProperty} />);

    const link = screen.getByRole("link", { name: /vista del mar/i });
    expect(link).toHaveAttribute("href", "/properties/P-1001");
  });
});
