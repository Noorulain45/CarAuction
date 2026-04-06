'use client'
import { Button } from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Search } from 'lucide-react'
import { MAKES, MODELS, YEARS } from '@/constants/constants'
import { useState } from 'react'

const PRICE_RANGES = [
    { label: 'Under $10k', value: '0-10000' },
    { label: '$10k – $25k', value: '10000-25000' },
    { label: '$25k – $50k', value: '25000-50000' },
    { label: '$50k – $100k', value: '50000-100000' },
    { label: 'Over $100k', value: '100000-999999' },
]

function LabeledSelect({ label, placeholder, value, onValueChange, children }) {
    return (
        <div className="flex flex-col flex-1 min-w-[110px]">
            <span className="text-xs text-gray-400 mb-1 pl-1">{label}</span>
            <Select value={value} onValueChange={onValueChange}>
                <SelectTrigger className="h-11 border-none shadow-none text-gray-900 font-medium focus:ring-0 px-1">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {children}
                </SelectContent>
            </Select>
        </div>
    )
}

export default function Hero({ onSearch }) {
    const [make, setMake] = useState('')
    const [model, setModel] = useState('')
    const [year, setYear] = useState('')
    const [price, setPrice] = useState('')

    const handleSearch = () => {
        onSearch?.({ make, model, year, price })
    }

    return (
        <section className="min-h-screen flex items-end relative bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20">
            <div className="absolute inset-0 bg-black/40"></div>
            <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{ backgroundImage: "url('/assets/hero-img.jpg')" }}
            ></div>

            <div className="container mx-auto px-4 md:px-10 lg:px-16 relative z-10 h-full">
                <div className="flex flex-col w-full">
                    <div className="max-w-md">
                        <h4 className='font-bold p-3.5 text-[#2E3D83] rounded-sm w-fit bg-[#BBD0F6]'>WELCOME TO AUCTION</h4>
                        <h1 className="text-4xl sm:text-5xl lg:text-7xl Josefin-Sans my-4 leading-tight">
                            Find Your Dream Car
                        </h1>
                        <p className="mb-8 text-[#C0C0C0]">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus elementum cursus tincidunt sagittis elementum suspendisse
                            velit arcu.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className='w-full flex items-center justify-center'>
                        <div className="bg-white rounded-sm shadow-xl w-full max-w-4xl overflow-hidden flex items-stretch">
                            {/* Dropdowns */}
                            <div className="flex flex-1 items-center divide-x divide-gray-200 px-3">
                                <div className="pr-3 flex-1 min-w-[110px]">
                                    <LabeledSelect label="Make" placeholder="Make" value={make} onValueChange={setMake}>
                                        {MAKES.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                                    </LabeledSelect>
                                </div>
                                <div className="px-3 flex-1 min-w-[110px]">
                                    <LabeledSelect label="" placeholder="Model" value={model} onValueChange={setModel}>
                                        {MODELS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                                    </LabeledSelect>
                                </div>
                                <div className="px-3 flex-1 min-w-[100px]">
                                    <LabeledSelect label="" placeholder="Year" value={year} onValueChange={setYear}>
                                        {[...YEARS].reverse().map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                                    </LabeledSelect>
                                </div>
                                <div className="pl-3 flex-1 min-w-[110px]">
                                    <LabeledSelect label="" placeholder="Price" value={price} onValueChange={setPrice}>
                                        {PRICE_RANGES.map((p) => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
                                    </LabeledSelect>
                                </div>
                            </div>

                            {/* Search Button */}
                            <button
                                onClick={handleSearch}
                                className="bg-[#1E2A78] hover:bg-[#162060] text-white px-8 flex items-center gap-2 font-semibold text-base transition-colors cursor-pointer shrink-0"
                            >
                                <Search className="w-5 h-5" />
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
