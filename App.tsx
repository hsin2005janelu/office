import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { OfficeContext, OfficeProvider } from './hooks/useOfficeContext';
import Sidebar from './components/Sidebar';
import MainPanel from './components/MainPanel';
import ChatPanel from './components/ChatPanel';
import { User, Role } from './types';
import { DUMMY_USERS, ROLE_TRANSLATIONS } from './constants';
import AdminDashboard from './components/AdminDashboard';
import { LoginIcon, OfficeBuildingIcon, LogoutIcon } from './components/Icons';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

    const login = (user: User) => {
        setCurrentUser(user);
        setIsAuthenticated(true);
    };

    const logout = () => {
        setCurrentUser(null);
        setIsAuthenticated(false);
        setIsAdminDashboardOpen(false);
    };

    if (!isAuthenticated || !currentUser) {
        return <LoginScreen onLogin={login} />;
    }

    return (
        <OfficeProvider currentUser={currentUser}>
            <div className="flex h-screen w-full bg-gray-900 text-gray-200 font-sans">
                {isAdminDashboardOpen ? (
                    <div className="flex-1 flex flex-col">
                        <header className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700 shadow-md">
                            <h1 className="text-xl font-bold flex items-center gap-2">
                                <OfficeBuildingIcon />
                                管理後台
                            </h1>
                             <button
                                onClick={() => setIsAdminDashboardOpen(false)}
                                className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition"
                            >
                                返回辦公室
                            </button>
                        </header>
                        <AdminDashboard />
                    </div>
                ) : (
                    <div className="flex flex-1 overflow-hidden">
                        <Sidebar />
                        <MainPanel />
                        <ChatPanel />
                    </div>
                )}
                <AppControls 
                    currentUser={currentUser} 
                    onLogout={logout} 
                    onToggleAdmin={() => setIsAdminDashboardOpen(!isAdminDashboardOpen)}
                    isAdminOpen={isAdminDashboardOpen}
                />
            </div>
        </OfficeProvider>
    );
};

interface LoginScreenProps {
    onLogin: (user: User) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
    return (
        <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center">
            <div className="p-8 bg-gray-800 border border-gray-700 rounded-lg shadow-xl w-full max-w-md text-center">
                <div className="flex justify-center mb-6">
                    <OfficeBuildingIcon className="w-16 h-16 text-indigo-500" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">歡迎來到 Nexus Office</h1>
                <p className="text-gray-400 mb-8">請選擇一位使用者登入。</p>
                <div className="space-y-4">
                    {DUMMY_USERS.map(user => (
                        <button
                            key={user.id}
                            onClick={() => onLogin(user)}
                            className="w-full flex items-center justify-center gap-3 px-6 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-transform transform hover:scale-105"
                        >
                            <LoginIcon />
                            以 {user.name} ({ROLE_TRANSLATIONS[user.role]}) 身分登入
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};


interface AppControlsProps {
    currentUser: User;
    onLogout: () => void;
    onToggleAdmin: () => void;
    isAdminOpen: boolean;
}

const AppControls: React.FC<AppControlsProps> = ({ currentUser, onLogout, onToggleAdmin, isAdminOpen }) => {
    const isAdmin = currentUser.role === Role.Owner || currentUser.role === Role.Admin;

    return (
        <div className="absolute bottom-4 right-4 flex items-center gap-3">
            {isAdmin && (
                <button
                    onClick={onToggleAdmin}
                    className="p-3 bg-gray-700 rounded-full text-white hover:bg-indigo-600 transition-colors tooltip"
                    data-tooltip={isAdminOpen ? "返回辦公室" : "管理後台"}
                >
                    <OfficeBuildingIcon />
                </button>
            )}
            <button
                onClick={onLogout}
                className="p-3 bg-red-600 rounded-full text-white hover:bg-red-700 transition-colors tooltip"
                data-tooltip="離開辦公室"
            >
                <LogoutIcon />
            </button>
             {/* Fix: Removed unsupported 'jsx' prop from style tag. This is a Next.js feature and is not supported in this project. */}
             <style>{`
                .tooltip {
                    position: relative;
                }
                .tooltip:before {
                    content: attr(data-tooltip);
                    position: absolute;
                    bottom: 125%;
                    right: 0;
                    transform: translateX(25%);
                    background-color: #1f2937;
                    color: #fff;
                    padding: 4px 8px;
                    border-radius: 4px;
                    font-size: 12px;
                    white-space: nowrap;
                    opacity: 0;
                    visibility: hidden;
                    transition: opacity 0.2s, visibility 0.2s;
                    pointer-events: none;
                }
                .tooltip:hover:before {
                    opacity: 1;
                    visibility: visible;
                }
            `}</style>
        </div>
    );
};

export default App;