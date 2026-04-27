'use client';
import { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck, Users, Mail, RefreshCw } from 'lucide-react';
import { Notification } from '@/types';
import { notificationsApi } from '@/lib/api';
import { formatDistanceToNow } from '@/lib/utils';

interface NotificationBellProps {
  notifications: Notification[];
  onUpdate: () => void;
}

const iconMap = {
  join: Users,
  invite: Mail,
  update: RefreshCw,
};

export default function NotificationBell({ notifications, onUpdate }: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAll = async () => {
    await notificationsApi.markAllRead();
    onUpdate();
  };

  const markOne = async (id: string) => {
    await notificationsApi.markRead(id);
    onUpdate();
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-xl transition-colors hover:bg-[var(--surface2)]"
      >
        <Bell size={20} style={{ color: 'var(--text)' }} />
        {unread > 0 && (
          <span
            className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full text-[10px] font-bold text-white"
            style={{ background: 'var(--orange)' }}
          >
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div
          className="absolute right-0 top-12 w-80 rounded-2xl shadow-2xl z-50 overflow-hidden"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ borderBottom: '1px solid var(--border)' }}
          >
            <span className="font-semibold text-sm" style={{ color: 'var(--text)' }}>
              Notifications
            </span>
            {unread > 0 && (
              <button
                onClick={markAll}
                className="flex items-center gap-1 text-xs font-medium hover:opacity-80 transition-opacity"
                style={{ color: 'var(--orange)' }}
              >
                <CheckCheck size={13} />
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="text-center py-8 text-sm" style={{ color: 'var(--muted2)' }}>
                No notifications
              </p>
            ) : (
              notifications.map((n) => {
                const Icon = iconMap[n.type];
                return (
                  <div
                    key={n.id}
                    onClick={() => !n.read && markOne(n.id)}
                    className={`flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-[var(--surface2)] transition-colors ${!n.read ? 'opacity-100' : 'opacity-60'}`}
                  >
                    <div
                      className="mt-0.5 p-1.5 rounded-lg flex-shrink-0"
                      style={{ background: 'var(--orange-dim)' }}
                    >
                      <Icon size={13} style={{ color: 'var(--orange)' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text)' }}>
                        {n.message}
                      </p>
                      <p className="text-[11px] mt-0.5" style={{ color: 'var(--muted2)' }}>
                        {formatDistanceToNow(n.createdAt)}
                      </p>
                    </div>
                    {!n.read && (
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
                        style={{ background: 'var(--orange)' }}
                      />
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
