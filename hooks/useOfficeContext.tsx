import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import { Room, User, Message, MessageScope, Recording, Role } from '../types';
import { DEFAULT_ROOMS, DUMMY_USERS, MOCK_RECORDINGS } from '../constants';

interface OfficeContextType {
    currentUser: User;
    rooms: Room[];
    currentRoom: Room | null;
    messages: Message[];
    recordings: Recording[];
    joinRoom: (roomId: string) => void;
    leaveRoom: () => void;
    sendMessage: (body: string, scope: MessageScope, toUserId?: string) => void;
    toggleMic: () => void;
    toggleCamera: () => void;
    startRecording: (roomId: string) => void;
    stopRecording: (roomId: string) => void;
    getUsersInRoom: (roomId: string) => User[];
    findUserById: (userId: string) => User | undefined;
}

export const OfficeContext = createContext<OfficeContextType | undefined>(undefined);

export const useOfficeContext = () => {
    const context = useContext(OfficeContext);
    if (!context) {
        throw new Error('useOfficeContext must be used within an OfficeProvider');
    }
    return context;
};

interface OfficeProviderProps {
    children: ReactNode;
    currentUser: User;
}

export const OfficeProvider: React.FC<OfficeProviderProps> = ({ children, currentUser }) => {
    const [rooms, setRooms] = useState<Room[]>(() => 
        DEFAULT_ROOMS.map(room => ({ ...room, occupants: [], isRecording: false }))
    );
    const [allUsers, setAllUsers] = useState<User[]>(DUMMY_USERS);
    const [currentRoomId, setCurrentRoomId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [recordings, setRecordings] = useState<Recording[]>(MOCK_RECORDINGS);
    const speakingIntervalRef = useRef<number | null>(null);
    
    const findUserById = useCallback((userId: string): User | undefined => {
        return allUsers.find(u => u.id === userId);
    }, [allUsers]);

    const updateUserInState = useCallback((userId: string, updates: Partial<User>) => {
        setAllUsers(prevUsers => prevUsers.map(u => u.id === userId ? { ...u, ...updates } : u));
        setRooms(prevRooms => prevRooms.map(room => ({
            ...room,
            occupants: room.occupants.map(o => o.id === userId ? { ...o, ...updates } : o)
        })));
    }, []);

    const joinRoom = useCallback((roomId: string) => {
        if (currentRoomId === roomId) return;

        // Leave previous room
        if (currentRoomId) {
            setRooms(prev => prev.map(r => r.id === currentRoomId ? { ...r, occupants: r.occupants.filter(u => u.id !== currentUser.id) } : r));
        }

        // Join new room
        const roomToJoin = rooms.find(r => r.id === roomId);
        if (roomToJoin && roomToJoin.occupants.length < roomToJoin.capacity) {
            setRooms(prev => prev.map(r => r.id === roomId ? { ...r, occupants: [...r.occupants, currentUser] } : r));
            setCurrentRoomId(roomId);
        } else {
            alert('房間已滿！');
        }
    }, [currentRoomId, currentUser, rooms]);

    const leaveRoom = useCallback(() => {
        if (currentRoomId) {
            setRooms(prev => prev.map(r => r.id === currentRoomId ? { ...r, occupants: r.occupants.filter(u => u.id !== currentUser.id) } : r));
            setCurrentRoomId(null);
        }
    }, [currentRoomId, currentUser.id]);

    const sendMessage = useCallback((body: string, scope: MessageScope, toUserId?: string) => {
        const fromUser = findUserById(currentUser.id);
        if (!fromUser) return;
        
        const newMessage: Message = {
            id: `msg_${Date.now()}`,
            scope,
            fromUserId: currentUser.id,
            body,
            createdAt: new Date(),
            fromUser,
            ...(scope === MessageScope.Room && { roomId: currentRoomId! }),
            ...(scope === MessageScope.DM && { toUserId: toUserId! }),
        };
        setMessages(prev => [...prev, newMessage]);

        // Simulate a reply for DMs
        if (scope === MessageScope.DM && toUserId) {
            const toUser = findUserById(toUserId);
            if (toUser) {
                setTimeout(() => {
                    const replyMessage: Message = {
                        id: `msg_${Date.now() + 1}`,
                        scope: MessageScope.DM,
                        fromUserId: toUserId,
                        toUserId: currentUser.id,
                        body: `感謝您的訊息，${fromUser.name}！ (自動回覆)`,
                        createdAt: new Date(),
                        fromUser: toUser,
                    };
                    setMessages(prev => [...prev, replyMessage]);
                }, 1500);
            }
        }

    }, [currentUser.id, currentRoomId, findUserById]);

    const toggleMic = useCallback(() => {
        const newMutedState = !allUsers.find(u => u.id === currentUser.id)?.isMuted;
        updateUserInState(currentUser.id, { isMuted: newMutedState });
    }, [allUsers, currentUser.id, updateUserInState]);

    const toggleCamera = useCallback(() => {
        const newCameraState = !allUsers.find(u => u.id === currentUser.id)?.isCameraOn;
        updateUserInState(currentUser.id, { isCameraOn: newCameraState });
    }, [allUsers, currentUser.id, updateUserInState]);

    const startRecording = useCallback((roomId: string) => {
        setRooms(prev => prev.map(r => r.id === roomId ? { ...r, isRecording: true, recordingStartedAt: new Date() } : r));
    }, []);

    const stopRecording = useCallback((roomId: string) => {
        const room = rooms.find(r => r.id === roomId);
        if (room && room.isRecording && room.recordingStartedAt) {
            const startedAt = room.recordingStartedAt;
            const endedAt = new Date();
            const durationSec = Math.round((endedAt.getTime() - startedAt.getTime()) / 1000);

            const newRecording: Recording = {
                id: `rec_${Date.now()}`,
                roomId,
                roomName: room.name,
                startedAt,
                endedAt,
                durationSec,
                url: '#',
                size: durationSec * 5.5, // Dummy size
            };
            setRecordings(prev => [newRecording, ...prev]);
        }
        setRooms(prev => prev.map(r => r.id === roomId ? { ...r, isRecording: false, recordingStartedAt: undefined } : r));
    }, [rooms]);

    const getUsersInRoom = useCallback((roomId: string) => {
        return rooms.find(r => r.id === roomId)?.occupants || [];
    }, [rooms]);

    // Simulate other users' activities and speaking indicators
    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate a user joining/leaving Lobby
            const lobby = rooms.find(r => r.id === 'r_1');
            if (lobby) {
                const nonOccupants = allUsers.filter(u => u.role !== Role.Owner && !lobby.occupants.some(o => o.id === u.id) && u.id !== currentUser.id);
                if (Math.random() > 0.8 && nonOccupants.length > 0) {
                     const userToJoin = nonOccupants[Math.floor(Math.random() * nonOccupants.length)];
                     setRooms(prev => prev.map(r => r.id === 'r_1' ? {...r, occupants: [...r.occupants, userToJoin]} : r));
                } else if (Math.random() > 0.9 && lobby.occupants.length > 1) {
                    const occupantsToLeave = lobby.occupants.filter(u => u.id !== currentUser.id);
                    if (occupantsToLeave.length > 0) {
                        const userToLeave = occupantsToLeave[Math.floor(Math.random() * occupantsToLeave.length)];
                        setRooms(prev => prev.map(r => r.id === 'r_1' ? { ...r, occupants: r.occupants.filter(o => o.id !== userToLeave.id) } : r));
                    }
                }
            }
        }, 5000);

        // Simulate speaking
        speakingIntervalRef.current = window.setInterval(() => {
            const currentRoomForSpeaking = rooms.find(r => r.id === currentRoomId);
            if (currentRoomForSpeaking && currentRoomForSpeaking.occupants.length > 1) {
                const otherOccupants = currentRoomForSpeaking.occupants.filter(u => u.id !== currentUser.id);
                const userToSpeak = otherOccupants[Math.floor(Math.random() * otherOccupants.length)];
                if (userToSpeak && !userToSpeak.isMuted) {
                    updateUserInState(userToSpeak.id, { isSpeaking: true });
                    setTimeout(() => {
                        updateUserInState(userToSpeak.id, { isSpeaking: false });
                    }, Math.random() * 1500 + 500);
                }
            }
        }, 4000);

        return () => {
            clearInterval(interval);
            if (speakingIntervalRef.current) {
                clearInterval(speakingIntervalRef.current);
            }
        };
    }, [rooms, allUsers, currentUser.id, updateUserInState, currentRoomId]);

    const currentRoom = rooms.find(r => r.id === currentRoomId) || null;

    const value: OfficeContextType = {
        currentUser,
        rooms,
        currentRoom,
        messages,
        recordings,
        joinRoom,
        leaveRoom,
        sendMessage,
        toggleMic,
        toggleCamera,
        startRecording,
        stopRecording,
        getUsersInRoom,
        findUserById,
    };

    return (
        <OfficeContext.Provider value={value}>
            {children}
        </OfficeContext.Provider>
    );
};
