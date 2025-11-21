"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { NumericFormat } from "react-number-format";

export function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [name, setName] = useState(() => searchParams.get("name") ?? "");
  const [address, setAddress] = useState(
    () => searchParams.get("address") ?? ""
  );
  const [minPrice, setMinPrice] = useState(
    () => searchParams.get("minPrice") ?? ""
  );
  const [maxPrice, setMaxPrice] = useState(
    () => searchParams.get("maxPrice") ?? ""
  );
  const [rangeError, setRangeError] = useState("");


  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    setRangeError("");
    const hasMin = minPrice.trim() !== "";
    const hasMax = maxPrice.trim() !== "";

    const min = hasMin ? Number(minPrice) : undefined;
    const max = hasMax ? Number(maxPrice) : undefined;

    if (hasMin && hasMax && !Number.isNaN(min) && !Number.isNaN(max) && min! > max!) {
      setRangeError("The minimum price cannot be higher than the maximum.");
      return; 
    }

    const params = new URLSearchParams();

    if (name.trim()) params.set("name", name.trim());
    if (address.trim()) params.set("address", address.trim());
    if (minPrice.trim()) params.set("minPrice", minPrice.trim());
    if (maxPrice.trim()) params.set("maxPrice", maxPrice.trim());

    const query = params.toString();
    const url = query ? `/?${query}` : "/";

    router.push(url);
  }

  function handleClear() {
    setName("");
    setAddress("");
    setMinPrice("");
    setMaxPrice("");
    router.push("/");
  }

  function formatToTwoDecimals(value: string) {
    if (!value) return "";

    const num = Number(value);
    if (Number.isNaN(num)) return value; 

    return num.toFixed(2); 
  }


  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-slate-200 p-4 md:p-5 shadow-sm"
    >
      <div className="grid gap-3 md:grid-cols-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">Name</label>
          <input
            type="text"
            className="rounded-xl border border-slate-400 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-600 focus:border-slate-700"
            placeholder="Ex: xxxx .."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">
            Address
          </label>
          <input
            type="text"
            className="rounded-xl border border-slate-400 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-600 focus:border-slate-700"
            placeholder="City, Province..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">
            Lowest price
          </label>
          <NumericFormat
            value={minPrice}
            onValueChange={(values) => setMinPrice(values.value)}
            thousandSeparator=","
            decimalSeparator="."
            prefix="$"
            decimalScale={2}
            placeholder="$200,000.00"
            allowNegative={false}
            className="rounded-xl border border-slate-400 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-600 focus:border-slate-700 w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-slate-600">
             Highest price
          </label>
          <NumericFormat
            value={maxPrice}
            onValueChange={(values) => setMaxPrice(values.value)}
            thousandSeparator=","
            decimalSeparator="."
            prefix="$"
            decimalScale={2}
            placeholder="$600,000.00"
            allowNegative={false}
            className="rounded-xl border border-slate-400 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-600 focus:border-slate-700 w-full"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 justify-end">
        {rangeError && (
          <p className="text-xs text-red-600 mr-auto">
            {rangeError}
          </p>
        )}
        <button
          type="button"
          onClick={handleClear}
          className="text-xs md:text-sm px-3 py-2 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          Clear
        </button>
        <button
          type="submit"
          className="text-xs md:text-sm px-4 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800"
        >
          Aply
        </button>
      </div>
    </form>
  );
}
