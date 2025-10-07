import React, { useEffect, useRef } from 'react';
import { User } from '../types';
import { MicrophoneIcon, MicrophoneSlashIcon, VideoCameraIcon, VideoCameraSlashIcon } from './Icons';
import { useOfficeContext } from '../hooks/useOfficeContext';

interface VideoTileProps {
    user: User;
}

const VideoTile: React.FC<VideoTileProps> = ({ user }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const { currentUser } = useOfficeContext();
    const isCurrentUser = user.id === currentUser.id;

    useEffect(() => {
        if (isCurrentUser && user.isCameraOn && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ video: true, audio: false })
                .then(stream => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                })
                .catch(err => {
                    console.error("Error accessing camera:", err);
                });
            
            return () => {
                if (videoRef.current && videoRef.current.srcObject) {
                    const stream = videoRef.current.srcObject as MediaStream;
                    stream.getTracks().forEach(track => track.stop());
                }
            };
        }
    }, [isCurrentUser, user.isCameraOn]);

    const speakingClasses = user.isSpeaking ? 'ring-4 ring-green-500 ring-offset-2 ring-offset-gray-800' : '';

    return (
        <div className={`relative aspect-video bg-gray-700 rounded-lg overflow-hidden shadow-lg transition-all duration-300 ${speakingClasses}`}>
            {user.isCameraOn ? (
                 <video ref={videoRef} autoPlay muted={isCurrentUser} className="w-full h-full object-cover"></video>
            ) : (
                <div className="w-full h-full flex items-center justify-center">
                    <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full" />
                </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                <span className="font-semibold text-white shadow-black/50 text-shadow">{user.name} {isCurrentUser && "(您)"}</span>
            </div>
            
            <div className="absolute top-2 right-2 flex flex-col gap-2">
                <div className={`p-1.5 rounded-full ${user.isMuted ? 'bg-red-600' : 'bg-green-600/70'}`}>
                    {user.isMuted ? <MicrophoneSlashIcon className="w-4 h-4 text-white" /> : <MicrophoneIcon className="w-4 h-4 text-white" />}
                </div>
                 <div className={`p-1.5 rounded-full ${!user.isCameraOn ? 'bg-gray-600' : 'bg-blue-600/70'}`}>
                    {!user.isCameraOn ? <VideoCameraSlashIcon className="w-4 h-4 text-white" /> : <VideoCameraIcon className="w-4 h-4 text-white" />}
                </div>
            </div>
            {/* Fix: Removed unsupported 'jsx' prop from style tag. This is a Next.js feature and is not supported in this project. */}
            <style>{`
                .text-shadow {
                    text-shadow: 0 1px 3px rgba(0,0,0,0.5);
                }
            `}</style>
        </div>
    );
};

export default VideoTile;