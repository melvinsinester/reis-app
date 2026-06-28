import Amadeus from "amadeus";
import { FlightOffer, SearchParams } from "@/types/flights";

const amadeus = new Amadeus({
  clientId: process.env.AMADEUS_CLIENT_ID!,
  clientSecret: process.env.AMADEUS_CLIENT_SECRET!,
});

export async function searchDirectFlights(
  params: SearchParams
): Promise<FlightOffer[]> {
  const response = await amadeus.shopping.flightOffersSearch.get({
    originLocationCode: params.origin,
    destinationLocationCode: params.destination,
    departureDate: params.departureDate,
    adults: params.adults.toString(),
    max: "5",
  });

  return response.data.map((offer: any) => mapToFlightOffer(offer, "direct"));
}

export async function searchStopoverFlights(
  params: SearchParams,
  stopoverCity: string
): Promise<FlightOffer[]> {
  const [leg1, leg2] = await Promise.all([
    amadeus.shopping.flightOffersSearch.get({
      originLocationCode: params.origin,
      destinationLocationCode: stopoverCity,
      departureDate: params.departureDate,
      adults: params.adults.toString(),
      max: "3",
    }),
    amadeus.shopping.flightOffersSearch.get({
      originLocationCode: stopoverCity,
      destinationLocationCode: params.destination,
      departureDate: addDays(params.departureDate, 2),
      adults: params.adults.toString(),
      max: "3",
    }),
  ]);

  const results: FlightOffer[] = [];

  for (const l1 of leg1.data.slice(0, 3)) {
    for (const l2 of leg2.data.slice(0, 3)) {
      const totalPrice =
        parseFloat(l1.price.total) + parseFloat(l2.price.total);
      results.push({
        id: `${l1.id}-${l2.id}`,
        price: totalPrice,
        currency: l1.price.currency,
        stops: [],
        totalDuration: "",
        legs: [
          ...mapLegs(l1.itineraries[0].segments),
          ...mapLegs(l2.itineraries[0].segments),
        ],
        type: "stopover",
        stopovers: [
          {
            cityName: stopoverCity,
            iataCode: stopoverCity,
            nights: 2,
            country: "",
          },
        ],
      });
    }
  }

  return results.sort((a, b) => a.price - b.price).slice(0, 5);
}

function mapToFlightOffer(offer: any, type: "direct" | "stopover"): FlightOffer {
  const itinerary = offer.itineraries[0];
  return {
    id: offer.id,
    price: parseFloat(offer.price.total),
    currency: offer.price.currency,
    stops: [],
    totalDuration: itinerary.duration,
    legs: mapLegs(itinerary.segments),
    type,
  };
}

function mapLegs(segments: any[]): import("@/types/flights").Leg[] {
  return segments.map((s: any) => ({
    from: s.departure.iataCode,
    to: s.arrival.iataCode,
    departure: s.departure.at,
    arrival: s.arrival.at,
    duration: s.duration,
    carrier: s.carrierCode,
    flightNumber: s.number,
  }));
}

function addDays(dateStr: string, days: number): string {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}
