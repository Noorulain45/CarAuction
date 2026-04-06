"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Bell, CarFront, LogOut, Mail, Menu, Star, X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { isAuthenticated, getUser, actions } from "@/redux/slices/auth/authSlice";
import { useRouter } from "next/navigation";
import { useGetNotificationsQuery } from "@/redux/slices/notifications/notificationApi";
import { getSocket, initSocket } from "@/lib/socket";

const Header = () => {
    const auth = useSelector(isAuthenticated);
    const user = useSelector(getUser);
    const dispatch = useDispatch();
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        dispatch(actions.logout());
        setMenuOpen(false);
        router.push("/login");
    };

    const {
        data: notifications = [],
        refetch,
    } = useGetNotificationsQuery(user?._id, { skip: !user?._id });

    useEffect(() => {
        if (!user?._id) return;

        const socket = getSocket() || initSocket(user._id);

        socket.emit("join", user._id);

        socket.on("notification", () => {
            refetch();
        });

        return () => {
            socket.off("notification");
        };
    }, [user?._id, refetch]);

    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <header className="bg-[#E8EDFA] w-full z-50 font-lato">
            {/* Top bar */}
            <div className="bg-[#2E3D83] text-white text-sm py-3 px-4 md:px-10 lg:px-20 flex justify-between items-center">
                <p className="flex items-center gap-2">
                    Call Us <span>570-694-4002</span>
                </p>
                <p className="hidden sm:flex items-center gap-2">
                    <Mail className="w-4 h-4" /> Email <span>info@cardeposit.com</span>
                </p>
            </div>

            {/* Main navbar */}
            <div className="flex justify-between items-center py-4 px-4 md:px-10 lg:px-20 bg-transparent text-[#2E3D83]">
                {/* Logo */}
                <div className="flex items-center gap-4">
                    <img src="/assets/logo.png" alt="Car Depot" className="h-8" />
                </div>

                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex gap-6 text-sm">
                    <Link className="hover:text-yellow-500" href="/">Home</Link>
                    <Link className="hover:text-yellow-500" href="/auctions">Car Auction</Link>
                    <Link className="hover:text-yellow-500" href="/sell-car">Sell Your Car</Link>
                    <Link className="hover:text-yellow-500" href="/about-us">About Us</Link>
                    <Link className="hover:text-yellow-500" href="/contact">Contact</Link>
                </nav>

                {/* Right side */}
                <div className="hidden md:flex items-center gap-4">
                    {auth ? (
                        <>
                            <Link href="/wishlist" className="text-sm text-[#2E3D83] hover:text-[#F4C23D]">
                                <Star />
                            </Link>
                            <Link href="/notifications" className="relative">
                                <Bell />
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
                                        {unreadCount}
                                    </span>
                                )}
                            </Link>
                            <Link href="/profile" className="text-sm text-[#2E3D83] hover:text-[#F4C23D]">
                                <CarFront />
                            </Link>
                            <button onClick={handleLogout} className="text-[#2E3D83] hover:text-red-500" title="Logout">
                                <LogOut className="w-5 h-5" />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm text-blue-600 hover:text-yellow-500">
                                Sign in
                            </Link>
                            <Button variant="primary" className="bg-yellow-500 text-black text-sm hover:bg-yellow-400">
                                <Link href="/register">Register Now</Link>
                            </Button>
                        </>
                    )}
                </div>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden text-[#2E3D83]"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-[#E8EDFA] border-t border-blue-100 px-4 pb-4 flex flex-col gap-3 text-[#2E3D83] text-sm">
                    <Link className="py-2 hover:text-yellow-500" href="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link className="py-2 hover:text-yellow-500" href="/auctions" onClick={() => setMenuOpen(false)}>Car Auction</Link>
                    <Link className="py-2 hover:text-yellow-500" href="/sell-car" onClick={() => setMenuOpen(false)}>Sell Your Car</Link>
                    <Link className="py-2 hover:text-yellow-500" href="/about-us" onClick={() => setMenuOpen(false)}>About Us</Link>
                    <Link className="py-2 hover:text-yellow-500" href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
                    <div className="flex items-center gap-4 pt-2 border-t border-blue-100">
                        {auth ? (
                            <>
                                <Link href="/wishlist" onClick={() => setMenuOpen(false)}><Star className="w-5 h-5" /></Link>
                                <Link href="/notifications" className="relative" onClick={() => setMenuOpen(false)}>
                                    <Bell className="w-5 h-5" />
                                    {unreadCount > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
                                            {unreadCount}
                                        </span>
                                    )}
                                </Link>
                                <Link href="/profile" onClick={() => setMenuOpen(false)}><CarFront className="w-5 h-5" /></Link>
                                <button onClick={handleLogout} className="text-[#2E3D83] hover:text-red-500" title="Logout">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="text-blue-600 hover:text-yellow-500" onClick={() => setMenuOpen(false)}>Sign in</Link>
                                <Button variant="primary" className="bg-yellow-500 text-black text-sm hover:bg-yellow-400">
                                    <Link href="/register" onClick={() => setMenuOpen(false)}>Register Now</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
