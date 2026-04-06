'use client'
import { useState } from 'react'
import FilterSidebar from '@/components/Auction/FilterSidebar'
import AuctionCard from '@/components/common/AuctionCard'
import PageBreadcrumb from '@/components/common/PageBreadcrumb'
import Footer from '@/components/Layouts/Footer'
import Header from '@/components/Layouts/Header'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useGetAuctionsQuery } from '@/redux/slices/auctions/auctionApi'

function applyFilters(auctions, filters) {
    if (!filters) return auctions
    const { make, model, year, color, carType, priceRange } = filters
    return auctions.filter((auction) => {
        const car = auction.car
        const bid = auction.currentBid || 0
        return (
            (!make || car.make?.toLowerCase() === make.toLowerCase()) &&
            (!model || car.model?.toLowerCase() === model.toLowerCase()) &&
            (!year || String(car.year) === String(year)) &&
            (!color || car.color?.toLowerCase() === color.toLowerCase()) &&
            (!carType || car.carType?.toLowerCase() === carType.toLowerCase()) &&
            bid >= priceRange[0] && bid <= priceRange[1]
        )
    })
}

function applySort(auctions, sortBy) {
    const list = [...auctions]
    switch (sortBy) {
        case 'price-low': return list.sort((a, b) => (a.currentBid || 0) - (b.currentBid || 0))
        case 'price-high': return list.sort((a, b) => (b.currentBid || 0) - (a.currentBid || 0))
        case 'ending-soon': return list.sort((a, b) => new Date(a.endTime) - new Date(b.endTime))
        case 'most-bids': return list.sort((a, b) => (b.totalBids || 0) - (a.totalBids || 0))
        default: return list.sort((a, b) => new Date(b.startTime) - new Date(a.startTime))
    }
}

export default function AuctionPage() {
    const { data: auctions = [], isLoading, isError } = useGetAuctionsQuery()
    const [filters, setFilters] = useState(null)
    const [sortBy, setSortBy] = useState('newest')

    if (isLoading) return <p className="text-center py-20">Loading auctions...</p>
    if (isError) return <p className="text-center text-red-500 py-20">Failed to load auctions.</p>

    const filtered = applySort(applyFilters(auctions, filters), sortBy)

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <PageBreadcrumb
                title="Auction"
                description="Browse our live auctions and find your perfect vehicle"
                breadcrumbItems={[
                    { label: "Home", href: "/" },
                    { label: "Auction", href: null }
                ]}
            />

            <div className='flex items-center justify-center w-full'>
                <main className="px-4 py-8 w-full max-w-[1440px]">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Left Section */}
                        <div className="flex-1 min-w-0">
                            {/* Top Bar */}
                            <div className="bg-[#2E3D83] text-white px-4 sm:px-6 py-4 rounded-sm mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                <span className="font-medium">
                                    Showing {filtered.length} Result{filtered.length !== 1 ? 's' : ''}
                                </span>

                                <div className="flex items-center space-x-2">
                                    <span className="text-sm">Sort By</span>
                                    <Select value={sortBy} onValueChange={setSortBy}>
                                        <SelectTrigger className="bg-white text-black w-full sm:min-w-[200px]">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white text-black">
                                            <SelectItem value="newest">Newest</SelectItem>
                                            <SelectItem value="price-low">Price: Low to High</SelectItem>
                                            <SelectItem value="price-high">Price: High to Low</SelectItem>
                                            <SelectItem value="ending-soon">Ending Soon</SelectItem>
                                            <SelectItem value="most-bids">Most Bids</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Auction Cards */}
                            {filtered.length === 0 ? (
                                <p className="text-center text-gray-500 py-20 text-lg">
                                    No auctions match your filters.
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {filtered.map((auction) => (
                                        <AuctionCard key={auction._id} auction={auction} />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right Section - Filters */}
                        <div className="w-full lg:w-80 flex-shrink-0">
                            <FilterSidebar onFilter={setFilters} />
                        </div>
                    </div>
                </main>
            </div>

            <Footer />
        </div>
    )
}
