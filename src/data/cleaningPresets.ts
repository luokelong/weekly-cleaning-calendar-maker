import type { PaperSize, ThemeId, ThemeOption } from '../types/print';

export type LayoutMode = 'daily-cards' | 'room-matrix';
export type WeekStart = 'monday' | 'sunday';
export type CheckboxStyle = 'square' | 'circle';
export type PresetId = 'balanced' | 'minimalist' | 'deep-clean' | 'blank';
export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface DayMeta {
  key: DayKey;
  shortLabel: string;
  fullLabel: string;
  initial: string;
}

export const DAY_META_BY_KEY: Record<DayKey, DayMeta> = {
  mon: { key: 'mon', shortLabel: 'Mon', fullLabel: 'Monday', initial: 'M' },
  tue: { key: 'tue', shortLabel: 'Tue', fullLabel: 'Tuesday', initial: 'T' },
  wed: { key: 'wed', shortLabel: 'Wed', fullLabel: 'Wednesday', initial: 'W' },
  thu: { key: 'thu', shortLabel: 'Thu', fullLabel: 'Thursday', initial: 'T' },
  fri: { key: 'fri', shortLabel: 'Fri', fullLabel: 'Friday', initial: 'F' },
  sat: { key: 'sat', shortLabel: 'Sat', fullLabel: 'Saturday', initial: 'S' },
  sun: { key: 'sun', shortLabel: 'Sun', fullLabel: 'Sunday', initial: 'S' },
};

export const MONDAY_FIRST_KEYS: DayKey[] = [
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',
  'sun',
];

export const SUNDAY_FIRST_KEYS: DayKey[] = [
  'sun',
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',
];

export function getOrderedDayKeys(weekStart: WeekStart): DayKey[] {
  return weekStart === 'sunday' ? SUNDAY_FIRST_KEYS : MONDAY_FIRST_KEYS;
}

export interface DayScheduleItem {
  zone: string;
  tasks: string[];
}

export interface WeeklyFocusItem {
  title: string;
  tasks: string[];
}

export interface RoomMatrixItem {
  name: string;
  tasks: string[];
}

export interface CleaningPresetContent {
  id: PresetId;
  label: string;
  description: string;
  days: Record<DayKey, DayScheduleItem>;
  weeklyFocus: WeeklyFocusItem;
  rooms: RoomMatrixItem[];
  dailyHabits: string[];
  notesText: string;
}

export interface CleaningCalendarFormState extends Record<string, unknown> {
  title: string;
  subtitle: string;
  paperSize: PaperSize;
  themeId: ThemeId;
  layoutMode: LayoutMode;
  weekStart: WeekStart;
  checkboxStyle: CheckboxStyle;
  showDateLine: boolean;
  showHabits: boolean;
  showNotes: boolean;
  activePreset: PresetId;
  days: Record<DayKey, DayScheduleItem>;
  weeklyFocus: WeeklyFocusItem;
  rooms: RoomMatrixItem[];
  dailyHabits: string[];
  notesText: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white minimalist schedule',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#666666]'],
  },
  {
    id: 'botanical-sage',
    name: 'Botanical Sage',
    description: 'Calm sage green headers & soft alabaster tint',
    isPro: true,
    swatchClasses: ['bg-[#F7F9F6]', 'bg-[#5B7A63]', 'bg-[#1F3326]'],
  },
  {
    id: 'modern-boho',
    name: 'Modern Boho',
    description: 'Warm sand paper & terracotta flat accents',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#C66B4E]', 'bg-[#3A2B24]'],
  },
  {
    id: 'classic-serif',
    name: 'Classic Serif',
    description: 'Editorial navy double frame with classic serif type',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#A6864B]'],
  },
];

export const CLEANING_PRESETS: Record<PresetId, CleaningPresetContent> = {
  balanced: {
    id: 'balanced',
    label: 'Balanced',
    description: 'Steady 30-minute daily zone routine',
    days: {
      mon: {
        zone: 'Kitchen & Pantry',
        tasks: [
          'Wipe counters & backsplash',
          'Scrub stovetop & microwave',
          'Clean sink & polish faucet',
          'Clear expired fridge items',
        ],
      },
      tue: {
        zone: 'Bathrooms',
        tasks: [
          'Disinfect toilets & sinks',
          'Wipe mirrors & chrome fixtures',
          'Scrub shower & tub walls',
          'Swap hand towels & restock',
        ],
      },
      wed: {
        zone: 'Living Areas',
        tasks: [
          'Dust shelves, frames & TV',
          'Fluff pillows & fold throws',
          'Wipe coffee & side tables',
          'Tidy entryway & shoe rack',
        ],
      },
      thu: {
        zone: 'Bedrooms',
        tasks: [
          'Change & wash bed linens',
          'Dust nightstands & lamps',
          'Put away clothes & clutter',
          'Empty bedroom wastebaskets',
        ],
      },
      fri: {
        zone: 'Floors & Trash',
        tasks: [
          'Vacuum rugs & carpeted areas',
          'Sweep & mop hard floors',
          'Empty all household bins',
          'Spot-wipe high-traffic baseboards',
        ],
      },
      sat: {
        zone: 'Laundry & Reset',
        tasks: [
          'Wash, dry & fold weekly loads',
          'Wipe light switches & handles',
          'Water indoor houseplants',
          'Restock cleaning supplies',
        ],
      },
      sun: {
        zone: 'Rest & Prep',
        tasks: [
          '15-min whole-home reset',
          'Prep bags & weekly essentials',
          'Run dishwasher before bed',
          'Review next week priorities',
        ],
      },
    },
    weeklyFocus: {
      title: 'Weekly Focus',
      tasks: [
        'Wipe kitchen cabinet fronts',
        'Sanitize trash cans & lids',
        'Descale coffee maker & kettle',
        'Sort mail & countertop papers',
      ],
    },
    rooms: [
      {
        name: 'Kitchen',
        tasks: [
          'Wipe counters, stovetop & sink',
          'Clean microwave & appliance fronts',
          'Clear fridge & empty compost',
        ],
      },
      {
        name: 'Bathrooms',
        tasks: [
          'Scrub toilets, sinks & counters',
          'Wipe mirrors & chrome fixtures',
          'Wash bath mats & change towels',
        ],
      },
      {
        name: 'Living Areas',
        tasks: [
          'Dust shelves, tables & electronics',
          'Straighten cushions & fold throws',
          'Tidy entryway & wipe door handles',
        ],
      },
      {
        name: 'Bedrooms',
        tasks: [
          'Change bed sheets & pillowcases',
          'Dust nightstands & clear surfaces',
          'Fold & put away clean clothes',
        ],
      },
      {
        name: 'Floors & Laundry',
        tasks: [
          'Vacuum carpets, rugs & stairs',
          'Sweep & mop hard floors',
          'Wash, fold & put away laundry',
        ],
      },
    ],
    dailyHabits: [
      'Make beds',
      'Wipe kitchen counters',
      '15-min evening tidy',
      'Empty sink & dishwasher',
    ],
    notesText:
      'Supplies to restock: all-purpose spray, microfiber cloths, dish tabs, trash bags.',
  },
  minimalist: {
    id: 'minimalist',
    label: 'Minimalist',
    description: 'Fast 15-minute weekday essentials',
    days: {
      mon: {
        zone: 'Kitchen Reset',
        tasks: [
          'Wipe counters & stovetop',
          'Scrub sink & empty trash',
          'Quick fridge check',
        ],
      },
      tue: {
        zone: 'Bath Quick Clean',
        tasks: [
          'Wipe mirrors & vanity top',
          'Swish & disinfect toilets',
          'Swap hand towels',
        ],
      },
      wed: {
        zone: 'Surfaces & Dust',
        tasks: [
          'Dust living room surfaces',
          'Wipe dining & coffee tables',
          'Clear paper & mail clutter',
        ],
      },
      thu: {
        zone: 'Floors Focus',
        tasks: [
          'Vacuum high-traffic areas',
          'Quick mop kitchen & entry',
          'Shake out entryway mat',
        ],
      },
      fri: {
        zone: 'Bedrooms & Bins',
        tasks: [
          'Tidy nightstands & dressers',
          'Empty all small trash bins',
          'Gather laundry hampers',
        ],
      },
      sat: {
        zone: 'Laundry Sprint',
        tasks: [
          'Wash & fold weekly loads',
          'Change bed sheets',
          'Restock soap & paper goods',
        ],
      },
      sun: {
        zone: 'Light Reset',
        tasks: [
          '10-min tidy for Monday',
          'Run & unload dishwasher',
          'Set out essentials for week',
        ],
      },
    },
    weeklyFocus: {
      title: 'Quick Wins',
      tasks: [
        'Wipe switches & door knobs',
        'Clean microwave interior',
        'Check detergent & sponges',
      ],
    },
    rooms: [
      {
        name: 'Kitchen',
        tasks: ['Wipe counters, stove & sink', 'Empty trash & recycling'],
      },
      {
        name: 'Bathrooms',
        tasks: ['Wipe vanity, mirror & toilet', 'Swap hand towels & restock'],
      },
      {
        name: 'Living Areas',
        tasks: ['Dust main tables & TV console', '10-min clutter & toy reset'],
      },
      {
        name: 'Bedrooms',
        tasks: ['Change sheets & tidy surfaces', 'Put away clothes & shoes'],
      },
      {
        name: 'Floors & Laundry',
        tasks: [
          'Vacuum high-traffic floors',
          'Mop kitchen & bathroom floors',
          'Wash & fold weekly laundry',
        ],
      },
    ],
    dailyHabits: [
      'Make beds',
      'Clear kitchen sink',
      '10-min night reset',
      'Put shoes & bags away',
    ],
    notesText: 'Keep sessions under 20 minutes. Consistency beats perfection.',
  },
  'deep-clean': {
    id: 'deep-clean',
    label: 'Deep Clean',
    description: 'Thorough seasonal top-to-bottom reset',
    days: {
      mon: {
        zone: 'Kitchen Detail',
        tasks: [
          'Degrease range hood & oven',
          'Empty & wash fridge shelves',
          'Scrub backsplash & cabinet doors',
          'Descale sink, drain & kettle',
        ],
      },
      tue: {
        zone: 'Bathroom Detail',
        tasks: [
          'Scrub tile grout & shower glass',
          'Wash shower liner & bath mats',
          'Organize vanity drawers & meds',
          'Clean exhaust fan & baseboards',
        ],
      },
      wed: {
        zone: 'Living & Windows',
        tasks: [
          'Wash interior windows & sills',
          'Vacuum sofa cushions & crevices',
          'Dust ceiling fans & light globes',
          'Wipe baseboards & door frames',
        ],
      },
      thu: {
        zone: 'Bedrooms & Closets',
        tasks: [
          'Rotate or flip mattresses',
          'Wash duvets, pillows & curtains',
          'Declutter closet shelves & shoes',
          'Dust blinds, frames & headboards',
        ],
      },
      fri: {
        zone: 'Floors & Entry',
        tasks: [
          'Move light furniture & vacuum',
          'Deep mop & polish hard floors',
          'Scrub front door & welcome mat',
          'Sanitize knobs, rails & switches',
        ],
      },
      sat: {
        zone: 'Utility & Laundry',
        tasks: [
          'Clean washer drum & lint vent',
          'Wash trash cans inside & out',
          'Organize under-sink caddies',
          'Bag items to donate or recycle',
        ],
      },
      sun: {
        zone: 'Final Polish',
        tasks: [
          'Air out rooms & refresh linens',
          'Replace HVAC or water filters',
          'Inventory & restock supplies',
          'Walkthrough & enjoy fresh home',
        ],
      },
    },
    weeklyFocus: {
      title: 'Deep Clean Extras',
      tasks: [
        'Vacuum air vents & registers',
        'Wipe pantry shelves & canisters',
        'Condition wood furniture & trim',
        'Test smoke & CO detectors',
      ],
    },
    rooms: [
      {
        name: 'Kitchen',
        tasks: [
          'Deep clean oven, hood & microwave',
          'Wash fridge shelves & cabinets',
          'Descale sink, faucet & appliances',
        ],
      },
      {
        name: 'Bathrooms',
        tasks: [
          'Scrub shower glass, tub & grout',
          'Clean vents, trim & mirrors',
          'Declutter vanity & wash mats',
        ],
      },
      {
        name: 'Living Areas',
        tasks: [
          'Wash interior windows & sills',
          'Vacuum upholstery & under rugs',
          'Dust ceiling fans, lamps & blinds',
        ],
      },
      {
        name: 'Bedrooms',
        tasks: [
          'Wash linens, duvets & covers',
          'Rotate mattress & vacuum under bed',
          'Declutter closets & wipe trim',
        ],
      },
      {
        name: 'Floors & Utility',
        tasks: [
          'Move light furniture & deep vacuum',
          'Deep mop floors & scrub entryway',
          'Clean washer drum, lint trap & bins',
        ],
      },
    ],
    dailyHabits: [
      'Open windows 15 min',
      'Clear all countertops',
      'Finish one laundry load',
      'Empty trash & recycling',
    ],
    notesText:
      'Kit checklist: microfiber cloths, baking soda, white vinegar, grout brush, glass cleaner.',
  },
  blank: {
    id: 'blank',
    label: 'Blank',
    description: 'Writable checklist lines for pen & paper',
    days: {
      mon: { zone: '', tasks: ['', '', '', ''] },
      tue: { zone: '', tasks: ['', '', '', ''] },
      wed: { zone: '', tasks: ['', '', '', ''] },
      thu: { zone: '', tasks: ['', '', '', ''] },
      fri: { zone: '', tasks: ['', '', '', ''] },
      sat: { zone: '', tasks: ['', '', '', ''] },
      sun: { zone: '', tasks: ['', '', '', ''] },
    },
    weeklyFocus: {
      title: 'Weekly Focus',
      tasks: ['', '', '', ''],
    },
    rooms: [
      { name: 'Kitchen', tasks: ['', '', ''] },
      { name: 'Bathrooms', tasks: ['', '', ''] },
      { name: 'Living Areas', tasks: ['', '', ''] },
      { name: 'Bedrooms', tasks: ['', '', ''] },
      { name: 'Floors & Laundry', tasks: ['', '', ''] },
    ],
    dailyHabits: ['', '', '', ''],
    notesText: '',
  },
};

export const PRESET_LIST: CleaningPresetContent[] = [
  CLEANING_PRESETS.balanced,
  CLEANING_PRESETS.minimalist,
  CLEANING_PRESETS['deep-clean'],
  CLEANING_PRESETS.blank,
];

export function clonePresetFields(presetId: PresetId): Pick<
  CleaningCalendarFormState,
  'activePreset' | 'days' | 'weeklyFocus' | 'rooms' | 'dailyHabits' | 'notesText'
> {
  const source = CLEANING_PRESETS[presetId];
  const days = {} as Record<DayKey, DayScheduleItem>;
  for (const key of MONDAY_FIRST_KEYS) {
    days[key] = {
      zone: source.days[key].zone,
      tasks: [...source.days[key].tasks],
    };
  }
  return {
    activePreset: presetId,
    days,
    weeklyFocus: {
      title: source.weeklyFocus.title,
      tasks: [...source.weeklyFocus.tasks],
    },
    rooms: source.rooms.map((room) => ({
      name: room.name,
      tasks: [...room.tasks],
    })),
    dailyHabits: [...source.dailyHabits],
    notesText: source.notesText,
  };
}

export const DEFAULT_FORM_STATE: CleaningCalendarFormState = {
  title: 'Weekly Cleaning Calendar',
  subtitle: 'Our Home Reset Routine',
  paperSize: 'letter',
  themeId: 'ink-saver',
  layoutMode: 'daily-cards',
  weekStart: 'monday',
  checkboxStyle: 'square',
  showDateLine: true,
  showHabits: true,
  showNotes: true,
  ...clonePresetFields('balanced'),
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_PRESET_IDS = new Set<PresetId>([
  'balanced',
  'minimalist',
  'deep-clean',
  'blank',
]);

export const MAX_DAY_TASKS = 5;
export const MAX_ROOM_TASKS = 3;
export const MAX_ROOMS = 5;

function sanitizeStringArray(
  value: unknown,
  fallback: string[],
  maxItems: number,
  maxLength: number,
  minItems = 1
): string[] {
  if (!Array.isArray(value)) {
    return [...fallback];
  }
  const cleaned = value
    .slice(0, maxItems)
    .map((item) => (typeof item === 'string' ? item.slice(0, maxLength) : ''));
  while (cleaned.length < minItems) {
    cleaned.push('');
  }
  return cleaned;
}

export function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: CleaningCalendarFormState
): CleaningCalendarFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 60) : defaults.title;
  const subtitle =
    typeof raw.subtitle === 'string' ? raw.subtitle.slice(0, 80) : defaults.subtitle;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;
  const layoutMode: LayoutMode =
    raw.layoutMode === 'daily-cards' || raw.layoutMode === 'room-matrix'
      ? raw.layoutMode
      : defaults.layoutMode;
  const weekStart: WeekStart =
    raw.weekStart === 'monday' || raw.weekStart === 'sunday'
      ? raw.weekStart
      : defaults.weekStart;
  const checkboxStyle: CheckboxStyle =
    raw.checkboxStyle === 'square' || raw.checkboxStyle === 'circle'
      ? raw.checkboxStyle
      : defaults.checkboxStyle;
  const showDateLine =
    typeof raw.showDateLine === 'boolean' ? raw.showDateLine : defaults.showDateLine;
  const showHabits =
    typeof raw.showHabits === 'boolean' ? raw.showHabits : defaults.showHabits;
  const showNotes =
    typeof raw.showNotes === 'boolean' ? raw.showNotes : defaults.showNotes;
  const activePreset: PresetId =
    typeof raw.activePreset === 'string' &&
    VALID_PRESET_IDS.has(raw.activePreset as PresetId)
      ? (raw.activePreset as PresetId)
      : defaults.activePreset;

  const rawDays =
    raw.days && typeof raw.days === 'object' && !Array.isArray(raw.days)
      ? (raw.days as Record<string, unknown>)
      : null;

  const days = {} as Record<DayKey, DayScheduleItem>;
  for (const key of MONDAY_FIRST_KEYS) {
    const rawDay =
      rawDays && rawDays[key] && typeof rawDays[key] === 'object'
        ? (rawDays[key] as Record<string, unknown>)
        : null;
    days[key] = {
      zone:
        rawDay && typeof rawDay.zone === 'string'
          ? rawDay.zone.slice(0, 28)
          : defaults.days[key].zone,
      tasks: sanitizeStringArray(
        rawDay?.tasks,
        defaults.days[key].tasks,
        MAX_DAY_TASKS,
        46,
        1
      ),
    };
  }

  const rawFocus =
    raw.weeklyFocus && typeof raw.weeklyFocus === 'object' && !Array.isArray(raw.weeklyFocus)
      ? (raw.weeklyFocus as Record<string, unknown>)
      : null;
  const weeklyFocus: WeeklyFocusItem = {
    title:
      rawFocus && typeof rawFocus.title === 'string'
        ? rawFocus.title.slice(0, 28)
        : defaults.weeklyFocus.title,
    tasks: sanitizeStringArray(
      rawFocus?.tasks,
      defaults.weeklyFocus.tasks,
      MAX_DAY_TASKS,
      46,
      1
    ),
  };

  let rooms: RoomMatrixItem[];
  if (Array.isArray(raw.rooms) && raw.rooms.length > 0) {
    rooms = raw.rooms.slice(0, MAX_ROOMS).map((entry, idx) => {
      const fallbackRoom = defaults.rooms[idx] ?? { name: `Zone ${idx + 1}`, tasks: [''] };
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
        return { name: fallbackRoom.name, tasks: [...fallbackRoom.tasks] };
      }
      const rec = entry as Record<string, unknown>;
      return {
        name:
          typeof rec.name === 'string' ? rec.name.slice(0, 24) : fallbackRoom.name,
        tasks: sanitizeStringArray(rec.tasks, fallbackRoom.tasks, MAX_ROOM_TASKS, 46, 1),
      };
    });
  } else {
    rooms = defaults.rooms.map((room) => ({ name: room.name, tasks: [...room.tasks] }));
  }

  const dailyHabits = sanitizeStringArray(
    raw.dailyHabits,
    defaults.dailyHabits,
    4,
    34,
    4
  );

  const notesText =
    typeof raw.notesText === 'string' ? raw.notesText.slice(0, 180) : defaults.notesText;

  return {
    title,
    subtitle,
    paperSize,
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
  };
}
