import React, { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, Edit3, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ModalDialog from '../components/ModalDialog';

const PLATFORMS = ['YouTube', 'Instagram', 'LinkedIn'];
const STATUSES = ['Draft', 'Scheduled', 'Published'];

const STATUS_BADGE = {
  Draft: 'bg-[#FF8A5B]/20 text-[#FF8A5B] border-[#FF8A5B]/35',
  Scheduled: 'bg-[#7657FF]/25 text-[#B8A7FF] border-[#7657FF]/45',
  Published: 'bg-[#54D6FF]/20 text-[#54D6FF] border-[#54D6FF]/40',
};

const PLATFORM_BADGE = {
  YouTube: 'bg-[#FF5C8A]/20 text-[#FF5C8A]',
  Instagram: 'bg-[#FF8A5B]/20 text-[#FF8A5B]',
  LinkedIn: 'bg-[#54D6FF]/20 text-[#54D6FF]',
};

const DAYS_IN_DEC_2026 = Array.from({ length: 31 }, (_, idx) => {
  const day = idx + 1;
  const iso = `2026-12-${String(day).padStart(2, '0')}`;
  return { day, iso };
});

const WEEK_WINDOW = [
  { label: 'Sun', date: '2026-12-06' },
  { label: 'Mon', date: '2026-12-07' },
  { label: 'Tue', date: '2026-12-08' },
  { label: 'Wed', date: '2026-12-09' },
  { label: 'Thu', date: '2026-12-10' },
  { label: 'Fri', date: '2026-12-11' },
  { label: 'Sat', date: '2026-12-12' },
];

export default function CalendarPage() {
  const { calendarItems, addCalendarItem, updateCalendarItem, deleteCalendarItem } = useApp();

  const [viewMode, setViewMode] = useState('monthly');
  const [platformFilter, setPlatformFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState({
    title: '',
    date: '2026-12-07',
    time: '18:00',
    platform: 'YouTube',
    status: 'Draft',
    notes: '',
  });

  const filteredItems = useMemo(() => {
    return calendarItems.filter((item) => platformFilter === 'All' || item.platform === platformFilter);
  }, [calendarItems, platformFilter]);

  const openCreateModal = (defaultDate = '2026-12-07') => {
    setEditingId(null);
    setFormState({
      title: '',
      date: defaultDate,
      time: '18:00',
      platform: 'YouTube',
      status: 'Draft',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (entry) => {
    setEditingId(entry.id);
    setFormState({
      title: entry.title,
      date: entry.date,
      time: entry.time || '18:00',
      platform: entry.platform,
      status: entry.status,
      notes: entry.notes || '',
    });
    setModalOpen(true);
  };

  const handleSaveEntry = (e) => {
    e.preventDefault();
    if (!formState.title.trim()) return;
    if (editingId) {
      updateCalendarItem(editingId, formState);
    } else {
      addCalendarItem(formState);
    }
    setModalOpen(false);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#FF8A5B] uppercase">
            <CalendarIcon className="h-4 w-4" aria-hidden="true" />
            Content Calendar — December 2026
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#F7F5FF] sm:text-3xl">
            Publishing Schedule & Pipeline
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-[#B8A7FF]/20 bg-[#18153D] p-1" role="group" aria-label="Calendar view mode">
            <button
              type="button"
              onClick={() => setViewMode('monthly')}
              aria-pressed={viewMode === 'monthly'}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'monthly' ? 'bg-[#7657FF] text-white' : 'text-[#B8A7FF] hover:text-[#F7F5FF]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setViewMode('weekly')}
              aria-pressed={viewMode === 'weekly'}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'weekly' ? 'bg-[#7657FF] text-white' : 'text-[#B8A7FF] hover:text-[#F7F5FF]'
              }`}
            >
              Weekly
            </button>
          </div>

          <button
            type="button"
            onClick={() => openCreateModal()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Content
          </button>
        </div>
      </div>

      {/* Platform Filter Pills */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by platform">
        {['All', ...PLATFORMS].map((plat) => (
          <button
            key={plat}
            type="button"
            onClick={() => setPlatformFilter(plat)}
            aria-pressed={platformFilter === plat}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              platformFilter === plat
                ? 'border border-[#54D6FF]/50 bg-[#54D6FF]/15 text-[#54D6FF]'
                : 'border border-[#B8A7FF]/20 bg-[#18153D] text-[#B8A7FF] hover:text-[#F7F5FF]'
            }`}
          >
            {plat}
          </button>
        ))}
      </div>

      {/* MONTHLY VIEW */}
      {viewMode === 'monthly' ? (
        <div className="studio-panel rounded-2xl p-4 sm:p-5">
          <div className="mb-3 hidden grid-cols-7 gap-2 text-center font-mono text-xs font-semibold text-[#B8A7FF]/75 md:grid">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-7">
            <div className="hidden rounded-xl border border-[#B8A7FF]/10 bg-[#11102B]/40 md:block" />
            <div className="hidden rounded-xl border border-[#B8A7FF]/10 bg-[#11102B]/40 md:block" />

            {DAYS_IN_DEC_2026.map(({ day, iso }) => {
              const dayItems = filteredItems.filter((item) => item.date === iso);
              const isToday = iso === '2026-12-06';
              return (
                <div
                  key={iso}
                  className={`flex min-h-[115px] flex-col rounded-xl border p-2.5 ${
                    isToday ? 'border-[#54D6FF]/60 bg-[#201A52]' : 'border-[#B8A7FF]/14 bg-[#11102B]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold ${isToday ? 'text-[#54D6FF]' : 'text-[#B8A7FF]/80'}`}>
                      Dec {day}
                    </span>
                    <button
                      type="button"
                      onClick={() => openCreateModal(iso)}
                      aria-label={`Add content on December ${day}`}
                      className="rounded-md p-1 text-[#B8A7FF]/60 hover:bg-[#18153D] hover:text-[#F7F5FF]"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-2 space-y-1.5">
                    {dayItems.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => openEditModal(entry)}
                        className="w-full rounded-lg border border-[#B8A7FF]/20 bg-[#1A1642] p-2 text-left transition-colors hover:border-[#7657FF]"
                      >
                        <div className="flex items-center justify-between gap-1 text-[0.62rem]">
                          <span className={`rounded px-1.5 py-0.5 font-semibold ${PLATFORM_BADGE[entry.platform] || 'bg-[#11102B]'}`}>
                            {entry.platform}
                          </span>
                          <span className="text-[#B8A7FF]/75">{entry.status}</span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[0.72rem] font-semibold text-[#F7F5FF]">{entry.title}</p>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* WEEKLY VIEW */
        <div className="grid gap-4 md:grid-cols-7">
          {WEEK_WINDOW.map((dayObj) => {
            const dayItems = filteredItems.filter((item) => item.date === dayObj.date);
            const isToday = dayObj.date === '2026-12-06';
            return (
              <div
                key={dayObj.date}
                className={`flex flex-col rounded-xl border p-3.5 ${
                  isToday ? 'border-[#54D6FF]/60 bg-[#201A52]' : 'border-[#B8A7FF]/18 bg-[#18153D]'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#B8A7FF]/15 pb-2">
                  <div>
                    <p className="text-xs font-bold text-[#F7F5FF]">{dayObj.label}</p>
                    <p className="font-mono text-[0.68rem] text-[#B8A7FF]/75">{dayObj.date}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openCreateModal(dayObj.date)}
                    aria-label={`Add content on ${dayObj.date}`}
                    className="rounded-lg bg-[#11102B] p-1.5 text-[#B8A7FF] hover:text-[#F7F5FF]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 flex-1 space-y-2.5">
                  {dayItems.length === 0 ? (
                    <p className="py-6 text-center text-xs text-[#B8A7FF]/45">Open slot</p>
                  ) : (
                    dayItems.map((entry) => (
                      <div key={entry.id} className="rounded-xl border border-[#B8A7FF]/20 bg-[#11102B] p-3">
                        <div className="flex items-center justify-between gap-1 text-[0.65rem]">
                          <span className={`rounded px-1.5 py-0.5 font-semibold ${PLATFORM_BADGE[entry.platform]}`}>
                            {entry.platform}
                          </span>
                          <span className={`rounded border px-1.5 py-0.5 font-semibold ${STATUS_BADGE[entry.status]}`}>
                            {entry.status}
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-bold text-[#F7F5FF]">{entry.title}</p>
                        <p className="mt-1 font-mono text-[0.68rem] text-[#B8A7FF]/70">{entry.time}</p>
                        <button
                          type="button"
                          onClick={() => openEditModal(entry)}
                          className="mt-2 inline-flex items-center gap-1 text-[0.7rem] font-semibold text-[#54D6FF] hover:underline"
                        >
                          <Edit3 className="h-3 w-3" aria-hidden="true" />
                          Edit details
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Calendar Entry Dialog */}
      <ModalDialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Scheduled Content' : 'Schedule New Content'}
        subtitle="Manage platform tags, publish status, and production notes."
      >
        <form onSubmit={handleSaveEntry} className="space-y-4">
          <div>
            <label htmlFor="cal-title" className="block text-sm font-medium text-[#F7F5FF]">
              Content Title
            </label>
            <input
              id="cal-title"
              type="text"
              required
              autoFocus
              value={formState.title}
              onChange={(e) => setFormState((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g. Campus Chaos Ep 14: Lab Partner Mystery"
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cal-date" className="block text-sm font-medium text-[#F7F5FF]">
                Date
              </label>
              <input
                id="cal-date"
                type="date"
                required
                value={formState.date}
                onChange={(e) => setFormState((prev) => ({ ...prev, date: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
              />
            </div>
            <div>
              <label htmlFor="cal-time" className="block text-sm font-medium text-[#F7F5FF]">
                Time
              </label>
              <input
                id="cal-time"
                type="time"
                value={formState.time}
                onChange={(e) => setFormState((prev) => ({ ...prev, time: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cal-platform" className="block text-sm font-medium text-[#F7F5FF]">
                Platform
              </label>
              <select
                id="cal-platform"
                value={formState.platform}
                onChange={(e) => setFormState((prev) => ({ ...prev, platform: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
              >
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cal-status" className="block text-sm font-medium text-[#F7F5FF]">
                Status
              </label>
              <select
                id="cal-status"
                value={formState.status}
                onChange={(e) => setFormState((prev) => ({ ...prev, status: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cal-notes" className="block text-sm font-medium text-[#F7F5FF]">
              Production Notes
            </label>
            <textarea
              id="cal-notes"
              rows={3}
              value={formState.notes}
              onChange={(e) => setFormState((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Thumbnail cues, hooks, or collaborator notes..."
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] p-3 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {editingId ? (
              <button
                type="button"
                onClick={() => {
                  deleteCalendarItem(editingId);
                  setModalOpen(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF5C8A]/40 bg-[#FF5C8A]/10 px-3.5 py-2 text-xs font-semibold text-[#FF5C8A] hover:bg-[#FF5C8A]/20"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
            ) : (
              <span />
            )}
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-[#B8A7FF]/20 px-4 py-2 text-sm font-medium text-[#B8A7FF] hover:text-[#F7F5FF]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-5 py-2 text-sm font-semibold text-white"
              >
                {editingId ? 'Save Changes' : 'Schedule Content'}
              </button>
            </div>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
