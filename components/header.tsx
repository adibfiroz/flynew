import { Globe, Plane } from 'lucide-react'
import React from 'react'

const Header = () => {
    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
                        <Plane className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-black tracking-tight text-slate-900">Fly<span className="text-blue-600">New</span></span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500">
                    <button className="text-blue-600 border-b-2 border-blue-600 py-5">Flights</button>
                    <button className="hover:text-slate-900 py-5 transition-colors">Stays</button>
                    <button className="hover:text-slate-900 py-5 transition-colors">Car Hire</button>
                </div>
                <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-slate-400" />
                    <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
                    <button className="text-sm font-bold text-slate-700">Login</button>
                </div>
            </div>
        </nav>
    )
}

export default Header