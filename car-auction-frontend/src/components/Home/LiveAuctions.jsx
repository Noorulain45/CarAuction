"use client"
import { useGetAuctionsQuery } from '@/redux/slices/auctions/auctionApi'
import LiveAuctionCard from '../common/LiveAuctionCard'

export default function LiveAuctions({ searchFilters }) {
    const { data: auctions = [], isLoading, isError } = useGetAuctionsQuery()

    const { make, model, year, price } = searchFilters || {}
    const isSearching = make || model || year || price

    const filtered = isSearching
        ? auctions.filter((auction) => {
            const car = auction.car
            const bid = auction.currentBid || 0
            let priceMatch = true
            if (price) {
                const [min, max] = price.split('-').map(Number)
                priceMatch = bid >= min && bid <= max
            }
            return (
                (!make || car.make?.toLowerCase() === make.toLowerCase()) &&
                (!model || car.model?.toLowerCase() === model.toLowerCase()) &&
                (!year || String(car.year) === String(year)) &&
                priceMatch
            )
        })
        : auctions
            .slice()
            .sort((a, b) => new Date(b.startTime) - new Date(a.startTime))
            .slice(0, 4)

    if (isLoading) return <p className="text-center py-10">Loading auctions...</p>
    if (isError) return <p className="text-center text-red-500 py-10">Failed to load auctions.</p>

    return (
        <section className="bg-[#2E3D83] py-16 my-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white mb-2">
                        {isSearching ? 'Search Results' : 'Live Auction'}
                    </h2>
                    <div className="w-16 h-1 bg-[#F4C23D] mx-auto"></div>
                </div>

                {filtered.length === 0 ? (
                    <p className="text-center text-white/70 text-lg py-10">
                        No auctions found matching your search.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filtered.map((auction) => (
                            <LiveAuctionCard key={auction._id} auction={auction} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}
