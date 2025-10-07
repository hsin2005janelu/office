import React, { useState } from 'react';
import AttendanceView from './AttendanceView';
import { UserGroupIcon, HashtagIcon, VideoCameraIcon, ArrowPathIcon } from './Icons';

type AdminTab = 'attendance' | 'rooms' | 'recordings';

const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<AdminTab>('attendance');

    const renderContent = () => {
        switch (activeTab) {
            case 'attendance':
                return <AttendanceView />;
            case 'rooms':
                return <Placeholder content="房間管理" />;
            case 'recordings':
                 return <Placeholder content="錄影管理" />;
            default:
                return null;
        }
    };

    return (
        <div className="flex-1 flex flex-col bg-gray-800 overflow-hidden">
            <div className="px-6 border-b border-gray-700">
                <nav className="flex space-x-4">
                    <TabButton icon={<UserGroupIcon />} label="出勤狀況" isActive={activeTab === 'attendance'} onClick={() => setActiveTab('attendance')} />
                    <TabButton icon={<HashtagIcon />} label="房間管理" isActive={activeTab === 'rooms'} onClick={() => setActiveTab('rooms')} />
                    <TabButton icon={<VideoCameraIcon />} label="錄影管理" isActive={activeTab === 'recordings'} onClick={() => setActiveTab('recordings')} />
                </nav>
            </div>
            <main className="flex-1 p-6 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    );
};

interface TabButtonProps {
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}
const TabButton: React.FC<TabButtonProps> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-3 py-3 text-sm font-medium border-b-2 transition-colors ${
            isActive
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-gray-400 hover:text-white'
        }`}
    >
        {icon}
        {label}
    </button>
);

const Placeholder: React.FC<{content: string}> = ({content}) => (
    <div className="h-full flex flex-col items-center justify-center text-gray-500 bg-gray-900/50 rounded-lg">
        <ArrowPathIcon className="w-16 h-16 animate-spin" />
        <p className="mt-4 text-lg font-semibold">{content} - 即將推出</p>
        <p className="text-sm">此功能正在開發中。</p>
    </div>
);


export default AdminDashboard;