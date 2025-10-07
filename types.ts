export enum Role {
    Owner = 'Owner',
    Admin = 'Admin',
    Member = 'Member',
    Guest = 'Guest',
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
    role: Role;
    isMuted: boolean;
    isCameraOn: boolean;
    isSpeaking: boolean;
}

export interface Room {
    id: string;
    name: string;
    capacity: number;
    occupants: User[];
    isRecording: boolean;
    recordingStartedAt?: Date;
}

export enum MessageScope {
    Workspace = 'workspace',
    Room = 'room',
    DM = 'dm',
}

export interface Message {
    id: string;
    scope: MessageScope;
    roomId?: string;
    fromUserId: string;
    toUserId?: string;
    body: string;
    createdAt: Date;
    fromUser?: User; // Denormalized for convenience
}

export interface Recording {
    id: string;
    roomId: string;
    roomName: string;
    startedAt: Date;
    endedAt: Date;
    durationSec: number;
    url: string;
    size: number; // in KB
}

export interface PresenceSession {
    userId: string;
    name: string;
    sessionIndex: number;
    onlineAt: Date;
    offlineAt: Date;
    durationSec: number;
    roomsVisited: string[];
}

export interface PresenceSummary {
    userId: string;
    name: string;
    firstOnlineAt: Date;
    lastOfflineAt: Date;
    totalOnlineSec: number;
    sessionsCount: number;
}
