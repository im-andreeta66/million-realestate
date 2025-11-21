// components/properties/PropertyCard.tsx
import Link from "next/link";
import type { Property } from "@/lib/api";

type Props = {
  property: Property;
};

export function PropertyCard({ property }: Props) {
  return (
    <Link
      href={`/properties/${property.id}`}
      className="group block overflow-hidden rounded-3xl bg-slate-200 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        {property.imageUrl ? (
          <img
            src={property.imageUrl}
            alt={property.name}
            className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-500 text-sm">
            Image not available
          </div>
        )}
      </div>

      <div className="px-5 py-4 bg-white">
        <h2 className="text-lg font-semibold text-slate-900">
          {property.name}
        </h2>
        <p className="text-xs text-slate-600 mt-1">{property.address}</p>
        <p className="mt-3 text-sm text-slate-900 font-medium">
          {property.price.toLocaleString("en-EN", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
          })}
        </p>
        <p className="mt-2 text-[11px] text-slate-400">
           Owner: {property.idOwner}
        </p>
      </div>
    </Link>
  );
}
