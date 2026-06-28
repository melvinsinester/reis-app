export interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  flexDays: number;
  adults: number;
}

export interface FlightOffer {
  id: string;
  price: number;
  currency: string;
  stops: Stop[];
  totalDuration: string;
  legs: Leg[];
  type: "direct" | "stopover";
  stopovers?: Stopover[];
}

export interface Stop {
  iataCode: string;
  cityName: string;
  duration: string;
}

export interface Leg {
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  carrier: string;
  flightNumber: string;
}

export interface Stopover {
  cityName: string;
  iataCode: string;
  nights: number;
  country: string;
}
