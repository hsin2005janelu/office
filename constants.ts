import { User, Role, Room, PresenceSession, PresenceSummary, Recording } from './types';

export const ROLE_TRANSLATIONS: Record<Role, string> = {
    [Role.Owner]: '擁有者',
    [Role.Admin]: '管理員',
    [Role.Member]: '成員',
    [Role.Guest]: '訪客',
};

export const DUMMY_USERS: User[] = [
    { id: 'u_1', name: 'Alex Chen', email: 'alex@example.com', avatarUrl: 'https://picsum.photos/seed/alex/100/100', role: Role.Owner, isMuted: false, isCameraOn: true, isSpeaking: false },
    { id: 'u_2', name: 'Brenda Li', email: 'brenda@example.com', avatarUrl: 'https://picsum.photos/seed/brenda/100/100', role: Role.Admin, isMuted: true, isCameraOn: false, isSpeaking: false },
    { id: 'u_3', name: 'Charlie Day', email: 'charlie@example.com', avatarUrl: 'https://picsum.photos/seed/charlie/100/100', role: Role.Member, isMuted: false, isCameraOn: true, isSpeaking: false },
    { id: 'u_4', name: 'Diana Prince', email: 'diana@example.com', avatarUrl: 'https://picsum.photos/seed/diana/100/100', role: Role.Member, isMuted: false, isCameraOn: false, isSpeaking: false },
    { id: 'u_5', name: 'Ethan Hunt', email: 'ethan@example.com', avatarUrl: 'https://picsum.photos/seed/ethan/100/100', role: Role.Member, isMuted: true, isCameraOn: true, isSpeaking: false },
    { id: 'u_6', name: 'Fiona Glenanne', email: 'fiona@example.com', avatarUrl: 'https://picsum.photos/seed/fiona/100/100', role: Role.Guest, isMuted: false, isCameraOn: true, isSpeaking: false },
];

export const DEFAULT_ROOMS: Omit<Room, 'occupants' | 'isRecording'>[] = [
    { id: 'r_1', name: '大廳', capacity: 20 },
    { id: 'r_2', name: '專注室', capacity: 4 },
    { id: 'r_3', name: '會議室 A', capacity: 8 },
    { id: 'r_4', name: '會議室 B', capacity: 8 },
];

const now = new Date();
const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

export const MOCK_PRESENCE_SESSIONS: PresenceSession[] = [
  // Alex
  { userId: 'u_1', name: 'Alex Chen', sessionIndex: 1, onlineAt: new Date(yesterday.setHours(9, 10, 22)), offlineAt: new Date(yesterday.setHours(12, 3, 18)), durationSec: 10376, roomsVisited: ['大廳', '專注室'] },
  { userId: 'u_1', name: 'Alex Chen', sessionIndex: 2, onlineAt: new Date(yesterday.setHours(13, 0, 5)), offlineAt: new Date(yesterday.setHours(18, 12, 45)), durationSec: 18760, roomsVisited: ['大廳', '會議室 A'] },
  // Brenda
  { userId: 'u_2', name: 'Brenda Li', sessionIndex: 1, onlineAt: new Date(yesterday.setHours(9, 5, 0)), offlineAt: new Date(yesterday.setHours(17, 30, 0)), durationSec: 29100, roomsVisited: ['大廳', '會議室 A', '會議室 B'] },
  // Charlie
  { userId: 'u_3', name: 'Charlie Day', sessionIndex: 1, onlineAt: new Date(yesterday.setHours(10, 15, 0)), offlineAt: new Date(yesterday.setHours(12, 0, 0)), durationSec: 6300, roomsVisited: ['專注室'] },
  { userId: 'u_3', name: 'Charlie Day', sessionIndex: 2, onlineAt: new Date(yesterday.setHours(13, 30, 0)), offlineAt: new Date(yesterday.setHours(15, 0, 0)), durationSec: 5400, roomsVisited: ['專注室', '大廳'] },
  // Fix: Corrected typo in 'new Date' constructor.
  { userId: 'u_3', name: 'Charlie Day', sessionIndex: 3, onlineAt: new Date(yesterday.setHours(16, 0, 0)), offlineAt: new Date(yesterday.setHours(18, 0, 0)), durationSec: 7200, roomsVisited: ['大廳'] },
];

export const MOCK_PRESENCE_SUMMARY: PresenceSummary[] = MOCK_PRESENCE_SESSIONS.reduce((acc, session) => {
    let summary = acc.find(s => s.userId === session.userId);
    if (summary) {
        summary.firstOnlineAt = new Date(Math.min(summary.firstOnlineAt.getTime(), session.onlineAt.getTime()));
        summary.lastOfflineAt = new Date(Math.max(summary.lastOfflineAt.getTime(), session.offlineAt.getTime()));
        summary.totalOnlineSec += session.durationSec;
        summary.sessionsCount += 1;
    } else {
        acc.push({
            userId: session.userId,
            name: session.name,
            firstOnlineAt: session.onlineAt,
            lastOfflineAt: session.offlineAt,
            totalOnlineSec: session.durationSec,
            sessionsCount: 1
        });
    }
    return acc;
}, [] as PresenceSummary[]);


export const MOCK_RECORDINGS: Recording[] = [
    { id: 'rec_1', roomId: 'r_3', roomName: '會議室 A', startedAt: new Date(yesterday.setHours(14, 0, 0)), endedAt: new Date(yesterday.setHours(14, 45, 10)), durationSec: 2710, url: '#', size: 15200 },
    { id: 'rec_2', roomId: 'r_4', roomName: '會議室 B', startedAt: new Date(yesterday.setHours(10, 30, 0)), endedAt: new Date(yesterday.setHours(11, 0, 5)), durationSec: 1805, url: '#', size: 9800 },
];