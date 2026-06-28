"use client";

import { useState } from "react";
import { SearchParams } from "@/types/flights";

interface Props {
  onSearch: (params: SearchParams) => void;
  loading: boolean;
}

export default function SearchForm({ onSearch, loading }: Props) {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState<SearchParams>({
    origin: "",
    destination: "",
    departureDate: today,
    flexDays: 0,
    adults: 1,
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Vertrekplaats (IATA)
          </label>
          <input
            name="origin"
            value={form.origin}
            onChange={handleChange}
            placeholder="bijv. AMS"
            required
            maxLength={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 uppercase focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bestemming (IATA)
          </label>
          <input
            name="destination"
            value={form.destination}
            onChange={handleChange}
            placeholder="bijv. BKK"
            required
            maxLength={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 uppercase focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Vertrekdatum
          </label>
          <input
            name="departureDate"
            type="date"
            value={form.departureDate}
            min={today}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Datumflexibiliteit
          </label>
          <select
            name="flexDays"
            value={form.flexDays}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value={0}>Exacte datum</option>
            <option value={1}>± 1 dag</option>
            <option value={2}>± 2 dagen</option>
            <option value={3}>± 3 dagen</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
      >
        {loading ? "Zoeken..." : "Vluchten zoeken"}
      </button>
    </form>
  );
}
