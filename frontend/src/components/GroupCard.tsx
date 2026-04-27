'use client';
import { useState } from 'react';
import { ExternalLink, Trash2, LogOut, Users, Crown, Shield } from 'lucide-react';
import { StudyGroup } from '@/types';

interface GroupCardProps {
  group: StudyGroup;
  onLeave?: (id: string) => void;
  onJoin?: (id: string) => void;
  loading?: boolean;
}

const subjectColors: Record<string, string> = {
  Algebra: '#f15a22',
  JavaScript: '#f7c948',
  React: '#61dafb',
  Python: '#4ec9b0',
  Physics: '#a78bfa',
  Chemistry: '#f472b6',
  Biology: '#4ade80',
  History: '#fb923c',
};

function ConfirmModal({
  message,
  onConfirm,
  onCancel,
}: {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onCancel}
    >
      <div
        className="modal-content w-full max-w-sm rounded-2xl p-6"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <p
          className="text-sm font-medium mb-6 text-center leading-relaxed"
          style={{ color: 'var(--text)' }}
        >
          {message}
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors"
            style={{
              background: 'var(--surface2)',
              color: 'var(--muted2)',
              border: '1px solid var(--border)',
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'var(--orange)', color: 'white' }}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GroupCard({ group, onLeave, onJoin, loading }: GroupCardProps) {
  const [confirm, setConfirm] = useState<{ message: string; action: () => void } | null>(null);

  // MongoDB returns _id as an object, convert to string
  const groupId = (group as any)._id?.toString() || (group as any).id?.toString() || '';

  const subjectColor = subjectColors[group.subject] || 'var(--orange)';
  const fillPct = (group.memberCount / group.maxMembers) * 100;

  return (
    <div
      className="group-card rounded-2xl p-5 flex flex-col gap-3 fade-in"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--orange-dim)' }}
          >
            <Users size={20} style={{ color: 'var(--orange)' }} />
          </div>
          <div>
            <h3 className="font-semibold text-sm leading-tight" style={{ color: 'var(--text)' }}>
              {group.name}
            </h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted2)' }}>
              {group.memberCount}/{group.maxMembers} members
            </p>
          </div>
        </div>

        {/* Owner — delete button */}
        {group.role === 'owner' && onLeave && (
          <button
            onClick={() =>
              setConfirm({
                message: `Are you sure you want to delete "${group.name}"? This cannot be undone.`,
                action: () => {
                  onLeave(groupId);
                  setConfirm(null);
                },
              })
            }
            disabled={loading}
            className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
            title="Delete group"
          >
            <Trash2 size={14} className="text-red-400" />
          </button>
        )}

        {/* Member — leave button */}
        {group.role === 'member' && onLeave && (
          <button
            onClick={() =>
              setConfirm({
                message: `Are you sure you want to leave "${group.name}"?`,
                action: () => {
                  onLeave(groupId);
                  setConfirm(null);
                },
              })
            }
            disabled={loading}
            className="p-1.5 rounded-lg hover:bg-[var(--surface2)] transition-colors"
            title="Leave group"
            style={{ color: 'var(--muted2)' }}
          >
            <LogOut size={14} />
          </button>
        )}
      </div>

      {/* Description */}
      <p className="text-xs leading-relaxed" style={{ color: 'var(--muted2)' }}>
        {group.description}
      </p>

      {/* Meet link */}
      {group.meetLink && (
        <a
          href={group.meetLink}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-xs font-medium hover:opacity-80 transition-opacity w-fit"
          style={{ color: 'var(--orange)' }}
        >
          <ExternalLink size={12} />
          Join Meet
        </a>
      )}

      {/* Subject tag */}
      <span className="text-xs font-semibold w-fit" style={{ color: subjectColor }}>
        {group.subject}
      </span>

      {/* Progress bar */}
      <div className="w-full h-1 rounded-full" style={{ background: 'var(--surface2)' }}>
        <div
          className="h-1 rounded-full transition-all duration-500"
          style={{ width: `${fillPct}%`, background: 'var(--orange)' }}
        />
      </div>

      {/* Footer buttons */}
      <div className="flex gap-2 mt-1">
        {group.role === 'owner' && (
          <button
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium border transition-colors"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text)',
              background: 'transparent',
            }}
          >
            <Crown size={12} style={{ color: 'var(--orange)' }} />
            Owner
          </button>
        )}

        {group.role === 'member' && (
          <button
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-colors"
            style={{
              background: 'rgba(74, 222, 128, 0.1)',
              color: '#4ade80',
            }}
          >
            <Shield size={12} />
            Member
          </button>
        )}

        {!group.role && onJoin && (
          <button
            onClick={() =>
              setConfirm({
                message: `Join "${group.name}"? You'll become a member of this group.`,
                action: () => {
                  onJoin(groupId);
                  setConfirm(null);
                },
              })
            }
            disabled={loading || group.memberCount >= group.maxMembers}
            className="flex-1 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90 active:scale-95 disabled:opacity-50"
            style={{ background: 'var(--orange)', color: 'white' }}
          >
            {loading ? 'Joining...' : group.memberCount >= group.maxMembers ? 'Full' : 'Join'}
          </button>
        )}

        <button
          className="flex-1 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90 active:scale-95"
          style={{ background: 'var(--orange)', color: 'white' }}
        >
          Connect
        </button>
      </div>

      {confirm && (
        <ConfirmModal
          message={confirm.message}
          onConfirm={confirm.action}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}