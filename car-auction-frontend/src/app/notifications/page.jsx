"use client";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { getUser } from "@/redux/slices/auth/authSlice";
import {
    useGetNotificationsQuery,
    useMarkAsReadMutation,
} from "@/redux/slices/notifications/notificationApi";
import Header from "@/components/Layouts/Header";
import Footer from "@/components/Layouts/Footer";
import { getSocket, initSocket } from "@/lib/socket";
import { Bell, BellOff, Check } from "lucide-react";

const NotificationsPage = () => {
    const user = useSelector(getUser);

    const { data: notifications = [], refetch } = useGetNotificationsQuery(
        user?._id,
        { skip: !user?._id }
    );

    const [markAsRead] = useMarkAsReadMutation();

    useEffect(() => {
        if (!user?._id) return;
        const socket = getSocket() || initSocket(user._id);
        socket.emit("join", user._id);
        socket.on("notification", () => refetch());
        return () => socket.off("notification");
    }, [user?._id, refetch]);

    const handleToggleRead = async (e, notification) => {
        e.stopPropagation();
        if (!notification.read) {
            await markAsRead(notification._id);
        }
    };

    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
                {/* Page Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <Bell className="w-6 h-6 text-[#2E3D83]" />
                        <h1 className="text-2xl font-bold text-[#2E3D83]">Notifications</h1>
                        {unreadCount > 0 && (
                            <span className="bg-[#F4C23D] text-black text-xs font-bold px-2 py-0.5 rounded-full">
                                {unreadCount} unread
                            </span>
                        )}
                    </div>

                    {/* Mark all as read */}
                    {unreadCount > 0 && (
                        <button
                            onClick={async () => {
                                await Promise.all(
                                    notifications
                                        .filter((n) => !n.read)
                                        .map((n) => markAsRead(n._id))
                                );
                            }}
                            className="text-sm text-[#2E3D83] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                            <Check className="w-4 h-4" />
                            Mark all as read
                        </button>
                    )}
                </div>

                {/* Notifications List */}
                {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-gray-400 gap-3">
                        <BellOff className="w-12 h-12" />
                        <p className="text-lg">No notifications yet</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {notifications.map((n) => (
                            <div
                                key={n._id}
                                className={`flex items-start justify-between gap-4 p-4 rounded-sm border transition-colors ${
                                    n.read
                                        ? "bg-white border-gray-200 text-gray-500"
                                        : "bg-blue-50 border-blue-200 text-gray-800"
                                }`}
                            >
                                <div className="flex items-start gap-3 flex-1 min-w-0">
                                    {/* Unread dot */}
                                    <span
                                        className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
                                            n.read ? "bg-gray-300" : "bg-[#2E3D83]"
                                        }`}
                                    />
                                    <div className="min-w-0">
                                        <p className={`text-sm leading-relaxed ${n.read ? "font-normal" : "font-medium"}`}>
                                            {n.message}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {new Date(n.createdAt).toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                {/* Mark as read toggle */}
                                <button
                                    onClick={(e) => handleToggleRead(e, n)}
                                    disabled={n.read}
                                    title={n.read ? "Already read" : "Mark as read"}
                                    className={`flex-shrink-0 flex items-center gap-1 text-xs px-3 py-1.5 rounded-sm border transition-colors cursor-pointer ${
                                        n.read
                                            ? "border-gray-200 text-gray-400 bg-gray-50 cursor-default"
                                            : "border-[#2E3D83] text-[#2E3D83] hover:bg-[#2E3D83] hover:text-white"
                                    }`}
                                >
                                    <Check className="w-3 h-3" />
                                    {n.read ? "Read" : "Mark read"}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default NotificationsPage;
