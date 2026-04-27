import axios from 'axios';
import { ApiResponse, GroupsData, StudyGroup, Notification } from '@/types';

const api = axios.create({ baseURL: '/api' });

export const groupsApi = {
  getAll: () => api.get<ApiResponse<GroupsData>>('/groups').then((r) => r.data),

  search: (q: string) =>
    api.get<ApiResponse<StudyGroup[]>>(`/groups/search?q=${encodeURIComponent(q)}`).then((r) => r.data),

  create: (body: {
    name: string;
    description: string;
    subject: string;
    maxMembers: number;
    meetLink?: string;
  }) => api.post<ApiResponse<StudyGroup>>('/groups', body).then((r) => r.data),

  join: (id: string) =>
    api.post<ApiResponse<StudyGroup>>(`/groups/${id}/join`).then((r) => r.data),

  leave: (id: string) =>
    api.delete<ApiResponse<void>>(`/groups/${id}`).then((r) => r.data),
};

export const notificationsApi = {
  getAll: () => api.get<ApiResponse<Notification[]>>('/notifications').then((r) => r.data),
  markRead: (id: string) =>
    api.patch<ApiResponse<Notification>>(`/notifications/${id}/read`).then((r) => r.data),
  markAllRead: () =>
    api.patch<ApiResponse<void>>('/notifications/read-all').then((r) => r.data),
};
