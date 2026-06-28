"use client";

import { useState } from "react";
import SearchForm from "@/components/SearchForm";
import FlightCard from "@/components/FlightCard";
import { FlightOffer, SearchParams } from "@/types/flights";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [directFlights, setDirectFlights] = useState<FlightOffer[]>([]);
  const [stopovers, setStopovers] = useState<FlightOffer[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  async function handleSearch(params: SearchParams) {
    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const res = await fetch("/api/flights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setDirectFlights(data.direct);
      setStopovers(data.stopovers);
    } catch (e: any) {
      setError(e.message ?? "Er is iets misgegaan.");
    } finally {
      setLoading(false);
    }
  }

  const directMinPrice = directFlights[0]?.price;

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            ✈️ Reis App
          </h1>
          <p className="text-gray-600 text-lg">
            Vind goedkopere vluchten door slim tussenstops te combineren
          </p>
        </div>

        <SearchForm onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
            {error}
          </div>
        )}

        {searched && !loading && (
          <div className="mt-8 space-y-6">
            {directFlights.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-gray-800 mb-3">
                  Directe vlucht
                </h2>
                <div className="space-y-3">
                  {directFlights.slice(0, 3).map((f) => (
                    <FlightCard key={f.id} offer={f} />
                  ))}
                </div>
              </section>
            )}

            {stopovers.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-gray-800 mb-3">
                  Goedkopere alternatieven met tussenstop
                </h2>
                <div className="space-y-3">
                  {stopovers.map((f) => (
                    <FlightCard
                      key={f.id}
                      offer={f}
                      directPrice={directMinPrice}
                    />
                  ))}
                </div>
              </section>
            )}

            {directFlights.length === 0 && stopovers.length === 0 && (
              <p className="text-center text-gray-500 py-8">
                Geen vluchten gevonden voor deze zoekopdracht.
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
