import { FlightOffer, SortOption } from '@/lib/types';
import { Info, Zap } from 'lucide-react';
import React from 'react'
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

interface PriceChartProps {
    priceAnalysis: {
        label: string;
        color: string;
    } | null
    flights: FlightOffer[]
    setSortBy: React.Dispatch<React.SetStateAction<SortOption>>
    sortBy: SortOption,
    graphData: {
        name: string;
        price: number;
        stops: number;
    }[]
}

const PriceChart = ({
    priceAnalysis,
    flights,
    setSortBy,
    sortBy,
    graphData
}: PriceChartProps) => {
    return (
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <div>
                        <h3 className="font-black text-slate-900 text-xl tracking-tight">Price Landscape</h3>
                        {priceAnalysis && (
                            <div className={`mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${priceAnalysis.color}`}>
                                {priceAnalysis.label === 'Great Deal' ? <Zap className="w-3 h-3" /> : <Info className="w-3 h-3" />}
                                {priceAnalysis.label}
                            </div>
                        )}
                    </div>
                    {flights.length > 0 && (
                        <div className="bg-slate-100 px-3 py-1 rounded-full flex items-center gap-2 h-fit">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total:</span>
                            <span className="text-sm font-black text-slate-900">{flights.length}</span>
                        </div>
                    )}
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl shrink-0">
                    {(['cheapest', 'fastest', 'recommended'] as SortOption[]).map(opt => (
                        <button
                            key={opt} onClick={() => setSortBy(opt)}
                            className={`px-4 py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${sortBy === opt ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-48 w-full">
                {graphData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={graphData}>
                            <defs>
                                <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" hide />
                            <YAxis orientation="right" fontSize={10} tickFormatter={(v) => `$${v}`} stroke="#94a3b8" axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                                itemStyle={{ fontWeight: 900, color: '#1E293B' }}
                            // labelStyle={{ display: 'none' }}
                            />
                            <Area type="stepAfter" dataKey="price" stroke="#3B82F6" strokeWidth={4} fillOpacity={1} fill="url(#priceGrad)" animationDuration={1500} />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center bg-slate-50/50 rounded-[1.5rem] border-2 border-dashed border-slate-100">
                        <p className="text-sm text-slate-400 font-bold italic">No pricing trends available for current filters.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default PriceChart