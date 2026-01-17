import { Filter } from 'lucide-react'
import React from 'react'

interface FiltersProps {
    maxPrice: number
    setMaxPrice: React.Dispatch<React.SetStateAction<number>>
    stops: number | null
    setStops: React.Dispatch<React.SetStateAction<number | null>>
    selectedAirline: string
    setSelectedAirline: React.Dispatch<React.SetStateAction<string>>
    uniqueAirlines: string[]
}

const Filters = ({
    maxPrice,
    setMaxPrice,
    stops,
    setStops,
    selectedAirline,
    setSelectedAirline,
    uniqueAirlines
}: FiltersProps) => {
    return (
        <aside className="lg:col-span-3 space-y-6">
            <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm sticky top-24">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="font-black text-slate-900 uppercase tracking-tighter text-sm flex items-center gap-2">
                        <Filter className="w-4 h-4 text-blue-600" /> Refine Results
                    </h3>
                </div>

                <div className="space-y-8">
                    <div>
                        <div className="flex justify-between mb-4">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Budget</label>
                            <span className="text-sm font-black text-blue-600">${maxPrice}</span>
                        </div>
                        <input
                            type="range" min="50" max="5000" step="50" value={maxPrice}
                            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Max Stops</label>
                        <div className="grid grid-cols-3 gap-2">
                            {[null, 0, 1].map((s) => (
                                <button
                                    key={String(s)} onClick={() => setStops(s)}
                                    className={`py-2.5 text-[10px] font-black uppercase rounded-xl border transition-all ${stops === s ? 'bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-200' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'
                                        }`}
                                >
                                    {s === null ? 'Any' : s === 0 ? 'Direct' : '1 stop'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Airline</label>
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                            <select
                                value={selectedAirline}
                                onChange={(e) => setSelectedAirline(e.target.value)}
                                className="w-full bg-slate-50 border-slate-200 rounded-lg text-sm font-medium py-2 focus:ring-blue-500"
                            >
                                {uniqueAirlines.map(airline => (
                                    <option key={airline} value={airline}>{airline}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export default Filters