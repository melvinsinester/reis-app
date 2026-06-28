import { NextRequest, NextResponse } from "next/server";
import { searchDirectFlights, searchStopoverFlights } from "@/lib/amadeus";
import { SearchParams } from "@/types/flights";

const POPULAR_STOPOVER_CITIES = [
  "DXB", // Dubai
  "IST", // Istanbul
  "DOH", // Doha
  "SIN", // Singapore
  "BKK", // Bangkok
  "KUL", // Kuala Lumpur
  "NRT", // Tokyo
  "HKG", // Hong Kong
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const params: SearchParams = {
      origin: body.origin,
      destination: body.destination,
      departureDate: body.departureDate,
      returnDate: body.returnDate,
      flexDays: body.flexDays ?? 0,
      adults: body.adults ?? 1,
    };

    const [directFlights, ...stopoverResults] = await Promise.allSettled([
      searchDirectFlights(params),
      ...POPULAR_STOPOVER_CITIES.slice(0, 3).map((city) =>
        searchStopoverFlights(params, city)
      ),
    ]);

    const direct =
      directFlights.status === "fulfilled" ? directFlights.value : [];

    const stopovers = stopoverResults
      .filter((r) => r.status === "fulfilled")
      .flatMap((r) => (r as PromiseFulfilledResult<any>).value);

    const directMinPrice = direct[0]?.price ?? Infinity;
    const cheaperStopovers = stopovers.filter(
      (f) => f.price < directMinPrice * 0.95
    );

    return NextResponse.json({
      direct,
      stopovers: cheaperStopovers.sort((a, b) => a.price - b.price),
    });
  } catch (error) {
    console.error("Flight search error:", error);
    return NextResponse.json(
      { error: "Zoekopdracht mislukt. Controleer je API-sleutels." },
      { status: 500 }
    );
  }
}
