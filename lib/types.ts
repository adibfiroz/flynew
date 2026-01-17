export interface FlightOffer {
  id: string;
  itineraries: {
    duration: string;
    segments: {
      departure: { iataCode: string; at: string };
      arrival: { iataCode: string; at: string };
      carrierCode: string;
      numberOfStops: number;
    }[];
  }[];
  price: {
    total: string;
    currency: string;
  };
  validatingAirlineCodes: string[];
  travelerPricings: any[];
}

export interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  adults: number;
  travelClass: "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST";
}

export type SortOption = "cheapest" | "fastest" | "recommended";
