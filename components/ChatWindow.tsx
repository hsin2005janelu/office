import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useOfficeContext } from '../hooks/useOfficeContext';
import { MessageScope, Message } from '../types';
import { PaperAirplaneIcon } from './Icons';

interface ChatWindowProps {
    scope: MessageScope;
    roomId?: string | null;
    dmTargetId?: string | null;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ scope, roomId, dmTargetId }) => {
    const { messages, sendMessage, currentUser, findUserById } = useOfficeContext();
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const filteredMessages = useMemo(() => {
        return messages.filter(msg => {
            if (msg.scope !== scope) return false;
            if (scope === MessageScope.Room) return msg.roomId === roomId;
            if (scope === MessageScope.DM) {
                return (
                    (msg.fromUserId === currentUser.id && msg.toUserId === dmTargetId) ||
                    (msg.fromUserId === dmTargetId && msg.toUserId === currentUser.id)
                );
            }
            return true; // Workspace scope
        });
    }, [messages, scope, roomId, dmTargetId, currentUser.id]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim()) {
            sendMessage(newMessage, scope, dmTargetId ?? undefined);
            setNewMessage('');
        }
    };
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [filteredMessages]);

    return (
        <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                {filteredMessages.map(msg => <ChatMessageItem key={msg.id} message={msg} />)}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-gray-700">
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={e => setNewMessage(e.target.value)}
                        placeholder="輸入訊息..."
                        className="flex-1 bg-gray-700 text-white px-3 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button type="submit" className="p-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                        <PaperAirplaneIcon />
                    </button>
                </form>
            </div>
        </div>
    );
};

const ChatMessageItem: React.FC<{ message: Message }> = ({ message }) => {
    const { currentUser } = useOfficeContext();
    const isCurrentUser = message.fromUserId === currentUser.id;
    
    return (
        <div className={`flex items-start gap-3 ${isCurrentUser ? 'justify-end' : ''}`}>
             {!isCurrentUser && message.fromUser && (
                <img src={message.fromUser.avatarUrl} alt={message.fromUser.name} className="w-8 h-8 rounded-full" />
             )}
            <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'}`}>
                <div className={`px-4 py-2 rounded-lg max-w-xs ${isCurrentUser ? 'bg-indigo-600 text-white' : 'bg-gray-600'}`}>
                    {!isCurrentUser && message.fromUser && (
                         <p className="text-xs font-bold text-indigo-300 mb-1">{message.fromUser.name}</p>
                    )}
                    <p className="text-sm">{message.body}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">{new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
             {isCurrentUser && message.fromUser && (
                <img src={message.fromUser.avatarUrl} alt={message.fromUser.name} className="w-8 h-8 rounded-full" />
             )}
        </div>
    );
};

export default ChatWindow;