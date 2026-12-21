import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { ThemeId } from '../types/print';
import {
  DAY_META_BY_KEY,
  MAX_DAY_TASKS,
  MAX_ROOM_TASKS,
  PRESET_LIST,
  THEME_OPTIONS,
  getOrderedDayKeys,
  type CheckboxStyle,
  type CleaningCalendarFormState,
  type DayKey,
  type LayoutMode,
  type PresetId,
  type WeekStart,
} from '../data/cleaningPresets';

type DayTabKey = DayKey | 'focus';

export interface CleaningControlsProps {
  formState: CleaningCalendarFormState;
  onUpdateField: <K extends keyof CleaningCalendarFormState>(
    field: K,
    value: CleaningCalendarFormState[K]
  ) => void;
  onApplyPreset: (presetId: PresetId) => void;
  onReset: () => void;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export function CleaningControls({
  formState,
  onUpdateField,
  onApplyPreset,
  onReset,
}: CleaningControlsProps) {
  const [selectedDayTab, setSelectedDayTab] = useState<DayTabKey>('mon');
  const [selectedRoomIdx, setSelectedRoomIdx] = useState<number>(0);

  const {
    title,
    subtitle,
    themeId,
    layoutMode,
    weekStart,
    checkboxStyle,
    showDateLine,
    showHabits,
    showNotes,
    activePreset,
    days,
    weeklyFocus,
    rooms,
    dailyHabits,
    notesText,
  } = formState;

  const orderedDayKeys = getOrderedDayKeys(weekStart);
  const safeRoomIdx = Math.min(selectedRoomIdx, Math.max(0, rooms.length - 1));
  const activeRoom = rooms[safeRoomIdx];

  // Day / Weekly Focus mutators
  const updateDayZone = (dayKey: DayKey, zone: string) => {
    onUpdateField('days', {
      ...days,
      [dayKey]: { ...days[dayKey], zone: zone.slice(0, 28) },
    });
  };

  const updateDayTask = (dayKey: DayKey, taskIdx: number, value: string) => {
    const nextTasks = [...days[dayKey].tasks];
    nextTasks[taskIdx] = value.slice(0, 46);
    onUpdateField('days', {
      ...days,
      [dayKey]: { ...days[dayKey], tasks: nextTasks },
    });
  };

  const addDayTask = (dayKey: DayKey) => {
    if (days[dayKey].tasks.length >= MAX_DAY_TASKS) {
      return;
    }
    onUpdateField('days', {
      ...days,
      [dayKey]: { ...days[dayKey], tasks: [...days[dayKey].tasks, ''] },
    });
  };

  const removeDayTask = (dayKey: DayKey, taskIdx: number) => {
    if (days[dayKey].tasks.length <= 1) {
      updateDayTask(dayKey, 0, '');
      return;
    }
    const nextTasks = days[dayKey].tasks.filter((_, idx) => idx !== taskIdx);
    onUpdateField('days', {
      ...days,
      [dayKey]: { ...days[dayKey], tasks: nextTasks },
    });
  };

  const clearActiveDay = () => {
    if (selectedDayTab === 'focus') {
      onUpdateField('weeklyFocus', {
        ...weeklyFocus,
        tasks: weeklyFocus.tasks.map(() => ''),
      });
      return;
    }
    onUpdateField('days', {
      ...days,
      [selectedDayTab]: {
        zone: '',
        tasks: days[selectedDayTab].tasks.map(() => ''),
      },
    });
  };

  const updateFocusTitle = (nextTitle: string) => {
    onUpdateField('weeklyFocus', {
      ...weeklyFocus,
      title: nextTitle.slice(0, 28),
    });
  };

  const updateFocusTask = (taskIdx: number, value: string) => {
    const nextTasks = [...weeklyFocus.tasks];
    nextTasks[taskIdx] = value.slice(0, 46);
    onUpdateField('weeklyFocus', {
      ...weeklyFocus,
      tasks: nextTasks,
    });
  };

  const addFocusTask = () => {
    if (weeklyFocus.tasks.length >= MAX_DAY_TASKS) {
      return;
    }
    onUpdateField('weeklyFocus', {
      ...weeklyFocus,
      tasks: [...weeklyFocus.tasks, ''],
    });
  };

  const removeFocusTask = (taskIdx: number) => {
    if (weeklyFocus.tasks.length <= 1) {
      updateFocusTask(0, '');
      return;
    }
    onUpdateField('weeklyFocus', {
      ...weeklyFocus,
      tasks: weeklyFocus.tasks.filter((_, idx) => idx !== taskIdx),
    });
  };

  // Room matrix mutators
  const updateRoomName = (roomIdx: number, name: string) => {
    const nextRooms = rooms.map((room, idx) =>
      idx === roomIdx ? { ...room, name: name.slice(0, 24) } : room
    );
    onUpdateField('rooms', nextRooms);
  };

  const updateRoomTask = (roomIdx: number, taskIdx: number, value: string) => {
    const nextRooms = rooms.map((room, idx) => {
      if (idx !== roomIdx) return room;
      const nextTasks = [...room.tasks];
      nextTasks[taskIdx] = value.slice(0, 46);
      return { ...room, tasks: nextTasks };
    });
    onUpdateField('rooms', nextRooms);
  };

  const addRoomTask = (roomIdx: number) => {
    const target = rooms[roomIdx];
    if (!target || target.tasks.length >= MAX_ROOM_TASKS) {
      return;
    }
    const nextRooms = rooms.map((room, idx) =>
      idx === roomIdx ? { ...room, tasks: [...room.tasks, ''] } : room
    );
    onUpdateField('rooms', nextRooms);
  };

  const removeRoomTask = (roomIdx: number, taskIdx: number) => {
    const target = rooms[roomIdx];
    if (!target) return;
    if (target.tasks.length <= 1) {
      updateRoomTask(roomIdx, 0, '');
      return;
    }
    const nextRooms = rooms.map((room, idx) =>
      idx === roomIdx
        ? { ...room, tasks: room.tasks.filter((_, i) => i !== taskIdx) }
        : room
    );
    onUpdateField('rooms', nextRooms);
  };

  const clearActiveRoom = () => {
    const nextRooms = rooms.map((room, idx) =>
      idx === safeRoomIdx ? { ...room, tasks: room.tasks.map(() => '') } : room
    );
    onUpdateField('rooms', nextRooms);
  };

  const updateHabit = (habitIdx: number, value: string) => {
    const nextHabits = [...dailyHabits];
    nextHabits[habitIdx] = value.slice(0, 34);
    onUpdateField('dailyHabits', nextHabits);
  };

  const activeDayTasks =
    selectedDayTab === 'focus' ? weeklyFocus.tasks : days[selectedDayTab].tasks;

  return (
    <>
      {/* 1. Sheet Header & Setup */}
      <section aria-labelledby="section-setup" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-setup" className="text-xs font-semibold text-slate-900">
            1. Sheet Header &amp; Setup
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Sheet Title */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-title" className="text-xs font-medium text-slate-700">
              Sheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/60
            </span>
          </div>
          <input
            id="sheet-title"
            type="text"
            value={title}
            maxLength={60}
            onChange={(e) => onUpdateField('title', e.target.value)}
            placeholder="Weekly Cleaning Calendar"
            className={INPUT_CLASS}
          />
        </div>

        {/* Subtitle */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-subtitle" className="text-xs font-medium text-slate-700">
              Subtitle / Household
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {subtitle.length}/80
            </span>
          </div>
          <input
            id="sheet-subtitle"
            type="text"
            value={subtitle}
            maxLength={80}
            onChange={(e) => onUpdateField('subtitle', e.target.value)}
            placeholder="Our Home Reset Routine"
            className={INPUT_CLASS}
          />
        </div>

        {/* Starter Presets */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Starter Preset</span>
            <span className="text-[11px] text-slate-400">One-click fill</span>
          </div>
          <div
            role="group"
            aria-label="Starter cleaning presets"
            className="grid grid-cols-2 gap-2"
          >
            {PRESET_LIST.map((preset) => {
              const isSelected = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onApplyPreset(preset.id)}
                  className={`px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className="block text-xs font-semibold leading-tight">
                    {preset.label}
                  </span>
                  <span
                    className={`block text-[11px] leading-tight mt-0.5 truncate ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {preset.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Layout Style */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">Layout Style</span>
          <div
            role="group"
            aria-label="Calendar layout style"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { id: 'daily-cards', label: '7-Day Cards' },
                { id: 'room-matrix', label: 'Room Matrix' },
              ] as Array<{ id: LayoutMode; label: string }>
            ).map((opt) => {
              const active = layoutMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdateField('layoutMode', opt.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Week Start + Checkbox Style */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-slate-700">Week Starts</span>
            <div
              role="group"
              aria-label="Week start day"
              className="grid grid-cols-2 gap-0.5 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
            >
              {(
                [
                  { id: 'monday', label: 'Mon' },
                  { id: 'sunday', label: 'Sun' },
                ] as Array<{ id: WeekStart; label: string }>
              ).map((opt) => {
                const active = weekStart === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onUpdateField('weekStart', opt.id)}
                    className={`min-h-[30px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      active
                        ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-slate-700">Checkboxes</span>
            <div
              role="group"
              aria-label="Checkbox style"
              className="grid grid-cols-2 gap-0.5 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
            >
              {(
                [
                  { id: 'square', label: 'Square' },
                  { id: 'circle', label: 'Circle' },
                ] as Array<{ id: CheckboxStyle; label: string }>
              ).map((opt) => {
                const active = checkboxStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onUpdateField('checkboxStyle', opt.id)}
                    className={`min-h-[30px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      active
                        ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Optional Modules Checkboxes */}
        <div className="space-y-1.5 pt-0.5">
          <span className="block text-xs font-medium text-slate-700">
            Optional Sheet Sections
          </span>
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
            <label className="flex items-center justify-between gap-3 text-xs text-slate-700 cursor-pointer select-none">
              <span className="font-medium text-slate-800">Daily Habits Tracker</span>
              <input
                type="checkbox"
                checked={showHabits}
                onChange={(e) => onUpdateField('showHabits', e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between gap-3 text-xs text-slate-700 cursor-pointer select-none">
              <span className="font-medium text-slate-800">Notes &amp; Supplies Box</span>
              <input
                type="checkbox"
                checked={showNotes}
                onChange={(e) => onUpdateField('showNotes', e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between gap-3 text-xs text-slate-700 cursor-pointer select-none">
              <span className="font-medium text-slate-800">Header &ldquo;Week of&rdquo; Line</span>
              <input
                type="checkbox"
                checked={showDateLine}
                onChange={(e) => onUpdateField('showDateLine', e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
              />
            </label>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Schedule Content */}
      <section aria-labelledby="section-schedule" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-schedule" className="text-xs font-semibold text-slate-900">
            {layoutMode === 'daily-cards'
              ? '2. Daily Zone Schedule'
              : '2. Room Matrix Tasks'}
          </h2>
          <button
            type="button"
            onClick={layoutMode === 'daily-cards' ? clearActiveDay : clearActiveRoom}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Clear lines
          </button>
        </div>

        {layoutMode === 'daily-cards' ? (
          <>
            {/* 8-slot selector: 7 Days + Focus */}
            <div
              role="tablist"
              aria-label="Select day to edit"
              className="grid grid-cols-4 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
            >
              {[
                ...orderedDayKeys.map((key) => ({
                  id: key as DayTabKey,
                  label: DAY_META_BY_KEY[key].shortLabel,
                })),
                { id: 'focus' as DayTabKey, label: 'Focus' },
              ].map((tab) => {
                const isSelected = selectedDayTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDayTab(tab.id)}
                    className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Day / Focus Zone Label */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="active-day-zone" className="text-xs font-medium text-slate-700">
                  {selectedDayTab === 'focus'
                    ? 'Card Title'
                    : `${DAY_META_BY_KEY[selectedDayTab].fullLabel} Focus Zone`}
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {(selectedDayTab === 'focus'
                    ? weeklyFocus.title
                    : days[selectedDayTab].zone
                  ).length}
                  /28
                </span>
              </div>
              <input
                id="active-day-zone"
                type="text"
                maxLength={28}
                value={
                  selectedDayTab === 'focus'
                    ? weeklyFocus.title
                    : days[selectedDayTab].zone
                }
                onChange={(e) =>
                  selectedDayTab === 'focus'
                    ? updateFocusTitle(e.target.value)
                    : updateDayZone(selectedDayTab, e.target.value)
                }
                placeholder={
                  selectedDayTab === 'focus' ? 'Weekly Focus' : 'e.g. Kitchen & Pantry'
                }
                className={INPUT_CLASS}
              />
            </div>

            {/* Active Day Tasks */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Tasks ({activeDayTasks.length}/{MAX_DAY_TASKS})
                </span>
                {activeDayTasks.length < MAX_DAY_TASKS ? (
                  <button
                    type="button"
                    onClick={() =>
                      selectedDayTab === 'focus'
                        ? addFocusTask()
                        : addDayTask(selectedDayTab)
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1.5 py-0.5"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add task</span>
                  </button>
                ) : null}
              </div>

              <div className="space-y-2">
                {activeDayTasks.map((task, taskIdx) => (
                  <div key={`${selectedDayTab}-task-${taskIdx}`} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      maxLength={46}
                      aria-label={`Task ${taskIdx + 1}`}
                      value={task}
                      onChange={(e) =>
                        selectedDayTab === 'focus'
                          ? updateFocusTask(taskIdx, e.target.value)
                          : updateDayTask(selectedDayTab, taskIdx, e.target.value)
                      }
                      placeholder="Leave blank for write-in line"
                      className={INPUT_CLASS}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        selectedDayTab === 'focus'
                          ? removeFocusTask(taskIdx)
                          : removeDayTask(selectedDayTab, taskIdx)
                      }
                      aria-label={`Remove task ${taskIdx + 1}`}
                      className="min-w-[36px] min-h-[36px] rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Room Matrix Selector Tabs */}
            <div
              role="tablist"
              aria-label="Select room zone to edit"
              className="grid grid-cols-2 sm:grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
            >
              {rooms.map((room, idx) => {
                const isSelected = safeRoomIdx === idx;
                return (
                  <button
                    key={`room-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedRoomIdx(idx)}
                    className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {room.name.trim() || `Zone ${idx + 1}`}
                  </button>
                );
              })}
            </div>

            {activeRoom ? (
              <>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="active-room-name" className="text-xs font-medium text-slate-700">
                      Room / Zone Name
                    </label>
                    <span className="text-[11px] text-slate-400 font-mono font-tabular">
                      {activeRoom.name.length}/24
                    </span>
                  </div>
                  <input
                    id="active-room-name"
                    type="text"
                    maxLength={24}
                    value={activeRoom.name}
                    onChange={(e) => updateRoomName(safeRoomIdx, e.target.value)}
                    placeholder={`Zone ${safeRoomIdx + 1}`}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-700">
                      Room Tasks ({activeRoom.tasks.length}/{MAX_ROOM_TASKS})
                    </span>
                    {activeRoom.tasks.length < MAX_ROOM_TASKS ? (
                      <button
                        type="button"
                        onClick={() => addRoomTask(safeRoomIdx)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1.5 py-0.5"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add task</span>
                      </button>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    {activeRoom.tasks.map((task, taskIdx) => (
                      <div key={`room-${safeRoomIdx}-task-${taskIdx}`} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          maxLength={46}
                          aria-label={`${activeRoom.name || 'Zone'} task ${taskIdx + 1}`}
                          value={task}
                          onChange={(e) =>
                            updateRoomTask(safeRoomIdx, taskIdx, e.target.value)
                          }
                          placeholder="Leave blank for write-in line"
                          className={INPUT_CLASS}
                        />
                        <button
                          type="button"
                          onClick={() => removeRoomTask(safeRoomIdx, taskIdx)}
                          aria-label={`Remove room task ${taskIdx + 1}`}
                          className="min-w-[36px] min-h-[36px] rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
          </>
        )}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Daily Habits & Notes */}
      <section aria-labelledby="section-extras" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-extras" className="text-xs font-semibold text-slate-900">
            3. Daily Habits &amp; Notes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Optional modules
          </span>
        </div>

        {!showHabits && !showNotes ? (
          <p className="text-xs text-slate-500 leading-relaxed">
            Both Daily Habits and Notes are currently hidden on the sheet. Enable either option
            under Section 1 to customize them here.
          </p>
        ) : (
          <>
            {showHabits ? (
              <div className="space-y-2">
                <span className="block text-xs font-medium text-slate-700">
                  Daily Quick Habits (Mon–Sun checkboxes)
                </span>
                <div className="space-y-2">
                  {dailyHabits.map((habit, idx) => (
                    <input
                      key={`habit-input-${idx}`}
                      type="text"
                      maxLength={34}
                      aria-label={`Daily habit ${idx + 1}`}
                      value={habit}
                      onChange={(e) => updateHabit(idx, e.target.value)}
                      placeholder={`Habit ${idx + 1} (blank = write-in line)`}
                      className={INPUT_CLASS}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {showNotes ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="sheet-notes" className="text-xs font-medium text-slate-700">
                    Notes &amp; Cleaning Supplies
                  </label>
                  <span className="text-[11px] text-slate-400 font-mono font-tabular">
                    {notesText.length}/180
                  </span>
                </div>
                <textarea
                  id="sheet-notes"
                  rows={3}
                  maxLength={180}
                  value={notesText}
                  onChange={(e) => onUpdateField('notesText', e.target.value)}
                  placeholder="Leave blank for 3 handwritten supply & reminder lines..."
                  className={`${INPUT_CLASS} resize-none leading-relaxed`}
                />
              </div>
            ) : null}
          </>
        )}
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onUpdateField('themeId', option.id as ThemeId)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
