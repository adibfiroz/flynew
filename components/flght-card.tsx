import { FlightOffer, SearchParams, SortOption } from '@/lib/types';
import { CheckCircle2, Plane, Search } from 'lucide-react';
import React from 'react'

interface FlghtCardProps {
    resultsRef: React.RefObject<HTMLDivElement | null>
    loading: boolean
    searchParams: SearchParams
    filteredAndSortedFlights: FlightOffer[]
    sortBy: SortOption
    setStops: React.Dispatch<React.SetStateAction<number | null>>
    setSelectedAirline: React.Dispatch<React.SetStateAction<string>>
    setMaxPrice: React.Dispatch<React.SetStateAction<number>>
}

const FlghtCard = ({
    resultsRef,
    loading,
    filteredAndSortedFlights,
    sortBy,
    searchParams,
    setSelectedAirline,
    setStops,
    setMaxPrice
}: FlghtCardProps) => {
    return (
        <div className="space-y-4" ref={resultsRef}>
            {loading ? (
                <div className="py-24 flex flex-col items-center">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                        <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-blue-600" />
                    </div>
                    <p className="mt-6 font-black text-slate-900 uppercase tracking-widest text-xs">Scanning 500+ Airlines...</p>
                </div>
            ) : filteredAndSortedFlights.length > 0 ? (
                filteredAndSortedFlights.map((flight) => (
                    <div
                        key={flight.id}
                        className="bg-white border-2 border-transparent hover:border-blue-500 rounded-[2rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-blue-200/40 transition-all group overflow-hidden relative"
                    >
                        {/* Visual indicators for recommended/cheapest */}
                        {sortBy === 'recommended' && filteredAndSortedFlights[0].id === flight.id && (
                            <div className="absolute top-0 right-10 bg-blue-600 text-white px-4 py-1.5 rounded-b-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Best Match
                            </div>
                        )}

                        <div className="flex flex-col lg:flex-row lg:items-center gap-10">
                            {/* Carrier */}
                            <div className="flex items-center gap-5 min-w-[180px]">
                                <div className="w-14 h-14 bg-slate-50 rounded-[1.25rem] flex items-center justify-center font-black text-blue-600 text-lg group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                                    {flight.validatingAirlineCodes[0].slice(0, 2)}
                                </div>
                                <div>
                                    <p className="font-black text-slate-900 text-lg leading-tight tracking-tight">{flight.validatingAirlineCodes[0]} Airways</p>
                                    <div className="mt-1 flex items-center gap-2">
                                        <span className="px-2 py-0.5 bg-slate-100 rounded text-[9px] font-bold text-slate-500 uppercase tracking-wider">{searchParams.travelClass}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="flex-1 flex items-center justify-between relative">
                                <div className="text-left">
                                    <p className="text-2xl font-black text-slate-900">
                                        {new Date(flight.itineraries[0].segments[0].departure.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                                    </p>
                                    <p className="text-sm font-bold text-slate-400 tracking-tighter uppercase">{flight.itineraries[0].segments[0].departure.iataCode}</p>
                                </div>

                                <div className="flex-1 max-w-[280px] flex flex-col items-center px-6">
                                    <div className="w-full flex items-center gap-3">
                                        <div className="h-[3px] flex-1 bg-slate-100 rounded-full relative overflow-hidden">
                                            <div className="absolute inset-0 bg-blue-600/10 group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                                            {flight.itineraries[0].segments.length > 1 && (
                                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-[3px] border-orange-400 rounded-full z-10"></div>
                                            )}
                                        </div>
                                        <Plane className="w-5 h-5 text-blue-600 transition-transform group-hover:translate-x-1" />
                                    </div>
                                    <p className="mt-3 text-[11px] font-black text-slate-400 uppercase tracking-tighter">
                                        {flight.itineraries[0].duration.replace('PT', '').toLowerCase()} • {flight.itineraries[0].segments.length > 1 ? `${flight.itineraries[0].segments.length - 1} stop` : 'Non-stop'}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="text-2xl font-black text-slate-900">
                                        {new Date(flight.itineraries[0].segments[flight.itineraries[0].segments.length - 1].arrival.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                                    </p>
                                    <p className="text-sm font-bold text-slate-400 tracking-tighter uppercase">{flight.itineraries[0].segments[flight.itineraries[0].segments.length - 1].arrival.iataCode}</p>
                                </div>
                            </div>

                            {/* Pricing Section */}
                            <div className="lg:border-l lg:border-slate-100 lg:pl-10 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-4">
                                <div className="text-left lg:text-right">
                                    <p className="text-3xl font-black text-slate-900 tracking-tighter">
                                        ${Math.floor(parseFloat(flight.price.total))}
                                    </p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total for {searchParams.adults} {searchParams.adults === 1 ? 'Adult' : 'Adults'}</p>
                                </div>
                                <button className="bg-slate-900 text-white px-10 py-4 rounded-[1.25rem] text-sm font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 active:scale-95">
                                    Book
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className="py-32 flex flex-col items-center justify-center text-center px-4 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                    <div className="bg-slate-50 p-6 rounded-full mb-6">
                        <Search className="w-10 h-10 text-slate-300" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Zero matches found</h3>
                    <p className="text-slate-400 max-w-sm mt-3 font-medium">We couldn't find anything matching your specific filters. Try relaxing your budget or date range.</p>
                    <button onClick={() => { setMaxPrice(5000); setStops(null); setSelectedAirline('All'); }} className="mt-8 text-blue-600 font-black uppercase tracking-widest text-xs hover:underline">Clear all filters</button>
                </div>
            )}
        </div>
    )
}

export default FlghtCard