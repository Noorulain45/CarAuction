"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Filter } from "lucide-react"
import { MAKES, MODELS, YEARS } from "@/constants/constants"

const COLORS = ['Black', 'White', 'Silver', 'Red', 'Blue', 'Grey', 'Green', 'Brown']
const CAR_TYPES = ['Sedan', 'SUV', 'Truck', 'Coupe', 'Convertible', 'Hatchback', 'Van']

export default function FilterSidebar({ onFilter }) {
    const [make, setMake] = useState('')
    const [model, setModel] = useState('')
    const [year, setYear] = useState('')
    const [color, setColor] = useState('')
    const [carType, setCarType] = useState('')
    const [priceRange, setPriceRange] = useState([0, 100000])

    const handleFilter = () => {
        onFilter?.({ make, model, year, color, carType, priceRange })
    }

    const handleReset = () => {
        setMake('')
        setModel('')
        setYear('')
        setColor('')
        setCarType('')
        setPriceRange([0, 100000])
        onFilter?.(null)
    }

    return (
        <Card className="bg-[#2E3D83] text-white border-0 sticky top-8 rounded-sm">
            <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2 text-white text-lg">
                    <Filter className="w-5 h-5" />
                    <span>Filter By</span>
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
                {/* Car Type */}
                <Select value={carType} onValueChange={setCarType}>
                    <SelectTrigger className="w-full bg-white text-black">
                        <SelectValue placeholder="Any Car Type" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black">
                        {CAR_TYPES.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Color */}
                <Select value={color} onValueChange={setColor}>
                    <SelectTrigger className="w-full bg-white text-black">
                        <SelectValue placeholder="Any Color" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black">
                        {COLORS.map((c) => (
                            <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Make */}
                <Select value={make} onValueChange={setMake}>
                    <SelectTrigger className="w-full bg-white text-black">
                        <SelectValue placeholder="Any Make" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black">
                        {MAKES.map((m) => (
                            <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Model */}
                <Select value={model} onValueChange={setModel}>
                    <SelectTrigger className="w-full bg-white text-black">
                        <SelectValue placeholder="Any Model" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black">
                        {MODELS.map((m) => (
                            <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Year */}
                <Select value={year} onValueChange={setYear}>
                    <SelectTrigger className="w-full bg-white text-black">
                        <SelectValue placeholder="Any Year" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black">
                        {[...YEARS].reverse().map((y) => (
                            <SelectItem key={y} value={y}>{y}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Price Range Slider */}
                <div className="pt-2">
                    <p className="text-sm text-indigo-200 mb-3 font-medium">
                        Price: ${priceRange[0].toLocaleString()} – ${priceRange[1].toLocaleString()}
                    </p>
                    <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        min={0}
                        max={100000}
                        step={1000}
                        className="mb-6"
                    />

                    <Button
                        onClick={handleFilter}
                        className="w-full text-lg bg-[#F4C23D] hover:bg-yellow-500 text-black font-semibold py-6 rounded-sm cursor-pointer"
                    >
                        Apply Filter
                    </Button>

                    <button
                        onClick={handleReset}
                        className="w-full text-sm text-indigo-200 hover:text-white mt-3 underline cursor-pointer"
                    >
                        Reset Filters
                    </button>
                </div>
            </CardContent>
        </Card>
    )
}
