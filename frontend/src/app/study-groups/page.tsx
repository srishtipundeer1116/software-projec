'use client';
import { useCallback, useEffect, useState } from 'react';
import { Plus, Search, Loader2, Users } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import GroupCard from '@/components/GroupCard';
import CreateGroupModal from '@/components/CreateGroupModal';
import NotificationBell from '@/components/NotificationBell';
import { groupsApi, notificationsApi } from '@/lib/api';
import { StudyGroup, Notification, GroupsData } from '@/types';
import toast from 'react-hot-toast';

export default function StudyGroupsPage() {
  const [data, setData] = useState<GroupsData>({ myGroups: [], suggestedGroups: [] });
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState<StudyGroup[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const fetchGroups = useCallback(async () => {
    try {
      const res = await groupsApi.getAll();
      if (res.success && res.data) setData(res.data);
    } catch {
      toast.error('Could not load groups — is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await notificationsApi.getAll();
      if (res.success && res.data) setNotifications(res.data);
    } catch {}
  }, []);

  useEffect(() => {
    fetchGroups();
    fetchNotifications();
  }, [fetchGroups, fetchNotifications]);

  // Debounced search
  useEffect(() => {
    if (!search.trim()) { setSearchResults(null); return; }
    const t = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await groupsApi.search(search);
        if (res.success && res.data) setSearchResults(res.data);
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const handleJoin = async (id: string) => {
    setActionId(id);
    try {
      const res = await groupsApi.join(id);
      if (res.success) {
        toast.success(res.message || 'Joined!');
        await fetchGroups();
        setSearchResults(null);
        setSearch('');
      }
    } catch {
      toast.error('Failed to join group');
    } finally {
      setActionId(null);
    }
  };

  const handleLeave = async (id: string) => {
    setActionId(id);
    try {
      const res = await groupsApi.leave(id);
      if (res.success) {
        toast.success(res.message || 'Done');
        await fetchGroups();
      }
    } catch {
      toast.error('Failed');
    } finally {
      setActionId(null);
    }
  };

  const displaySearch = searchResults !== null;

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 max-w-5xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-2xl font-bold" style={{ color: 'var(--text)' }}>
            Study Groups
          </h1>
          <div className="flex items-center gap-3">
            <NotificationBell notifications={notifications} onUpdate={fetchNotifications} />
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-95"
              style={{ background: 'var(--orange)', color: 'white' }}
            >
              <Plus size={16} />
              Create
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl mb-8"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          {searching ? (
            <Loader2 size={16} className="animate-spin flex-shrink-0" style={{ color: 'var(--muted2)' }} />
          ) : (
            <Search size={16} className="flex-shrink-0" style={{ color: 'var(--muted2)' }} />
          )}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search groups by name, subject, or description..."
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: 'var(--text)' }}
          />
          {search && (
            <button
              onClick={() => { setSearch(''); setSearchResults(null); }}
              className="text-xs px-2 py-1 rounded-lg hover:bg-[var(--surface2)] transition-colors"
              style={{ color: 'var(--muted2)' }}
            >
              Clear
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={28} className="animate-spin" style={{ color: 'var(--orange)' }} />
          </div>
        ) : displaySearch ? (
          /* Search results */
          <section>
            <h2 className="text-sm font-semibold mb-4" style={{ color: 'var(--muted2)' }}>
              Search Results ({searchResults!.length})
            </h2>
            {searchResults!.length === 0 ? (
              <EmptyState message="No groups match your search" />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResults!.map((g) => (
                  <GroupCard
                    key={g.id}
                    group={g}
                    onJoin={!g.role ? handleJoin : undefined}
                    onLeave={g.role ? handleLeave : undefined}
                    loading={actionId === g.id}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* My Groups */}
            <section className="mb-10">
              <h2 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>
                My Groups ({data.myGroups.length})
              </h2>
              {data.myGroups.length === 0 ? (
                <EmptyState message="You haven't joined any groups yet" />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.myGroups.map((g) => (
                    <GroupCard
                      key={g.id}
                      group={g}
                      onLeave={handleLeave}
                      loading={actionId === g.id}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Suggested Groups */}
            <section>
              <h2 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>
                Suggested Groups ({data.suggestedGroups.length})
              </h2>
              {data.suggestedGroups.length === 0 ? (
                <EmptyState message="No suggestions right now — check back later!" />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.suggestedGroups.map((g) => (
                    <GroupCard
                      key={g.id}
                      group={g}
                      onJoin={handleJoin}
                      loading={actionId === g.id}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>

      {showCreate && (
        <CreateGroupModal
          onClose={() => setShowCreate(false)}
          onCreated={fetchGroups}
        />
      )}
    </DashboardLayout>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-12 rounded-2xl"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      <Users size={32} className="mb-3 opacity-30" style={{ color: 'var(--muted2)' }} />
      <p className="text-sm" style={{ color: 'var(--muted2)' }}>{message}</p>
    </div>
  );
}
