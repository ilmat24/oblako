import type { ReactNode } from "react";

/**
 * oblako · EmptyState — what goes where a list or a page has nothing yet.
 * Says what will be here and how to start: an icon, a title, one line, an action.
 *   s — inside a list or a card · m — a whole page or panel
 *
 *   <EmptyState icon={<Icon name="tasks" size={20} />} title="Задач нет"
 *     text="Добавьте первую — она появится здесь." action={<Button size="m">Добавить</Button>} />
 */
export function EmptyState({
  icon,
  title,
  text,
  action,
  size = "m",
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  /** One line: why it is empty or what to do */
  text?: ReactNode;
  /** One Button (secondary or primary) */
  action?: ReactNode;
  size?: "s" | "m";
  className?: string;
}) {
  return (
    <div className={`ob-empty ob-empty--${size}${className ? ` ${className}` : ""}`}>
      {icon != null && (
        <span className="ob-empty__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <p className="ob-empty__title">{title}</p>
      {text != null && <p className="ob-empty__text">{text}</p>}
      {action != null && <div className="ob-empty__action">{action}</div>}
    </div>
  );
}
