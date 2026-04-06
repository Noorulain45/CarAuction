// src/lib/useNotificationsSocket.js
"use client";

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { initSocket, getSocket } from './socket'; 
import { addNotification } from '@/redux/slices/notifications/notificationSlice';

export default function useNotificationsSocket() {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth) || {};

    useEffect(() => {
        if (!user?._id) return;

        const socket = initSocket(user._id);

        // Join user room
        socket.emit('join', user._id);

        // Listen for new notifications
        socket.on('notification', (notification) => {
            dispatch(addNotification(notification));
        });

        return () => {
            const s = getSocket();
            if (s) {
                s.off('notification');
                s.disconnect();
            }
        };
    }, [user?._id]);
}
