export type GroupRole = 'owner' | 'member' | null;

export interface StudyGroup {
  id: string;
  name: string;
  description: string;
  subject: string;
  memberCount: number;
  maxMembers: number;
  meetLink?: string;
  role: GroupRole;
  createdAt: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'join' | 'invite' | 'update';
  read: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface GroupsData {
  myGroups: StudyGroup[];
  suggestedGroups: StudyGroup[];
}
