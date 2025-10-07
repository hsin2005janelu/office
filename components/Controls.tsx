import React from 'react';
import { useOfficeContext } from '../hooks/useOfficeContext';
import { MicrophoneIcon, MicrophoneSlashIcon, VideoCameraIcon, VideoCameraSlashIcon, PhoneXMarkIcon } from './Icons';

interface ControlsProps {
    onLeave: () => void;
}

const Controls: React.FC<ControlsProps> = ({ onLeave }) => {
    const { currentUser, toggleMic, toggleCamera } = useOfficeContext();
    const { isMuted, isCameraOn } = currentUser;

    return (
        <div className="flex items-center justify-center gap-4">
            <button
                onClick={toggleMic}
                className={`p-3 rounded-full transition-colors tooltip ${isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 hover:bg-gray-500'}`}
                data-tooltip={isMuted ? "取消靜音" : "靜音"}
            >
                {isMuted ? <MicrophoneSlashIcon /> : <MicrophoneIcon />}
            </button>
            <button
                onClick={toggleCamera}
                className={`p-3 rounded-full transition-colors tooltip ${!isCameraOn ? 'bg-gray-600 hover:bg-gray-500' : 'bg-blue-600 hover:bg-blue-700'}`}
                data-tooltip={!isCameraOn ? "開啟鏡頭" : "關閉鏡頭"}
            >
                {!isCameraOn ? <VideoCameraSlashIcon /> : <VideoCameraIcon />}
            </button>
            <button
                onClick={onLeave}
                className="p-3 bg-red-600 rounded-full hover:bg-red-700 transition-colors tooltip"
                data-tooltip="離開房間"
            >
                <PhoneXMarkIcon />
            </button>
        </div>
    );
};

export default Controls;