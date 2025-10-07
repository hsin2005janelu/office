import React, { useState, useMemo } from 'react';
import { MOCK_PRESENCE_SUMMARY, MOCK_PRESENCE_SESSIONS } from '../constants';
import { PresenceSession, PresenceSummary } from '../types';
import { ArrowDownTrayIcon, CalendarIcon, ChevronDownIcon, ChevronRightIcon } from './Icons';

const AttendanceView: React.FC = () => {
    const [date, setDate] = useState(new Date(new Date().getTime() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
    const [expandedUsers, setExpandedUsers] = useState<Set<string>>(new Set());
    
    // In a real app, this data would be fetched based on the selected date
    const summaryData = useMemo(() => MOCK_PRESENCE_SUMMARY, []);
    const sessionData = useMemo(() => MOCK_PRESENCE_SESSIONS, []);

    const toggleUserExpansion = (userId: string) => {
        setExpandedUsers(prev => {
            const newSet = new Set(prev);
            if (newSet.has(userId)) {
                newSet.delete(userId);
            } else {
                newSet.add(userId);
            }
            return newSet;
        });
    };

    const formatDuration = (seconds: number): string => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        return `${h}h ${m}m`;
    };
    
    const formatTime = (date: Date): string => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    const handleExport = () => {
        // This is a mock export function
        console.log("Exporting data for date:", date);
        alert("CSV 匯出功能為模擬。請檢查主控台中的數據。");
    };

    return (
        <div className="bg-gray-900 p-6 rounded-lg shadow-xl">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">出勤紀錄</h2>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="bg-gray-700 text-white pl-10 pr-3 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition"
                    >
                        <ArrowDownTrayIcon />
                        匯出 CSV
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3 w-12"></th>
                            <th scope="col" className="px-6 py-3">成員</th>
                            <th scope="col" className="px-6 py-3">首次上線</th>
                            <th scope="col" className="px-6 py-3">最後離線</th>
                            <th scope="col" className="px-6 py-3">總上線時間</th>
                            <th scope="col" className="px-6 py-3">連線次數</th>
                        </tr>
                    </thead>
                    <tbody>
                        {summaryData.map((summary) => (
                            <React.Fragment key={summary.userId}>
                                <tr className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="px-6 py-4">
                                        <button onClick={() => toggleUserExpansion(summary.userId)}>
                                            {expandedUsers.has(summary.userId) ? <ChevronDownIcon /> : <ChevronRightIcon />}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-white">{summary.name}</td>
                                    <td className="px-6 py-4">{formatTime(summary.firstOnlineAt)}</td>
                                    <td className="px-6 py-4">{formatTime(summary.lastOfflineAt)}</td>
                                    <td className="px-6 py-4 font-semibold">{formatDuration(summary.totalOnlineSec)}</td>
                                    <td className="px-6 py-4 text-center">{summary.sessionsCount}</td>
                                </tr>
                                {expandedUsers.has(summary.userId) && (
                                    <tr className="bg-gray-800/50">
                                        <td colSpan={6} className="p-0">
                                            <div className="p-4 bg-gray-900/50">
                                                <h4 className="font-bold text-indigo-400 mb-2">{summary.name} 的連線詳情</h4>
                                                <table className="w-full text-xs">
                                                    <thead className="text-gray-400">
                                                        <tr>
                                                            <th className="px-4 py-2 text-left">連線</th>
                                                            <th className="px-4 py-2 text-left">開始時間</th>
                                                            <th className="px-4 py-2 text-left">結束時間</th>
                                                            <th className="px-4 py-2 text-left">持續時間</th>
                                                            <th className="px-4 py-2 text-left">曾造訪房間</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {sessionData.filter(s => s.userId === summary.userId).map(session => (
                                                            <tr key={session.sessionIndex} className="border-b border-gray-700 last:border-b-0">
                                                                <td className="px-4 py-2">{session.sessionIndex}</td>
                                                                <td className="px-4 py-2">{formatTime(session.onlineAt)}</td>
                                                                <td className="px-4 py-2">{formatTime(session.offlineAt)}</td>
                                                                <td className="px-4 py-2">{formatDuration(session.durationSec)}</td>
                                                                <td className="px-4 py-2">{session.roomsVisited.join(', ')}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AttendanceView;