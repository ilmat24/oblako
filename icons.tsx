/**
 * oblako · Icon — every single-colour icon of the kit, in one place.
 *
 *   <Icon name="help" size={20} />
 *
 * Drawings come from Phosphor Regular (phosphoricons.com), kept in the kit's style
 * (see README «Иконки»):
 *   - line 1.5px on screen at any size — the stem of Nunito Sans 600 next to it. Phosphor draws
 *     filled outlines whose line is size/16; icons.css strokes the outline in the same colour by
 *     the missing amount, so the line is 1.5 even when CSS resizes the icon;
 *   - two sizes: 16 inside S/M controls, menus, arrows and dialog titles; 20 in L 48 tiles and
 *     in menu rows with an icon;
 *   - colour is `currentColor`.
 * Projects use only <Icon name="…">, never Phosphor directly: size, line and colour stay right,
 * and one line here swaps a drawing everywhere. New icon: pick it on phosphoricons.com, add a line.
 * Colour illustrations (pictures in help, release art) are not icons and don't live here.
 */
"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ArrowsInSimpleIcon,
  ArrowsOutSimpleIcon,
  BriefcaseIcon,
  CalendarBlankIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  ChartBarIcon,
  CheckCircleIcon,
  CheckIcon,
  CheckSquareIcon,
  ClockIcon,
  DownloadSimpleIcon,
  FolderPlusIcon,
  FunnelSimpleIcon,
  GlobeIcon,
  HourglassIcon,
  LinkSimpleIcon,
  ListBulletsIcon,
  ListChecksIcon,
  ListIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  FlagIcon,
  CopyIcon,
  BellIcon,
  PaperclipIcon,
  PencilSimpleIcon,
  PersonSimpleWalkIcon,
  PlusIcon,
  QuestionIcon,
  SidebarSimpleIcon,
  SignOutIcon,
  SlidersHorizontalIcon,
  SquaresFourIcon,
  SunIcon,
  TreeStructureIcon,
  UserIcon,
  XIcon,
  type IconProps,
} from "@phosphor-icons/react";
import type { ComponentType, SVGProps } from "react";

/**
 * Our own bin: Phosphor's Trash and TrashSimple both have a 0.5px gap at the handle at 16px.
 * Drawn as a 1.5 line (non-scaling, see icons.css), so the outline stroke trick isn't used.
 */
function TrashIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" {...rest}>
      <path
        d="M2.75 4.25h10.5M6.25 4V2.75h3.5V4M4 4.25l.6 8.6c.05.7.6 1.15 1.25 1.15h4.3c.65 0 1.2-.45 1.25-1.15l.6-8.6"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS = {
  help: QuestionIcon,
  stats: ChartBarIcon,
  edit: PencilSimpleIcon,
  filter: FunnelSimpleIcon,
  globe: GlobeIcon,
  check: CheckIcon,
  chevronDown: CaretDownIcon,
  chevronRight: CaretRightIcon,
  chevronLeft: CaretLeftIcon,
  search: MagnifyingGlassIcon,
  close: XIcon,
  download: DownloadSimpleIcon,
  /** Our own drawing, see TrashIcon above */
  trash: TrashIcon,
  logout: SignOutIcon,
  // Added for other products (planner); the certificates site doesn't use them
  // 20 only: addFolder, tasks, settings, viewGrid (too dense for 16, see README rule 3)
  menu: ListIcon,
  sidebar: SidebarSimpleIcon,
  add: PlusIcon,
  addFolder: FolderPlusIcon,
  arrowLeft: ArrowLeftIcon,
  arrowRight: ArrowRightIcon,
  settings: SlidersHorizontalIcon,
  calendar: CalendarBlankIcon,
  time: ClockIcon,
  waiting: HourglassIcon,
  done: CheckCircleIcon,
  tasks: ListChecksIcon,
  viewList: ListBulletsIcon,
  viewGrid: SquaresFourIcon,
  attach: PaperclipIcon,
  link: LinkSimpleIcon,
  external: ArrowUpRightIcon,
  user: UserIcon,
  subtasks: TreeStructureIcon,
  expand: ArrowsOutSimpleIcon,
  collapse: ArrowsInSimpleIcon,
  /** Subtasks done, «☑ 1/3» */
  checklist: CheckSquareIcon,
  // Anchors of the day (planner): wake up, work, a walk, bedtime
  wake: SunIcon,
  work: BriefcaseIcon,
  walk: PersonSimpleWalkIcon,
  flag: FlagIcon,
  copy: CopyIcon,
  bell: BellIcon,
  sleep: MoonIcon,
} satisfies Record<string, ComponentType<IconProps>>;

export type IconName = keyof typeof ICONS;

/** All names, in display order (for docs and pickers) */
export const ICON_NAMES = Object.keys(ICONS) as IconName[];

export function Icon({
  name,
  size = 16,
  label,
  className,
  ...rest
}: {
  name: IconName;
  /** 16 (default) or 20. If CSS resizes the svg, set --ob-icon-s to the same size (icons.css) */
  size?: 16 | 20;
  /** Give a name only when the icon stands alone and means something; else it's hidden */
  label?: string;
} & Omit<SVGProps<SVGSVGElement>, "name" | "ref">) {
  const Ph = ICONS[name];
  return (
    <Ph
      size={size}
      className={`ob-icon${className ? ` ${className}` : ""}`}
      data-size={size}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    />
  );
}
