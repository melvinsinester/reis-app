"use client";

import { FlightOffer } from "@/types/flights";

interface Props {
  offer: FlightOffer;
  directPrice?: number;
}

export default function FlightCard({ offer, directPrice }: Props) {
  const savings =
    directPrice && offer.price < directPrice
      ? Math.round(directPrice - offer.price)
      : null;

  const departureTime = offer.legs[0]?.departure
    ? new Date(offer.legs[0].departure).toLocaleTimeString("nl-NL", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  const arrivalTime = offer.legs[offer.legs.length - 1]?.arrival
    ? new Date(offer.legs[offer.legs.length - 1].arrival).toLocaleTimeString(
        "nl-NL",
        { hour: "2-digit", minute: "2-digit" }
      )
    : "—";

  return (
    <div className="bg-white rounded-xl shadow p-5 border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {offer.type === "stopover" ? (
            <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
              Tussenstop
            </span>
          ) : (
            <span className="bg-sky-100 text-sky-700 text-xs font-semibold px-2 py-1 rounded-full">
              Direct
            </span>
          )}
          {savings && (
            <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-2 py-1 rounded-full">
              € {savings} goedkoper
            </span>
          )}
        </div>
        <p className="text-2xl font-bold text-gray-900">
          € {Math.round(offer.price)}
        </p>
      </div>

      <div className="flex items-center gap-3 text-gray-600 text-sm">
        <span className="font-semibold text-gray-900 text-base">
          {offer.legs[0]?.from}
        </span>
        <span className="text-gray-400 text-xs">{departureTime}</span>
        <div className="flex-1 border-t border-dashed border-gray-300 relative">
          {offer.stopovers?.map((s) => (
            <div
              key={s.iataCode}
              className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white border border-gray-200 rounded px-1 text-xs text-gray-500 whitespace-nowrap"
            >
              {s.cityName} ({s.nights}n)
            </div>
          ))}
        </div>
        <span className="text-gray-400 text-xs">{arrivalTime}</span>
        <span className="font-semibold text-gray-900 text-base">
          {offer.legs[offer.legs.length - 1]?.to}
        </span>
      </div>

      {offer.stopovers && offer.stopovers.length > 0 && (
        <p className="mt-3 text-sm text-gray-500">
          Bezoek ook{" "}
          <span className="font-medium text-gray-700">
            {offer.stopovers.map((s) => s.cityName).join(", ")}
          </span>{" "}
          tijdens je reis
        </p>
      )}
    </div>
  );
}
