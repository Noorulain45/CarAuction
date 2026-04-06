'use client'
import { useState } from 'react'
import Hero from './Hero'
import LiveAuctions from './LiveAuctions'

export default function HomeClient() {
    const [searchFilters, setSearchFilters] = useState(null)

    return (
        <>
            <Hero onSearch={setSearchFilters} />
            <LiveAuctions searchFilters={searchFilters} />
        </>
    )
}
