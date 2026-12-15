"use client";

import type { ReactNode } from "react";

/**
 * oblako · Table — the statistics table, 1:1: a white card, a grey rounded header bar,
 * rows that light up under the mouse, numbers on the right in even digits, an actions
 * column pinned to the right edge while the table scrolls sideways.
 * On phones (≤ 600) every row turns into a card: «label … value» lines from data-label.
 *
 * Plain table markup inside, classes for the cell kinds:
 *   ob-table__num     — numbers, dates: right, tabular digits
 *   ob-table__mono    — codes: tabular digits, a little air between them
 *   ob-table__muted   — secondary values in grey
 *   ob-table__clip    — long text cut with … (title= the full text)
 *   ob-table__primary — the row's name cell; becomes the card's head on phones
 *   ob-table__actions — buttons; pinned right, on phones next to the card's head
 *
 *   <Table label="Скачивания">
 *     <thead><tr><th>Кто</th><th className="ob-table__num">Когда</th><th className="ob-table__actions" /></tr></thead>
 *     <tbody>
 *       <tr>
 *         <td className="ob-table__primary"><TableTitle title="Имя" sub="Подробности" /></td>
 *         <td className="ob-table__num" data-label="Когда">12.05</td>
 *         <td className="ob-table__actions"><Button size="s" variant="tertiary">Открыть</Button></td>
 *       </tr>
 *     </tbody>
 *   </Table>
 */
export function Table({
  label,
  busy,
  empty,
  className,
  children,
}: {
  /** Accessible name of the table */
  label?: string;
  /** Loading: the rows dim, aria-busy */
  busy?: boolean;
  /** Shown under the header when there are no rows */
  empty?: ReactNode;
  className?: string;
  /** thead + tbody */
  children: ReactNode;
}) {
  return (
    <div
      className={`ob-table-wrap ob-on-white${className ? ` ${className}` : ""}`}
      aria-busy={busy || undefined}
    >
      <table className="ob-table" aria-label={label}>
        {children}
      </table>
      {empty != null && <p className="ob-table__empty">{empty}</p>}
    </div>
  );
}

/** The name cell's content: optional icon / avatar, a bold title and a grey second line */
export function TableTitle({
  start,
  title,
  sub,
}: {
  start?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <div className="ob-table__title">
      {start}
      <div>
        <div className="ob-table__name">{title}</div>
        {sub != null && <div className="ob-table__sub">{sub}</div>}
      </div>
    </div>
  );
}
