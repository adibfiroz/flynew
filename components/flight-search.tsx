import { SearchParams } from '@/lib/types';
import { ArrowRight, Calendar, History, Loader2, MapPin, Search, Users } from 'lucide-react';
import React from 'react'

interface FlightSearchProps {
    searchParams: SearchParams
    setSearchParams: React.Dispatch<React.SetStateAction<SearchParams>>
    handleSearch: (e?: React.FormEvent, customParams?: SearchParams) => Promise<void>
    loading: boolean
    recentSearches: SearchParams[]
}

const FlightSearch = ({
    searchParams,
    setSearchParams,
    handleSearch,
    loading,
    recentSearches
}: FlightSearchProps) => {
    return (
        <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 p-8 mb-8 border border-white">
            <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex bg-slate-100 p-1 rounded-xl">
                    {['ECONOMY', 'BUSINESS', 'FIRST'].map(c => (
                        <button
                            key={c}
                            onClick={() => setSearchParams({ ...searchParams, travelClass: c as any })}
                            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${searchParams.travelClass === c ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            {c.replace('_', ' ')}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2 bg-slate-100 px-4 py-1.5 rounded-xl text-xs font-bold text-slate-600">
                    <Users className="w-3.5 h-3.5" />

                    <button
                        type="button"
                        onClick={() =>
                            setSearchParams(prev => ({
                                ...prev,
                                adults: Math.max(1, prev.adults - 1),
                            }))
                        }
                        className="w-5 h-5 flex items-center justify-center rounded bg-white text-slate-700 disabled:opacity-40"
                        disabled={searchParams.adults <= 1}
                    >
                        −
                    </button>

                    <span className="w-4 text-center">{searchParams.adults}</span>

                    <button
                        type="button"
                        onClick={() =>
                            setSearchParams(prev => ({
                                ...prev,
                                adults: Math.min(9, prev.adults + 1),
                            }))
                        }
                        className="w-5 h-5 flex items-center justify-center rounded bg-white text-slate-700 disabled:opacity-40"
                        disabled={searchParams.adults >= 9}
                    >
                        +
                    </button>

                    <span>Adults</span>
                </div>
            </div>

            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-7 gap-3">
                <div className="md:col-span-2 relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-blue-500" />
                    <input
                        type="text" value={searchParams.origin}
                        onChange={e => setSearchParams({ ...searchParams, origin: e.target.value.toUpperCase() })}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all font-bold text-lg outline-none"
                        placeholder="From"
                    />
                </div>
                <div className="flex items-center justify-center md:col-span-1">
                    <button type="button" onClick={() => setSearchParams({ ...searchParams, origin: searchParams.destination, destination: searchParams.origin })} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <ArrowRight className="w-5 h-5 text-slate-300" />
                    </button>
                </div>
                <div className="md:col-span-2 relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-blue-500" />
                    <input
                        type="text" value={searchParams.destination}
                        onChange={e => setSearchParams({ ...searchParams, destination: e.target.value.toUpperCase() })}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all font-bold text-lg outline-none"
                        placeholder="To"
                    />
                </div>
                <div className="md:col-span-1.5 relative group">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-blue-500" />
                    <input
                        type="date" value={searchParams.departureDate}
                        onChange={e => setSearchParams({ ...searchParams, departureDate: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all font-bold outline-none"
                    />
                </div>
                <button
                    type="submit" disabled={loading}
                    className="md:col-span-1 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-xl shadow-blue-200 transition-all h-14 flex items-center justify-center active:scale-95 disabled:opacity-70"
                >
                    {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Search className="w-6 h-6" />}
                </button>
            </form>

            {/* Recent Searches Chips */}
            {recentSearches.length > 0 && (
                <div className="mt-6 flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                    <History className="w-4 h-4 text-slate-400 shrink-0" />
                    {recentSearches.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => { setSearchParams(s); handleSearch(undefined, s); }}
                            className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-[11px] font-bold text-slate-500 rounded-lg whitespace-nowrap transition-colors flex items-center gap-2 border border-slate-100"
                        >
                            {s.origin} <ArrowRight className="w-3 h-3" /> {s.destination}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default FlightSearch