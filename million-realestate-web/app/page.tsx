import { fetchProperties, Property } from "@/lib/api";
import { PropertyFilters } from "@/components/filters/PropertyFilters";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Pagination } from "@/components/ui/Pagination";


type HomePageProps = {
  searchParams: Promise<{
    name?: string;
    address?: string;
    minPrice?: string;
    maxPrice?: string;
    page?: string;
    pageSize?: string;
  }>;
};

const PAGE_SIZE = 4;

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;

  const name = params.name || undefined;
  const address = params.address || undefined;

  const minPrice =
    params.minPrice && !Number.isNaN(Number(params.minPrice))
      ? Number(params.minPrice)
      : undefined;

  const maxPrice =
    params.maxPrice && !Number.isNaN(Number(params.maxPrice))
      ? Number(params.maxPrice)
      : undefined;

  const rawPage = params.page;
  const currentPage =
    rawPage && !Number.isNaN(Number(rawPage)) && Number(rawPage) > 0
      ? Number(rawPage)
      : 1;

  const invalidRange =
    minPrice !== undefined &&
    maxPrice !== undefined &&
    minPrice > maxPrice;

  let properties: Property[] = [];

  if (!invalidRange) {
    properties = await fetchProperties({
      name,
      address,
      minPrice,
      maxPrice,
      page: currentPage,
      pageSize: PAGE_SIZE,
    });
  }

  const hasNextPage = !invalidRange && properties.length === PAGE_SIZE;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header  */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
              Explore
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mt-1">
              Available properties
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-xl">
              Explore the most interesting areas with current market prices.
            </p>
          </div>

          <p className="text-xs md:text-sm text-slate-500">
            {!invalidRange
              ? properties.length > 0
                ? `${properties.length} properties found on this page`
                : "No properties to show"
              : "Invalid price range"}
          </p>
        </header>

        {/* Filters */}
        <PropertyFilters />

        {/* Message for invalid range */}
        {invalidRange && (
          <p className="mt-6 text-sm text-red-600">
            The minimum price cannot be higher than the maximum. Adjust the
            range to see results.
          </p>
        )}

        {!invalidRange && properties.length === 0 && (
          <p className="mt-6 text-sm text-red-600">
            No properties to show with the current filters.
          </p>
        )}

        {!invalidRange && properties.length > 0 && (
          <>
            <section className="mt-6 grid gap-6 md:grid-cols-2">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </section>

            <Pagination hasNextPage={hasNextPage} />
          </>
        )}
      </div>
    </main>
  );
}
