import React, { useState, useMemo } from 'react';
import { useOfficeContext } from '../hooks/useOfficeContext';
import ChatWindow from './ChatWindow';
import { MessageScope, User } from '../types';
import { ChatBubbleLeftRightIcon, BuildingOfficeIcon, UserCircleIcon } from './Icons';

const ChatPanel: React.FC = () => {
    const { currentUser, currentRoom, messages, findUserById, rooms } = useOfficeContext();
    const [activeTab, setActiveTab] = useState<MessageScope>(MessageScope.Workspace);
    const [dmTarget, setDmTarget] = useState<User | null>(null);

    const allOfficeUsers = useMemo(() => {
        const userSet = new Set<User>();
        rooms.forEach(room => room.occupants.forEach(user => userSet.add(user)));
        // In a real app, you'd fetch all workspace members
        const owner = findUserById('u_1');
        if (owner) userSet.add(owner);
        return Array.from(userSet).filter(u => u.id !== currentUser.id);
    }, [rooms, findUserById, currentUser.id]);

    const handleTabClick = (tab: MessageScope) => {
        setActiveTab(tab);
        if (tab !== MessageScope.DM) {
            setDmTarget(null);
        } else if (allOfficeUsers.length > 0) {
            setDmTarget(allOfficeUsers[0]);
        }
    };

    const handleDmUserSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const user = findUserById(e.target.value);
        if (user) {
            setDmTarget(user);
        }
    };
    
    const tabs = [
        { scope: MessageScope.Workspace, icon: <BuildingOfficeIcon />, label: '全域公告' },
        { scope: MessageScope.Room, icon: <ChatBubbleLeftRightIcon />, label: '房間聊天', disabled: !currentRoom },
        { scope: MessageScope.DM, icon: <UserCircleIcon />, label: '私人訊息' },
    ];

    return (
        <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col pb-20">
            <header className="p-4 border-b border-gray-700">
                <div className="flex justify-around">
                    {tabs.map(tab => (
                        <button
                            key={tab.scope}
                            onClick={() => !tab.disabled && handleTabClick(tab.scope)}
                            disabled={tab.disabled}
                            className={`p-2 rounded-md transition-colors ${activeTab === tab.scope ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700'} ${tab.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                            title={tab.label}
                        >
                            {tab.icon}
                        </button>
                    ))}
                </div>
            </header>

            {activeTab === MessageScope.DM && (
                <div className="p-2 border-b border-gray-700">
                    <select
                        onChange={handleDmUserSelect}
                        value={dmTarget?.id || ''}
                        className="w-full bg-gray-700 text-white p-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        {allOfficeUsers.map(user => (
                            <option key={user.id} value={user.id}>{user.name}</option>
                        ))}
                    </select>
                </div>
            )}
            
            <ChatWindow 
                scope={activeTab} 
                roomId={currentRoom?.id}
                dmTargetId={dmTarget?.id}
            />
        </div>
    );
};

export default ChatPanel;