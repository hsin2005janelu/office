import React from 'react';
import { useOfficeContext } from '../hooks/useOfficeContext';
import VideoTile from './VideoTile';
import { UserGroupIcon } from './Icons';

const VideoGrid: React.FC = () => {
    const { currentRoom } = useOfficeContext();

    if (!currentRoom || currentRoom.occupants.length === 0) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                <UserGroupIcon className="w-16 h-16" />
                <p className="mt-4 text-lg">房間目前無人。</p>
            </div>
        );
    }

    const gridClasses = {
        1: 'grid-cols-1',
        2: 'grid-cols-1 sm:grid-cols-2',
        3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        4: 'grid-cols-2',
        5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        6: 'grid-cols-2 lg:grid-cols-3',
        7: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
        8: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
    };
    
    const numOccupants = currentRoom.occupants.length;
    const gridClass = gridClasses[Math.min(numOccupants, 8) as keyof typeof gridClasses] || 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';

    return (
        <div className={`grid ${gridClass} gap-4`}>
            {currentRoom.occupants.map(user => (
                <VideoTile key={user.id} user={user} />
            ))}
        </div>
    );
};

export default VideoGrid;