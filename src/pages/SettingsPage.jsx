import React, { useState } from 'react';
import { RotateCcw, Save, Settings as SettingsIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ModalDialog from '../components/ModalDialog';

export default function SettingsPage() {
  const { userProfile, setUserProfile, addToast, resetDemoData } = useApp();

  const [name, setName] = useState(userProfile.name);
  const [handle, setHandle] = useState(userProfile.handle);
  const [role, setRole] = useState(userProfile.role);
  const [defaultPlatform, setDefaultPlatform] = useState(userProfile.defaultPlatform);
  const [preferredTone, setPreferredTone] = useState(userProfile.preferredTone);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    const initials = name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');
    setUserProfile((prev) => ({
      ...prev,
      name: name.trim() || prev.name,
      handle: handle.trim() || prev.handle,
      role: role.trim() || prev.role,
      defaultPlatform,
      preferredTone,
      avatarInitials: initials || prev.avatarInitials,
    }));
    addToast('Profile and studio settings saved');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">
          <SettingsIcon className="h-4 w-4 text-[#7657FF]" aria-hidden="true" />
          Settings
        </span>
        <h1 className="mt-1 font-display text-2xl font-bold text-[#F7F5FF] sm:text-3xl">
          Studio Profile & Workspace Defaults
        </h1>
        <p className="mt-1 text-sm text-[#B8A7FF]/80">
          Customize your creator identity and local browser prototype persistence.
        </p>
      </div>

      <form onSubmit={handleSave} className="gradient-border-card space-y-5 rounded-2xl p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="set-name" className="block text-sm font-medium text-[#F7F5FF]">
              Creator Name
            </label>
            <input
              id="set-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>
          <div>
            <label htmlFor="set-handle" className="block text-sm font-medium text-[#F7F5FF]">
              Creator Handle
            </label>
            <input
              id="set-handle"
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="set-role" className="block text-sm font-medium text-[#F7F5FF]">
            Creative Focus / Bio
          </label>
          <input
            id="set-role"
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="set-platform" className="block text-sm font-medium text-[#F7F5FF]">
              Default Platform
            </label>
            <select
              id="set-platform"
              value={defaultPlatform}
              onChange={(e) => setDefaultPlatform(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            >
              <option value="YouTube">YouTube</option>
              <option value="Instagram">Instagram</option>
              <option value="LinkedIn">LinkedIn</option>
            </select>
          </div>
          <div>
            <label htmlFor="set-tone" className="block text-sm font-medium text-[#F7F5FF]">
              Default AI Tone
            </label>
            <input
              id="set-tone"
              type="text"
              value={preferredTone}
              onChange={(e) => setPreferredTone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Save Settings
          </button>
        </div>
      </form>

      {/* LocalStorage Demo Reset */}
      <div className="studio-panel flex flex-col justify-between gap-4 rounded-2xl border-[#FF5C8A]/25 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-base font-bold text-[#F7F5FF]">Reset Prototype Data</h2>
          <p className="mt-1 text-xs text-[#B8A7FF]/80">
            Restore initial mock library items, calendar entries, and Creator Memory characters in localStorage.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#FF5C8A]/45 bg-[#FF5C8A]/12 px-4 py-2 text-xs font-semibold text-[#FF5C8A] hover:bg-[#FF5C8A]/25"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Demo Data
        </button>
      </div>

      <ModalDialog
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Restore Default Demo Data?"
        subtitle="This replaces your locally saved library edits, calendar slots, and custom characters."
        maxWidth="max-w-md"
      >
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            autoFocus
            onClick={() => setConfirmResetOpen(false)}
            className="rounded-xl border border-[#B8A7FF]/25 px-4 py-2 text-sm font-medium text-[#F7F5FF]"
          >
            Keep Current Data
          </button>
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              setConfirmResetOpen(false);
            }}
            className="rounded-xl bg-[#FF5C8A] px-4 py-2 text-sm font-semibold text-white"
          >
            Reset Demo
          </button>
        </div>
      </ModalDialog>
    </div>
  );
}
