"use client"

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { FlightOffer, SearchParams, SortOption } from '@/lib/types';
import FlightSearch from '@/components/flight-search';
import Filters from '@/components/filters';
import PriceChart from '@/components/price-chart';
import FlghtCard from '@/components/flght-card';

interface HomeClientProps {
    clientId: string
    clientSecret: string
    baseUrl: string
}

const HomeClient = ({
    clientId,
    clientSecret,
    baseUrl
}: HomeClientProps) => {
    const [searchParams, setSearchParams] = useState<SearchParams>({
        origin: 'JFK',
        destination: 'LHR',
        departureDate: new Date().toISOString().split('T')[0],
        adults: 1,
        travelClass: 'ECONOMY'
    });
    const [flights, setFlights] = useState<FlightOffer[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [recentSearches, setRecentSearches] = useState<SearchParams[]>([]);

    // Filters & Sorting State
    const [maxPrice, setMaxPrice] = useState<number>(5000);
    const [stops, setStops] = useState<number | null>(null);
    const [selectedAirline, setSelectedAirline] = useState<string>('All');
    const [sortBy, setSortBy] = useState<SortOption>('cheapest');

    const resultsRef = useRef<HTMLDivElement>(null);

    // Persistence: Recent Searches
    useEffect(() => {
        const saved = localStorage.getItem('skyscan_recent');
        if (saved) setRecentSearches(JSON.parse(saved));
    }, []);

    const saveSearch = (params: SearchParams) => {
        const updated = [params, ...recentSearches.filter(s => s.origin !== params.origin || s.destination !== params.destination)].slice(0, 3);
        setRecentSearches(updated);
        localStorage.setItem('skyscan_recent', JSON.stringify(updated));
    };

    const fetchAccessToken = async () => {
        try {
            const response = await fetch(`${baseUrl}/v1/security/oauth2/token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    grant_type: 'client_credentials',
                    client_id: clientId!,
                    client_secret: clientSecret!
                })
            });
            if (!response.ok) throw new Error('Auth failed');
            const data = await response.json();
            setAccessToken(data.access_token);
            return data.access_token;
        } catch (err) {
            setError('Connection failed. Please check your internet or API keys.');
            return null;
        }
    };

    const parseDuration = (d: string) => {
        const match = d.match(/PT(\d+H)?(\d+M)?/);
        const hours = parseInt(match?.[1] || '0');
        const minutes = parseInt(match?.[2] || '0');
        return hours * 60 + minutes;
    };

    const handleSearch = async (e?: React.FormEvent, customParams?: SearchParams) => {
        if (e) e.preventDefault();
        const activeParams = customParams || searchParams;
        setLoading(true);
        setError(null);

        try {
            let token = accessToken || await fetchAccessToken();
            if (!token) return;

            const queryParams = new URLSearchParams({
                originLocationCode: activeParams.origin.toUpperCase(),
                destinationLocationCode: activeParams.destination.toUpperCase(),
                departureDate: activeParams.departureDate,
                adults: activeParams.adults.toString(),
                travelClass: activeParams.travelClass,
                currencyCode: 'USD',
                max: '40'
            });

            const response = await fetch(`${baseUrl}/v2/shopping/flight-offers?${queryParams}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.status === 401) {
                const newToken = await fetchAccessToken();
                if (newToken) return handleSearch(undefined, activeParams);
            }

            const data = await response.json();
            if (!response.ok) throw new Error(data.errors?.[0]?.detail || 'Search failed');

            setFlights(data.data || []);
            saveSearch(activeParams);

            if (data.data?.length > 0) {
                const prices = data.data.map((f: any) => parseFloat(f.price.total));
                setMaxPrice(Math.ceil(Math.max(...prices)));
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Initial load
    useEffect(() => {
        handleSearch();
    }, []);

    // Derive unique airlines from results
    const uniqueAirlines = useMemo(() => {
        const codes = new Set<string>();
        flights.forEach(f => {
            f.validatingAirlineCodes.forEach(code => codes.add(code));
        });
        return ['All', ...Array.from(codes)].sort();
    }, [flights]);

    const filteredAndSortedFlights = useMemo(() => {
        let result = flights.filter(f => {
            const priceMatch = parseFloat(f.price.total) <= maxPrice;
            const stopsCount = f.itineraries[0].segments.length - 1;
            const stopsMatch = stops === null || stopsCount <= stops;
            const airlineMatch = selectedAirline === 'All' || f.validatingAirlineCodes.includes(selectedAirline);
            return priceMatch && stopsMatch && airlineMatch;
        });

        switch (sortBy) {
            case 'cheapest':
                return result.sort((a, b) => parseFloat(a.price.total) - parseFloat(b.price.total));
            case 'fastest':
                return result.sort((a, b) => parseDuration(a.itineraries[0].duration) - parseDuration(b.itineraries[0].duration));
            case 'recommended':
                return result.sort((a, b) => {
                    const scoreA = parseFloat(a.price.total) + (parseDuration(a.itineraries[0].duration) * 0.5);
                    const scoreB = parseFloat(b.price.total) + (parseDuration(b.itineraries[0].duration) * 0.5);
                    return scoreA - scoreB;
                });
            default:
                return result;
        }
    }, [flights, maxPrice, stops, selectedAirline, sortBy]);

    const priceAnalysis = useMemo(() => {
        if (flights.length === 0) return null;
        const prices = flights.map(f => parseFloat(f.price.total)).sort((a, b) => a - b);
        const min = prices[0];
        const avg = prices.reduce((a, b) => a + b, 0) / prices.length;

        if (min < avg * 0.8) return { label: 'Great Deal', color: 'text-emerald-600 bg-emerald-50' };
        if (min > avg * 1.1) return { label: 'High Price', color: 'text-rose-600 bg-rose-50' };
        return { label: 'Typical Price', color: 'text-blue-600 bg-blue-50' };
    }, [flights]);

    const graphData = useMemo(() => filteredAndSortedFlights.map((f, i) => ({
        name: `${f.validatingAirlineCodes[0]} Airlines`,
        price: parseFloat(f.price.total),
        stops: f.itineraries[0].segments.length - 1
    })), [filteredAndSortedFlights]);

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 pb-20">

            <main className="max-w-7xl mx-auto px-4 pt-8">
                <FlightSearch
                    searchParams={searchParams}
                    setSearchParams={setSearchParams}
                    loading={loading}
                    handleSearch={handleSearch}
                    recentSearches={recentSearches}
                />


                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <Filters
                        stops={stops}
                        selectedAirline={selectedAirline}
                        setSelectedAirline={setSelectedAirline}
                        setMaxPrice={setMaxPrice}
                        maxPrice={maxPrice}
                        setStops={setStops}
                        uniqueAirlines={uniqueAirlines}
                    />

                    <section className="lg:col-span-9 space-y-6">
                        <PriceChart
                            sortBy={sortBy}
                            setSortBy={setSortBy}
                            priceAnalysis={priceAnalysis}
                            graphData={graphData}
                            flights={flights}
                        />

                        <FlghtCard
                            searchParams={searchParams}
                            filteredAndSortedFlights={filteredAndSortedFlights}
                            setMaxPrice={setMaxPrice}
                            setSelectedAirline={setSelectedAirline}
                            setStops={setStops}
                            loading={loading}
                            sortBy={sortBy}
                            resultsRef={resultsRef}
                        />
                    </section>
                </div>
            </main>
        </div>
    );
};

export default HomeClient;