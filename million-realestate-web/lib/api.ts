
export type Property = {
  id: string;
  idOwner: string;
  name: string;
  address: string;
  price: number;
  imageUrl: string;
};

const API_BASE_URL = "http://localhost:5059/api/Properties";

export async function fetchProperties(params?: {
  name?: string;
  address?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}): Promise<Property[]> {
  const url = new URL(API_BASE_URL);

  if (params?.name) url.searchParams.set("name", params.name);
  if (params?.address) url.searchParams.set("address", params.address);

  if (params?.minPrice !== undefined) {
    url.searchParams.set("minPrice", String(params.minPrice));
  }
  if (params?.maxPrice !== undefined) {
    url.searchParams.set("maxPrice", String(params.maxPrice));
  }
  if (params?.page !== undefined) {
    url.searchParams.set("page", String(params.page));
  }
  if (params?.pageSize !== undefined) {
    url.searchParams.set("pageSize", String(params.pageSize));
  }

  try {
    const res = await fetch(url.toString(), {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(
        "Error fetching properties",
        res.status,
        await res.text()
      );
      return [];
    }

    return res.json();
  } catch (err) {
    console.error("Error fetching properties (network)", err);
    return [];
  }
}


export async function fetchPropertyById(id: string): Promise<Property | null> {

  if (!id || id === "undefined") {
    return null;
  }
  const res = await fetch(`${API_BASE_URL}/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    console.error("Error fetching property", res.status, await res.text());
    return null;
  }

  return res.json();
}
