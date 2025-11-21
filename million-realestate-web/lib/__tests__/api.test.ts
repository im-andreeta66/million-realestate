import { fetchProperties, Property } from "../api";

global.fetch = jest.fn() as jest.Mock;

const mockData: Property[] = [
  {
    id: "1",
    idOwner: "OWNER-001",
    name: "Modern Apartment Downtown",
    address: "123 Main St, City Center",
    price: 250000,
    imageUrl: "/images/properties/property1.png",
  },
];

describe("fetchProperties", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockReset();
  });

  it("returns properties when API responds 200", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    } as unknown);

    const result = await fetchProperties({});
    expect(result).toEqual(mockData);
  });

  it("returns empty array on server error and logs error", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: async () => "Server error",
    } as unknown);

    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const result = await fetchProperties({});

    expect(result).toEqual([]);
    expect(consoleErrorSpy).toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });
});
