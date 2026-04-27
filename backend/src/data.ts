import { v4 as uuidv4 } from 'uuid';
import { StudyGroup, Notification } from './types';

export const groups: StudyGroup[] = [
  {
    id: uuidv4(),
    name: 'Math Warriors',
    description: 'Learn algebra and mathematics together',
    subject: 'Algebra',
    memberCount: 12,
    maxMembers: 50,
    meetLink: 'https://meet.google.com/abc-defg-hij',
    role: 'owner',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: uuidv4(),
    name: 'Code Breakers',
    description: 'Master JavaScript programming with peers',
    subject: 'JavaScript',
    memberCount: 8,
    maxMembers: 30,
    meetLink: 'https://meet.google.com/xyz-uvwx-yza',
    role: 'member',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
];

export const suggestedGroups: StudyGroup[] = [
  {
    id: uuidv4(),
    name: 'React Devs',
    description: 'Build amazing React applications together',
    subject: 'React',
    memberCount: 24,
    maxMembers: 100,
    meetLink: 'https://meet.google.com/react-devs',
    role: null,
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: uuidv4(),
    name: 'Data Science Hub',
    description: 'Explore machine learning and data analysis',
    subject: 'Python',
    memberCount: 45,
    maxMembers: 80,
    meetLink: 'https://meet.google.com/data-sci',
    role: null,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
];

export const notifications: Notification[] = [
  {
    id: uuidv4(),
    message: 'Alice joined Math Warriors',
    type: 'join',
    read: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: uuidv4(),
    message: 'You have been invited to Physics Pro',
    type: 'invite',
    read: false,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: uuidv4(),
    message: 'Code Breakers session starts in 30 minutes',
    type: 'update',
    read: false,
    createdAt: new Date(Date.now() - 10800000).toISOString(),
  },
];
