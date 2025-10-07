import React from 'react';
import { useOfficeContext } from '../hooks/useOfficeContext';
import { Room } from '../types';
import { HashtagIcon, LockClosedIcon, UserGroupIcon, MicrophoneIcon, PlusIcon, OfficeBuildingIcon } from './Icons';

const Sidebar: React.FC = () => {
    const { rooms, currentRoom, joinRoom, currentUser } = useOfficeContext();

    return (
        <div className="w-64 bg-gray-800 flex flex-col border-r border-gray-700">
            <header className="p-4 border-b border-gray-700 flex items-center gap-2">
                <OfficeBuildingIcon className="w-6 h-6 text-indigo-400" />
                <h1 className="text-lg font-bold">Nexus Office</h1>
            </header>
            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">房間</h2>
                <div className="space-y-2">
                    {rooms.map(room => (
                        <RoomItem key={room.id} room={room} isActive={currentRoom?.id === room.id} onJoin={joinRoom} />
                    ))}
                </div>
                <button className="w-full flex items-center justify-center gap-2 mt-4 px-3 py-2 text-sm font-medium text-gray-300 bg-gray-700 rounded-md hover:bg-gray-600">
                    <PlusIcon />
                    新增房間
                </button>
            </div>
            <div className="p-4 border-t border-gray-700 flex items-center gap-3">
                 <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-10 h-10 rounded-full border-2 border-green-500" />
                 <div>
                    <p className="font-semibold text-white">{currentUser.name}</p>
                    <p className="text-xs text-gray-400">{currentUser.role}</p>
                 </div>
            </div>
        </div>
    );
};

interface RoomItemProps {
    room: Room;
    isActive: boolean;
    onJoin: (roomId: string) => void;
}

const RoomItem: React.FC<RoomItemProps> = ({ room, isActive, onJoin }) => {
    const isFull = room.occupants.length >= room.capacity;
    const baseClasses = "w-full text-left px-3 py-2 rounded-md flex items-center justify-between transition-colors duration-150";
    const activeClasses = "bg-indigo-600 text-white shadow-lg";
    const inactiveClasses = isFull ? "bg-gray-700 text-gray-500 cursor-not-allowed" : "bg-gray-700 hover:bg-gray-600";
    const itemClasses = `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;

    return (
        <button className={itemClasses} onClick={() => onJoin(room.id)} disabled={isFull && !isActive}>
            <div className="flex items-center gap-2">
                <HashtagIcon className="w-5 h-5" />
                <span className="font-medium">{room.name}</span>
                 {room.isRecording && <MicrophoneIcon className="w-4 h-4 text-red-500 animate-pulse" />}
            </div>
            <div className="flex items-center gap-2 text-xs font-mono bg-gray-800 px-2 py-1 rounded">
                <UserGroupIcon className="w-4 h-4" />
                <span>{room.occupants.length}/{room.capacity}</span>
                {isFull && <LockClosedIcon className="w-4 h-4 text-yellow-400" />}
            </div>
        </button>
    );
};

export default Sidebar;