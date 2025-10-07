import React from 'react';
import { useOfficeContext } from '../hooks/useOfficeContext';
import VideoGrid from './VideoGrid';
import Controls from './Controls';
import { MicrophoneIcon, VideoCameraIcon, PhoneXMarkIcon, ShieldCheckIcon, InformationCircleIcon } from './Icons';
import { Role } from '../types';

const MainPanel: React.FC = () => {
    const { currentRoom, leaveRoom, startRecording, stopRecording, currentUser } = useOfficeContext();

    if (!currentRoom) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center bg-gray-800 p-8 text-center">
                <div className="max-w-md">
                    <OfficeBuildingIcon className="w-24 h-24 mx-auto text-gray-600" />
                    <h2 className="mt-6 text-2xl font-bold text-white">歡迎來到辦公室</h2>
                    <p className="mt-2 text-gray-400">
                        請從左側邊欄選擇一個房間加入對話並與您的團隊協作。
                    </p>
                </div>
            </div>
        );
    }
    
    const isAdmin = currentUser.role === Role.Owner || currentUser.role === Role.Admin;

    return (
        <div className="flex-1 flex flex-col bg-gray-800 overflow-hidden">
            <header className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-900/50">
                <div>
                    <h2 className="text-xl font-bold">{currentRoom.name}</h2>
                    <p className="text-sm text-gray-400">您已在房間中，打聲招呼吧！</p>
                </div>
                {isAdmin && (
                    !currentRoom.isRecording ? (
                        <button
                            onClick={() => startRecording(currentRoom.id)}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 transition"
                        >
                            <MicrophoneIcon /> 開始錄影
                        </button>
                    ) : (
                        <button
                            onClick={() => stopRecording(currentRoom.id)}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 transition animate-pulse"
                        >
                            <div className="w-2 h-2 bg-white rounded-full"></div> 停止錄影
                        </button>
                    )
                )}
            </header>
            
            {currentRoom.isRecording && (
                <div className="bg-yellow-900/50 text-yellow-300 text-sm px-4 py-2 flex items-center gap-2">
                    <InformationCircleIcon />
                    此房間正在錄影中。留下即表示您同意被錄影。
                </div>
            )}

            <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
                <VideoGrid />
            </main>
            
            <footer className="p-4 bg-gray-900/50 border-t border-gray-700">
                <Controls onLeave={leaveRoom} />
            </footer>
        </div>
    );
};

const OfficeBuildingIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6h1.5m-1.5 3h1.5m-1.5 3h1.5M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M12.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" />
  </svg>
);

export default MainPanel;