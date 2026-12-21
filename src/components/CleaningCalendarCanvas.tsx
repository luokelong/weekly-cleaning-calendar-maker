import React from 'react';
import type { HostTier, PaperConfig, ThemeId } from '../types/print';
import {
  DAY_META_BY_KEY,
  THEME_OPTIONS,
  getOrderedDayKeys,
  type CheckboxStyle,
  type DayKey,
  type DayScheduleItem,
  type LayoutMode,
  type RoomMatrixItem,
  type WeekStart,
  type WeeklyFocusItem,
} from '../data/cleaningPresets';

interface ThemeVectorPalette {
  pageFill: string;
  surfaceTint: string;
  headerBandFill: string | null;
  headerBandText: string;
  headerBandSubtext: string;
  headerRuleStroke: string;
  outerFrameStroke: string | null;
  innerFrameStroke: string | null;
  cardHeaderFill: string | null;
  cardBorderStroke: string | null;
  accentColor: string;
  headingFill: string;
  bodyFill: string;
  mutedFill: string;
  hairlineStroke: string;
  checkboxStroke: string;
  writeLineStroke: string;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
}

const THEME_PALETTES: Record<ThemeId, ThemeVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    surfaceTint: '#F7F7F7',
    headerBandFill: null,
    headerBandText: '#111111',
    headerBandSubtext: '#525252',
    headerRuleStroke: '#111111',
    outerFrameStroke: null,
    innerFrameStroke: null,
    cardHeaderFill: null,
    cardBorderStroke: null,
    accentColor: '#111111',
    headingFill: '#111111',
    bodyFill: '#222222',
    mutedFill: '#5E5E5E',
    hairlineStroke: '#D4D4D4',
    checkboxStroke: '#262626',
    writeLineStroke: '#C8C8C8',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'botanical-sage': {
    pageFill: '#F7F9F6',
    surfaceTint: '#EAF1EB',
    headerBandFill: '#5B7A63',
    headerBandText: '#FFFFFF',
    headerBandSubtext: '#E4EFE6',
    headerRuleStroke: '#5B7A63',
    outerFrameStroke: null,
    innerFrameStroke: null,
    cardHeaderFill: '#E9F0EA',
    cardBorderStroke: '#D0DDD2',
    accentColor: '#5B7A63',
    headingFill: '#1F3326',
    bodyFill: '#2C3F32',
    mutedFill: '#5D7062',
    hairlineStroke: '#D2DFD4',
    checkboxStroke: '#5B7A63',
    writeLineStroke: '#C8D8CA',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'modern-boho': {
    pageFill: '#FAF5EE',
    surfaceTint: '#F2E7DB',
    headerBandFill: '#C66B4E',
    headerBandText: '#FAF5EE',
    headerBandSubtext: '#F7E2D7',
    headerRuleStroke: '#C66B4E',
    outerFrameStroke: null,
    innerFrameStroke: null,
    cardHeaderFill: '#F2E6DA',
    cardBorderStroke: '#E3D3C3',
    accentColor: '#C66B4E',
    headingFill: '#3A2B24',
    bodyFill: '#493830',
    mutedFill: '#7D6659',
    hairlineStroke: '#E2D2C3',
    checkboxStroke: '#C66B4E',
    writeLineStroke: '#D9C5B4',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'classic-serif': {
    pageFill: '#FFFFFF',
    surfaceTint: '#F4F6F9',
    headerBandFill: null,
    headerBandText: '#1B365D',
    headerBandSubtext: '#4C6180',
    headerRuleStroke: '#A6864B',
    outerFrameStroke: '#1B365D',
    innerFrameStroke: '#1B365D',
    cardHeaderFill: '#F5F7FA',
    cardBorderStroke: '#D5DCE6',
    accentColor: '#A6864B',
    headingFill: '#1B365D',
    bodyFill: '#25354D',
    mutedFill: '#5B6C85',
    hairlineStroke: '#D7DFEA',
    checkboxStroke: '#1B365D',
    writeLineStroke: '#CBD4E0',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}...`;
}

function wrapTextLines(
  text: string,
  maxCharsPerLine: number,
  maxLines: number
): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return [];
  }
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
      continue;
    }
    if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      if (lines.length === maxLines) {
        return lines;
      }
      current = word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(clampText(current, maxCharsPerLine));
  }

  return lines.slice(0, maxLines);
}

function renderCheckbox(
  key: string,
  cx: number,
  cy: number,
  size: number,
  style: CheckboxStyle,
  stroke: string,
  fill = '#FFFFFF'
) {
  if (style === 'circle') {
    return (
      <circle
        key={key}
        cx={cx}
        cy={cy}
        r={size / 2}
        fill={fill}
        stroke={stroke}
        strokeWidth={0.85}
      />
    );
  }
  return (
    <rect
      key={key}
      x={cx - size / 2}
      y={cy - size / 2}
      width={size}
      height={size}
      rx={1.2}
      fill={fill}
      stroke={stroke}
      strokeWidth={0.85}
    />
  );
}

export interface CleaningCalendarCanvasProps {
  title: string;
  subtitle: string;
  paper: PaperConfig;
  themeId: ThemeId;
  layoutMode: LayoutMode;
  weekStart: WeekStart;
  checkboxStyle: CheckboxStyle;
  showDateLine: boolean;
  showHabits: boolean;
  showNotes: boolean;
  days: Record<DayKey, DayScheduleItem>;
  weeklyFocus: WeeklyFocusItem;
  rooms: RoomMatrixItem[];
  dailyHabits: string[];
  notesText: string;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function CleaningCalendarCanvas({
  title,
  subtitle,
  paper,
  themeId,
  layoutMode,
  weekStart,
  checkboxStyle,
  showDateLine,
  showHabits,
  showNotes,
  days,
  weeklyFocus,
  rooms,
  dailyHabits,
  notesText,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: CleaningCalendarCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const isFramed = Boolean(palette.outerFrameStroke);
  const contentX = isFramed ? innerX + 16 : innerX;
  const contentW = isFramed ? innerW - 32 : innerW;
  const contentTopY = isFramed ? innerY + 14 : innerY;
  const contentBottomY = isFramed ? innerY + innerH - 12 : innerY + innerH;

  const orderedDayKeys = getOrderedDayKeys(weekStart);
  const displayTitle = clampText(title || 'Weekly Cleaning Calendar', 44);
  const displaySubtitle = clampText(subtitle, 68);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Vertical layout math
  const headerH =
    themeId === 'classic-serif'
      ? 68
      : palette.headerBandFill
        ? 68
        : 60;
  const footerH = 20;
  const sectionGap = 12;
  const habitsH = showHabits ? 58 : 0;
  const notesH = showNotes ? 74 : 0;

  const habitsY = contentTopY + headerH + (showHabits ? sectionGap : 0);
  const mainY =
    contentTopY +
    headerH +
    sectionGap +
    (showHabits ? habitsH + sectionGap : 0);

  const footerTopY = contentBottomY - footerH;
  const notesY = showNotes ? footerTopY - notesH - 8 : footerTopY;
  const mainBottomY = showNotes ? notesY - sectionGap : footerTopY - 8;
  const mainH = Math.max(260, mainBottomY - mainY);

  // Header renderer per theme
  const renderHeader = () => {
    const headerRightX = contentX + contentW;

    if (palette.headerBandFill) {
      const bandRadius = themeId === 'botanical-sage' ? 6 : 3;
      const titleY = displaySubtitle ? contentTopY + 31 : contentTopY + 39;
      return (
        <g>
          <rect
            x={contentX}
            y={contentTopY}
            width={contentW}
            height={headerH}
            rx={bandRadius}
            fill={palette.headerBandFill}
          />

          {/* Subtle pure-vector botanical leaf or geometric motif on far left/right */}
          {themeId === 'botanical-sage' ? (
            <g>
              <path
                d={`M ${contentX + 16} ${contentTopY + 46} C ${contentX + 18} ${contentTopY + 29}, ${contentX + 27} ${contentTopY + 21}, ${contentX + 34} ${contentTopY + 19}`}
                fill="none"
                stroke="#CFE0D2"
                strokeWidth={1.2}
                strokeLinecap="round"
              />
              <path
                d={`M ${contentX + 21} ${contentTopY + 37} C ${contentX + 15} ${contentTopY + 34}, ${contentX + 14} ${contentTopY + 27}, ${contentX + 21} ${contentTopY + 28}`}
                fill="none"
                stroke="#CFE0D2"
                strokeWidth={1}
                strokeLinecap="round"
              />
              <path
                d={`M ${contentX + 25} ${contentTopY + 31} C ${contentX + 32} ${contentTopY + 31}, ${contentX + 34} ${contentTopY + 25}, ${contentX + 28} ${contentTopY + 24}`}
                fill="none"
                stroke="#CFE0D2"
                strokeWidth={1}
                strokeLinecap="round"
              />
            </g>
          ) : (
            <g>
              <path
                d={`M ${contentX + 15} ${contentTopY + 44} A 9 9 0 0 1 ${contentX + 33} ${contentTopY + 44}`}
                fill="none"
                stroke="#F5D5C4"
                strokeWidth={1.15}
              />
              <line
                x1={contentX + 14}
                y1={contentTopY + 44}
                x2={contentX + 34}
                y2={contentTopY + 44}
                stroke="#F5D5C4"
                strokeWidth={1}
              />
              <circle
                cx={contentX + 24}
                cy={contentTopY + 28}
                r={2.5}
                fill="#F5D5C4"
              />
            </g>
          )}

          <text
            x={contentX + 46}
            y={titleY}
            fill={palette.headerBandText}
            fontFamily={palette.titleFont}
            fontSize={19}
            fontWeight={700}
            dominantBaseline="alphabetic"
          >
            {displayTitle}
          </text>

          {displaySubtitle ? (
            <text
              x={contentX + 46}
              y={contentTopY + 49}
              fill={palette.headerBandSubtext}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {displaySubtitle}
            </text>
          ) : null}

          {showDateLine ? (
            <g>
              <text
                x={headerRightX - 118}
                y={contentTopY + 31}
                fill={palette.headerBandSubtext}
                fontFamily={palette.metaFont}
                fontSize={7.8}
                fontWeight={700}
                letterSpacing={0.5}
                dominantBaseline="alphabetic"
              >
                WEEK OF
              </text>
              <line
                x1={headerRightX - 118}
                y1={contentTopY + 48}
                x2={headerRightX - 16}
                y2={contentTopY + 48}
                stroke={palette.headerBandSubtext}
                strokeWidth={0.85}
              />
            </g>
          ) : null}
        </g>
      );
    }

    if (themeId === 'classic-serif') {
      return (
        <g>
          <text
            x={centerX}
            y={contentTopY + 24}
            fill={palette.headingFill}
            fontFamily={palette.titleFont}
            fontSize={21}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayTitle}
          </text>
          {displaySubtitle ? (
            <text
              x={centerX}
              y={contentTopY + 40}
              fill={palette.headerBandSubtext}
              fontFamily={palette.bodyFont}
              fontSize={10}
              fontStyle="italic"
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displaySubtitle}
            </text>
          ) : null}

          {/* Gold divider with centered diamond accent */}
          <line
            x1={contentX}
            y1={contentTopY + 52}
            x2={centerX - 10}
            y2={contentTopY + 52}
            stroke={palette.accentColor}
            strokeWidth={0.8}
          />
          <polygon
            points={`${centerX},${contentTopY + 48.5} ${centerX + 3.5},${contentTopY + 52} ${centerX},${contentTopY + 55.5} ${centerX - 3.5},${contentTopY + 52}`}
            fill={palette.accentColor}
          />
          <line
            x1={centerX + 10}
            y1={contentTopY + 52}
            x2={headerRightX}
            y2={contentTopY + 52}
            stroke={palette.accentColor}
            strokeWidth={0.8}
          />

          {showDateLine ? (
            <g>
              <text
                x={centerX - 66}
                y={contentTopY + 65}
                fill={palette.mutedFill}
                fontFamily={palette.metaFont}
                fontSize={8.5}
                dominantBaseline="alphabetic"
              >
                Week of:
              </text>
              <line
                x1={centerX - 30}
                y1={contentTopY + 66}
                x2={centerX + 68}
                y2={contentTopY + 66}
                stroke={palette.hairlineStroke}
                strokeWidth={0.85}
              />
            </g>
          ) : null}
        </g>
      );
    }

    // Ink Saver minimalist editorial header
    return (
      <g>
        <text
          x={contentX}
          y={contentTopY + 24}
          fill={palette.headingFill}
          fontFamily={palette.titleFont}
          fontSize={20}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          {displayTitle}
        </text>
        {displaySubtitle ? (
          <text
            x={contentX}
            y={contentTopY + 41}
            fill={palette.mutedFill}
            fontFamily={palette.bodyFont}
            fontSize={9.5}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {displaySubtitle}
          </text>
        ) : null}

        {showDateLine ? (
          <g>
            <text
              x={headerRightX - 116}
              y={contentTopY + 22}
              fill={palette.mutedFill}
              fontFamily={palette.metaFont}
              fontSize={7.8}
              fontWeight={700}
              letterSpacing={0.5}
              dominantBaseline="alphabetic"
            >
              WEEK OF
            </text>
            <line
              x1={headerRightX - 116}
              y1={contentTopY + 40}
              x2={headerRightX}
              y2={contentTopY + 40}
              stroke={palette.headingFill}
              strokeWidth={0.85}
            />
          </g>
        ) : null}

        <line
          x1={contentX}
          y1={contentTopY + headerH - 2}
          x2={headerRightX}
          y2={contentTopY + headerH - 2}
          stroke={palette.headerRuleStroke}
          strokeWidth={1.35}
        />
      </g>
    );
  };

  // Optional Daily Quick Habits Strip (2 columns x 2 rows)
  const renderDailyHabits = () => {
    if (!showHabits) {
      return null;
    }

    const colGap = 20;
    const colW = (contentW - colGap) / 2;
    const dayPitch = 13.5;
    const dayGridW = dayPitch * 7;
    const habitBoxSize = 7.2;

    const topBarY = habitsY;
    const row1Y = habitsY + 28;
    const row2Y = habitsY + 46;

    return (
      <g>
        {themeId !== 'ink-saver' ? (
          <rect
            x={contentX}
            y={topBarY}
            width={contentW}
            height={habitsH}
            rx={4}
            fill={palette.surfaceTint}
          />
        ) : (
          <line
            x1={contentX}
            y1={topBarY + habitsH}
            x2={contentX + contentW}
            y2={topBarY + habitsH}
            stroke={palette.hairlineStroke}
            strokeWidth={0.75}
          />
        )}

        {[0, 1].map((colIdx) => {
          const colX = contentX + colIdx * (colW + colGap) + (themeId === 'ink-saver' ? 0 : 10);
          const colInnerW = colW - (themeId === 'ink-saver' ? 0 : 18);
          const gridStartX = colX + colInnerW - dayGridW + dayPitch / 2;
          const labelMaxW = colInnerW - dayGridW - 8;

          return (
            <g key={`habit-col-${colIdx}`}>
              {/* Column header row */}
              {colIdx === 0 ? (
                <text
                  x={colX}
                  y={topBarY + 13}
                  fill={palette.accentColor}
                  fontFamily={palette.metaFont}
                  fontSize={7.8}
                  fontWeight={700}
                  letterSpacing={0.6}
                  dominantBaseline="alphabetic"
                >
                  DAILY QUICK HABITS
                </text>
              ) : null}

              {/* Day initials M T W T F S S */}
              {orderedDayKeys.map((dayKey, dayIdx) => (
                <text
                  key={`habit-head-${colIdx}-${dayKey}`}
                  x={gridStartX + dayIdx * dayPitch}
                  y={topBarY + 13}
                  fill={palette.mutedFill}
                  fontFamily={palette.metaFont}
                  fontSize={7}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {DAY_META_BY_KEY[dayKey].initial}
                </text>
              ))}

              {/* Two habit rows per column */}
              {[0, 1].map((rowOffset) => {
                const habitIndex = colIdx * 2 + rowOffset;
                const habitText = (dailyHabits[habitIndex] ?? '').trim();
                const baselineY = rowOffset === 0 ? row1Y : row2Y;
                const centerY = baselineY - 2.6;

                return (
                  <g key={`habit-item-${habitIndex}`}>
                    {habitText ? (
                      <text
                        x={colX}
                        y={baselineY}
                        fill={palette.bodyFill}
                        fontFamily={palette.bodyFont}
                        fontSize={8.5}
                        fontWeight={400}
                        dominantBaseline="alphabetic"
                      >
                        {clampText(habitText, 24)}
                      </text>
                    ) : (
                      <line
                        x1={colX}
                        y1={baselineY + 1}
                        x2={colX + labelMaxW}
                        y2={baselineY + 1}
                        stroke={palette.writeLineStroke}
                        strokeWidth={0.65}
                      />
                    )}

                    {orderedDayKeys.map((dayKey, dayIdx) =>
                      renderCheckbox(
                        `habit-cb-${habitIndex}-${dayKey}`,
                        gridStartX + dayIdx * dayPitch,
                        centerY,
                        habitBoxSize,
                        checkboxStyle,
                        palette.checkboxStroke,
                        palette.pageFill
                      )
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
    );
  };

  // Mode A: 7-Day Daily Zone Cards (2 columns x 4 rows = 7 days + Weekly Focus)
  const renderDailyCards = () => {
    const colGap = 14;
    const rowGap = 10;
    const cardW = (contentW - colGap) / 2;
    const cardH = (mainH - rowGap * 3) / 4;
    const cardHeaderH = 22;

    const cards: Array<{
      id: string;
      heading: string;
      subLabel: string;
      tasks: string[];
      isFocus?: boolean;
    }> = [
      ...orderedDayKeys.map((dayKey) => ({
        id: dayKey,
        heading: DAY_META_BY_KEY[dayKey].fullLabel,
        subLabel: days[dayKey].zone,
        tasks: days[dayKey].tasks,
      })),
      {
        id: 'weekly-focus',
        heading: weeklyFocus.title.trim() || 'Weekly Focus',
        subLabel: 'Extra Priority',
        tasks: weeklyFocus.tasks,
        isFocus: true,
      },
    ];

    return (
      <g>
        {cards.map((card, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const x = contentX + col * (cardW + colGap);
          const y = mainY + row * (cardH + rowGap);

          const taskCount = Math.max(1, card.tasks.length);
          const bodyTopY = y + cardHeaderH + 6;
          const bodyAvailH = cardH - cardHeaderH - 10;
          const rowStep = Math.min(22, bodyAvailH / taskCount);
          const boxSize = 7.8;
          const textStartX = x + (themeId === 'ink-saver' ? 16 : 22);
          const cbCenterX = x + (themeId === 'ink-saver' ? 5 : 11.5);
          const rightPad = themeId === 'ink-saver' ? 2 : 10;

          return (
            <g key={card.id}>
              {/* Card container */}
              {themeId === 'ink-saver' ? (
                <g>
                  <line
                    x1={x}
                    y1={y}
                    x2={x + cardW}
                    y2={y}
                    stroke={card.isFocus ? palette.mutedFill : palette.headingFill}
                    strokeWidth={card.isFocus ? 0.9 : 1.15}
                    strokeDasharray={card.isFocus ? '3 2.5' : undefined}
                  />
                  <line
                    x1={x}
                    y1={y + cardHeaderH}
                    x2={x + cardW}
                    y2={y + cardHeaderH}
                    stroke={palette.hairlineStroke}
                    strokeWidth={0.6}
                  />
                </g>
              ) : (
                <g>
                  <rect
                    x={x}
                    y={y}
                    width={cardW}
                    height={cardH}
                    rx={themeId === 'botanical-sage' ? 5 : 2.5}
                    fill={card.isFocus ? palette.surfaceTint : '#FFFFFF'}
                    stroke={palette.cardBorderStroke ?? palette.hairlineStroke}
                    strokeWidth={0.7}
                  />
                  {palette.cardHeaderFill && !card.isFocus ? (
                    <rect
                      x={x + 0.5}
                      y={y + 0.5}
                      width={cardW - 1}
                      height={cardHeaderH}
                      rx={themeId === 'botanical-sage' ? 4.5 : 2}
                      fill={palette.cardHeaderFill}
                    />
                  ) : null}
                  {themeId === 'classic-serif' ? (
                    <line
                      x1={x}
                      y1={y}
                      x2={x + cardW}
                      y2={y}
                      stroke={palette.accentColor}
                      strokeWidth={1.1}
                    />
                  ) : null}
                  <line
                    x1={x}
                    y1={y + cardHeaderH}
                    x2={x + cardW}
                    y2={y + cardHeaderH}
                    stroke={palette.hairlineStroke}
                    strokeWidth={0.55}
                  />
                </g>
              )}

              {/* Card Header: Day Name + Zone Focus */}
              <text
                x={x + (themeId === 'ink-saver' ? 0 : 9)}
                y={y + 14.5}
                fill={palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={10}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                {clampText(card.heading, 20)}
              </text>

              {card.subLabel.trim() ? (
                <text
                  x={x + cardW - (themeId === 'ink-saver' ? 0 : 9)}
                  y={y + 14.5}
                  fill={themeId === 'ink-saver' ? palette.mutedFill : palette.accentColor}
                  fontFamily={palette.bodyFont}
                  fontSize={8.2}
                  fontWeight={themeId === 'classic-serif' ? 400 : 600}
                  fontStyle={themeId === 'classic-serif' ? 'italic' : 'normal'}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  {clampText(card.subLabel, 24)}
                </text>
              ) : null}

              {/* Task checklist items */}
              {card.tasks.map((task, taskIdx) => {
                const taskCenterY = bodyTopY + taskIdx * rowStep + rowStep / 2;
                const textBaselineY = taskCenterY + 2.8;
                const trimmedTask = task.trim();

                return (
                  <g key={`${card.id}-task-${taskIdx}`}>
                    {renderCheckbox(
                      `${card.id}-cb-${taskIdx}`,
                      cbCenterX,
                      taskCenterY,
                      boxSize,
                      checkboxStyle,
                      palette.checkboxStroke,
                      '#FFFFFF'
                    )}

                    {trimmedTask ? (
                      <text
                        x={textStartX}
                        y={textBaselineY}
                        fill={palette.bodyFill}
                        fontFamily={palette.bodyFont}
                        fontSize={8.6}
                        fontWeight={400}
                        dominantBaseline="alphabetic"
                      >
                        {clampText(trimmedTask, 37)}
                      </text>
                    ) : (
                      <line
                        x1={textStartX}
                        y1={textBaselineY + 1.5}
                        x2={x + cardW - rightPad}
                        y2={textBaselineY + 1.5}
                        stroke={palette.writeLineStroke}
                        strokeWidth={0.65}
                      />
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
    );
  };

  // Mode B: Room-by-Room Matrix (Rooms & tasks on left, 7-day checkbox columns on right)
  const renderRoomMatrix = () => {
    const dayColW = 24;
    const dayColsTotalW = dayColW * 7;
    const taskColW = contentW - dayColsTotalW;
    const tableHeaderH = 22;
    const groupHeaderH = 18;
    const totalRooms = Math.max(1, rooms.length);
    const totalTaskRows = rooms.reduce((sum, room) => sum + Math.max(1, room.tasks.length), 0);

    const availableForTasks = Math.max(
      140,
      mainH - tableHeaderH - totalRooms * groupHeaderH
    );
    const taskRowH = Math.min(27, availableForTasks / totalTaskRows);
    const actualTableH =
      tableHeaderH + totalRooms * groupHeaderH + totalTaskRows * taskRowH;

    const cbSize = 8.2;
    const dayStartX = contentX + taskColW;

    let cursorY = mainY;

    return (
      <g>
        {/* Outer subtle matrix container for Pro themes */}
        {themeId !== 'ink-saver' ? (
          <rect
            x={contentX}
            y={mainY}
            width={contentW}
            height={actualTableH}
            rx={themeId === 'botanical-sage' ? 4 : 2}
            fill="#FFFFFF"
            stroke={palette.cardBorderStroke ?? palette.hairlineStroke}
            strokeWidth={0.75}
          />
        ) : null}

        {/* Table column header */}
        {themeId !== 'ink-saver' ? (
          <rect
            x={contentX}
            y={cursorY}
            width={contentW}
            height={tableHeaderH}
            fill={palette.surfaceTint}
          />
        ) : (
          <line
            x1={contentX}
            y1={cursorY + tableHeaderH}
            x2={contentX + contentW}
            y2={cursorY + tableHeaderH}
            stroke={palette.headingFill}
            strokeWidth={1.1}
          />
        )}

        <text
          x={contentX + (themeId === 'ink-saver' ? 0 : 10)}
          y={cursorY + 14.5}
          fill={palette.headingFill}
          fontFamily={palette.metaFont}
          fontSize={8.2}
          fontWeight={700}
          letterSpacing={0.5}
          dominantBaseline="alphabetic"
        >
          ROOM &amp; CLEANING TASK
        </text>

        {orderedDayKeys.map((dayKey, dayIdx) => (
          <text
            key={`matrix-col-${dayKey}`}
            x={dayStartX + dayIdx * dayColW + dayColW / 2}
            y={cursorY + 14.5}
            fill={palette.headingFill}
            fontFamily={palette.metaFont}
            fontSize={8}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {DAY_META_BY_KEY[dayKey].shortLabel}
          </text>
        ))}

        {/* Room sections + task rows */}
        {(() => {
          cursorY += tableHeaderH;
          const elements: React.ReactNode[] = [];

          rooms.forEach((room, roomIdx) => {
            const groupTopY = cursorY;
            const roomTitle = room.name.trim() || `Zone ${roomIdx + 1}`;

            elements.push(
              <g key={`room-group-${roomIdx}`}>
                {themeId !== 'ink-saver' ? (
                  <rect
                    x={contentX + 0.5}
                    y={groupTopY}
                    width={contentW - 1}
                    height={groupHeaderH}
                    fill={palette.cardHeaderFill ?? palette.surfaceTint}
                  />
                ) : (
                  <line
                    x1={contentX}
                    y1={groupTopY}
                    x2={contentX + contentW}
                    y2={groupTopY}
                    stroke={palette.hairlineStroke}
                    strokeWidth={0.75}
                  />
                )}

                <text
                  x={contentX + (themeId === 'ink-saver' ? 0 : 10)}
                  y={groupTopY + 12.5}
                  fill={themeId === 'ink-saver' ? palette.headingFill : palette.accentColor}
                  fontFamily={palette.titleFont}
                  fontSize={8.8}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  {clampText(roomTitle, 28)}
                </text>
              </g>
            );

            cursorY += groupHeaderH;

            room.tasks.forEach((task, taskIdx) => {
              const rowTopY = cursorY;
              const rowCenterY = rowTopY + taskRowH / 2;
              const trimmedTask = task.trim();

              elements.push(
                <g key={`room-${roomIdx}-task-${taskIdx}`}>
                  {/* Subtle bottom row rule */}
                  <line
                    x1={contentX}
                    y1={rowTopY + taskRowH}
                    x2={contentX + contentW}
                    y2={rowTopY + taskRowH}
                    stroke={palette.hairlineStroke}
                    strokeWidth={0.45}
                  />

                  {trimmedTask ? (
                    <text
                      x={contentX + (themeId === 'ink-saver' ? 6 : 14)}
                      y={rowCenterY + 3}
                      fill={palette.bodyFill}
                      fontFamily={palette.bodyFont}
                      fontSize={8.8}
                      fontWeight={400}
                      dominantBaseline="alphabetic"
                    >
                      {clampText(trimmedTask, 48)}
                    </text>
                  ) : (
                    <line
                      x1={contentX + (themeId === 'ink-saver' ? 6 : 14)}
                      y1={rowCenterY + 4}
                      x2={dayStartX - 14}
                      y2={rowCenterY + 4}
                      stroke={palette.writeLineStroke}
                      strokeWidth={0.6}
                    />
                  )}

                  {orderedDayKeys.map((dayKey, dayIdx) =>
                    renderCheckbox(
                      `matrix-cb-${roomIdx}-${taskIdx}-${dayKey}`,
                      dayStartX + dayIdx * dayColW + dayColW / 2,
                      rowCenterY,
                      cbSize,
                      checkboxStyle,
                      palette.checkboxStroke,
                      '#FFFFFF'
                    )
                  )}
                </g>
              );

              cursorY += taskRowH;
            });
          });

          return elements;
        })()}
      </g>
    );
  };

  // Optional Notes & Supplies Section
  const renderNotesSection = () => {
    if (!showNotes) {
      return null;
    }

    const padX = themeId === 'ink-saver' ? 0 : 12;
    const noteLineX1 = contentX + padX;
    const noteLineX2 = contentX + contentW - padX;
    const wrappedNotes = wrapTextLines(notesText, 86, 3);
    const lineYs = [notesY + 34, notesY + 50, notesY + 66];

    return (
      <g>
        {themeId !== 'ink-saver' ? (
          <rect
            x={contentX}
            y={notesY}
            width={contentW}
            height={notesH}
            rx={themeId === 'botanical-sage' ? 5 : 2.5}
            fill={palette.surfaceTint}
            stroke={palette.cardBorderStroke ?? palette.hairlineStroke}
            strokeWidth={0.6}
          />
        ) : (
          <line
            x1={contentX}
            y1={notesY}
            x2={contentX + contentW}
            y2={notesY}
            stroke={palette.headingFill}
            strokeWidth={1}
          />
        )}

        <text
          x={noteLineX1}
          y={notesY + 15}
          fill={palette.accentColor}
          fontFamily={palette.metaFont}
          fontSize={8}
          fontWeight={700}
          letterSpacing={0.6}
          dominantBaseline="alphabetic"
        >
          NOTES &amp; CLEANING SUPPLIES
        </text>

        {lineYs.map((ly, lineIdx) => (
          <g key={`notes-line-${lineIdx}`}>
            <line
              x1={noteLineX1}
              y1={ly}
              x2={noteLineX2}
              y2={ly}
              stroke={palette.writeLineStroke}
              strokeWidth={0.6}
            />
            {wrappedNotes[lineIdx] ? (
              <text
                x={noteLineX1}
                y={ly - 3}
                fill={palette.bodyFill}
                fontFamily={palette.bodyFont}
                fontSize={8.6}
                fontWeight={400}
                dominantBaseline="alphabetic"
              >
                {wrappedNotes[lineIdx]}
              </text>
            ) : null}
          </g>
        ))}
      </g>
    );
  };

  const footerBaselineY = contentBottomY - 4;
  const scheduleMetaLabel =
    weekStart === 'monday' ? 'Mon - Sun Schedule' : 'Sun - Sat Schedule';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayTitle} - ${paper.shortLabel} Printable Sheet`}
      >
        {/* Full-bleed flat sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Classic Serif double inset frame */}
        {palette.outerFrameStroke ? (
          <g>
            <rect
              x={innerX}
              y={innerY}
              width={innerW}
              height={innerH}
              fill="none"
              stroke={palette.outerFrameStroke}
              strokeWidth={1.3}
            />
            {palette.innerFrameStroke ? (
              <rect
                x={innerX + 3.5}
                y={innerY + 3.5}
                width={innerW - 7}
                height={innerH - 7}
                fill="none"
                stroke={palette.innerFrameStroke}
                strokeWidth={0.5}
              />
            ) : null}
          </g>
        ) : null}

        {/* Sheet Header */}
        {renderHeader()}

        {/* Optional Daily Quick Habits Tracker */}
        {renderDailyHabits()}

        {/* Primary Weekly Schedule (7-Day Cards OR Room Matrix) */}
        {layoutMode === 'daily-cards' ? renderDailyCards() : renderRoomMatrix()}

        {/* Optional Notes & Supplies Section */}
        {renderNotesSection()}

        {/* Footer Metadata & Conditional Centered Free-Tier Watermark */}
        <text
          x={contentX}
          y={footerBaselineY}
          fill={palette.mutedFill}
          fontFamily={palette.metaFont}
          fontSize={7.5}
          dominantBaseline="alphabetic"
        >
          {scheduleMetaLabel}
        </text>

        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerBaselineY}
            fill="#8E8E8E"
            fontFamily={palette.bodyFont}
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.35}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        <text
          x={contentX + contentW}
          y={footerBaselineY}
          fill={palette.mutedFill}
          fontFamily={palette.metaFont}
          fontSize={7.5}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {paper.shortLabel}
        </text>
      </svg>
    </div>
  );
}
