import { fetchPropertyById } from "@/lib/api";
import { notFound } from "next/navigation";
import Link from "next/link";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function PropertyDetailPage({ params }: PageProps) {
  const {id} = await params; 
  const property = await fetchPropertyById(id);

  if (!property) {
    notFound();
  }

  const formattedPrice = property.price.toLocaleString("en-EN", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs text-slate-500 mb-1 uppercase tracking-wide">
              Property details
            </p>
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
              {property.name}
            </h1>
            <p className="text-sm text-slate-600 mt-1">{property.address}</p>
          </div>

          <Link
            href="/"
            className="self-start text-xs md:text-sm text-slate-600 border border-slate-200 rounded-full px-3 py-1 hover:bg-slate-100 transition"
          >
            ← Back
          </Link>
        </header>

        {/* Layout main */}
        <section className="grid gap-6 md:grid-cols-[3fr,2fr]">
          {/* Imagen  */}
          <div className="overflow-hidden rounded-3xl bg-slate-200 aspect-[3/2]">
            {property.imageUrl ? (
              <img
                src={property.imageUrl}
                alt={property.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-500 text-sm">
                Image not available
              </div>
            )}
          </div>

          {/* Right  */}
          <div className="space-y-4">

            <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm">
              <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                Estimated price
              </p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">
                {formattedPrice}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                ID: {property.idOwner}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-3 text-sm">
              <div className="rounded-2xl bg-white border border-slate-200 p-3">
                <p className="text-[11px] uppercase text-slate-500 tracking-wide">
                  Type
                </p>
                <p className="mt-1 text-slate-800">Residential</p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-3">
                <p className="text-[11px] uppercase text-slate-500 tracking-wide">
                  Status
                </p>
                <p className="mt-1 text-slate-800">Available</p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-3">
                <p className="text-[11px] uppercase text-slate-500 tracking-wide">
                  City / Province
                </p>
                <p className="mt-1 text-slate-800">
                  {property.address || "Not specified"}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-3">
                <p className="text-[11px] uppercase text-slate-500 tracking-wide">
                  Location
                </p>
                <p className="mt-1 text-slate-800">{property.address || "Address not specified."}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Blocks  */}
        <section className="mt-8 grid gap-4 md:grid-cols-2 text-sm">
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <h2 className="text-sm font-semibold text-slate-900 mb-2">
              Description
            </h2>
            <p className="text-slate-600 text-xs leading-relaxed">
              It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using .
            </p>
          </div>


          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <h2 className="text-sm font-semibold text-slate-900 mb-2">
              Notes
            </h2>
            <p className="text-slate-600 text-xs leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipiscing elit malesuada interdum lacus magna magnis curabitur habitasse, varius aliquam ac et conubia luctus primis fringilla feugiat urna nullam velit. 
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
