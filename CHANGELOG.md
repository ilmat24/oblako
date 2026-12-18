# Версии oblako

Ставить по тегу: `npm install github:ilmat24/oblako#vX.Y.Z`.

## v0.7.0 — 2026-12-19

- Menu: подсказки клавиш (MenuItem shortcut)
- Menu: блок с заголовком MenuSection
- Menu: ряд иконок-выборов MenuIconRow + MenuIconItem
- Иконки: flag, copy, bell
- Ломает: Ничего.

## v0.6.0 — 2026-12-18

- Status — слово про состояние, приоритет, «Новое» (tone: success, warning, danger, info, muted, accent), одна строка до 200 px
- Tag — к чему относится: проект, категория; статичный, ссылка или кнопка, убираемый (onRemove), swatch для цвета проекта
- Badge — теперь только счётчик; статусные виды, accent и tag работают, но устарели: используйте Status и Tag
- Segmented variant="tile": плоский переключатель рядом с Select и кнопками; floating остаётся островком шапки
- PageHeader, Tag: добавлен use client (обработчики нажатий)
- Витрина: разделы Status, Tag, BadgeGroup (эксперимент, не в API)
- Ломает: Toolbar на серой странице теперь выбирает Segmented tile вместо floating: переключатель в Toolbar стал плоским (в Планере — Projects.jsx). floating с размером вне Toolbar не изменился.

## v0.5.1 — 2026-12-18

- PageHeader — верх страницы: хлебные крошки (на телефоне одна ссылка «наверх»), заголовок, описание, действия; size="large" (48) как в Сертификатах; иконка и вкладки в одной колонке с заголовком; оптическое выравнивание по левому краю
- Кнопки «назад» нет намеренно: неоднозначна и дублирует крошки
- Токены --ob-font-size-hero, --ob-letter-spacing-hero
- Витрина: шрифты и прокрутка левой панели
- Ломает: ничего.

## v0.5.0 — 2026-12-18

- Запросы Планера №30, 34–39: List сам держит место под стрелку, только если у соседней строки есть подзадачи (tree больше не нужен)
- Segmented: значение не из опций — плашки нет
- Badge variant="tag" (проект, категория) и variant="plain" (число у заголовка)
- Иконки wake, work, walk, sleep, checklist
- Токен --ob-font-size-display 32 и класс .ob-text-display
- Field variant="subtle": серое поле без рамки, на фокусе обычное
- Ломает: ничего (плоский List без tree теперь без отступа под стрелку — так и задумано).

## v0.4.5 — 2026-12-18

- AvatarButton — кнопка-аккаунт в шапке: плитка L 48 с Avatar 40, trigger у Menu (запрос №33)
- Ломает: ничего.

## v0.4.4 — 2026-12-18

- Лицензия MIT; витрина в demo/
- Ломает: ничего.

## v0.4.3 — 2026-12-18

- Иконка user (человек: ученик, профиль)
- Ломает: ничего.

## v0.4.2 — 2026-12-18

- Кнопка tertiary внутри Field end — серая, без тени; иконка external (открыть снаружи); README: ссылка наружу в поле
- Ломает: ничего.

## v0.4.1 — 2026-12-16

- Оригинал кита — этот репозиторий; команды scripts/release.sh и scripts/install.sh (копия в проект с защитой от ручных правок)
- Ломает: ничего.

## v0.4.0 — 2026-12-16

- `ListItem`: подзадачи. ListItem внутри ListItem — у строки стрелка «свернуть / развернуть» (`expanded`, `defaultExpanded`, `onExpandedChange`, `toggleLabel`). `List tree` выравнивает строки без подзадач.
- `GlassModal`: длинное содержимое листается внутри белой панели, шапка и подвал остаются на месте.
- Ломает: ничего.

## v0.3.0 — 16.12.2026

По запросам планнера (KIT-21, 25, 26).

- **Segmented `iconOnly`** — переключатель одними иконками; `label` у опции остаётся именем для экранного диктора.
- **Badge `status`** — `<Badge status="success|warning|danger|info|muted">`, как написано в README (раньше работал только `variant`).
- **Иконки:** `attach` (вложение), `link` (ссылка), `subtasks` (подзадачи), `expand` / `collapse` (на весь экран и обратно).

Ломает: ничего.

## v0.2.0 — 16.12.2026

- **Toolbar** — шапка над списком: заголовок, счётчик, главное действие, справа фильтры и вид. Сам ставит всему ряду один размер (`size`) и вид под фон (`surface="page" | "white"`).
- **Select `variant="inline"`** — фильтр над списком («Все статусы ▾»): выглядит как плоская кнопка со стрелкой, размеры S/M/L. Внутри Toolbar включается сам.
- **Segmented `floating` с размером** — `size` теперь работает и у floating (S 32 / M 40). Без `size` — как раньше, L 48.
- Button / IconButton / Segmented / Select внутри Toolbar берут размер ряда. Объёмная кнопка (primary / secondary) на сером фоне в Toolbar — предупреждение в консоли при разработке.
- README: таблица «Где лежит → что брать» (серый фон / белый контейнер) и правило «один ряд — один размер».

Ломает: ничего. Select получил свой `size` ("s" | "m" | "l") вместо числового HTML-атрибута `size` (он у выпадающего списка не использовался).

## v0.1.0 — 15.12.2026

Первая версия в отдельном репозитории.

- Токены `--ob-*`: цвета, текст, радиусы, тени, размеры S/M/L, отступы (+ `--ob-space-2-5`), движение, слои, фокус.
- Компоненты: AppHeader, Brand, Button, IconButton, Field / Fields / FieldGroup (+ слоты `start` / `end`), Select, Textarea, Search, Checkbox, Segmented, Tabs, Badge (+ `status`), Card, EmptyState, Progress, Tooltip, ToastProvider + useToast, DateField, DateRange, Calendar, TimeField, Popover, Menu (+ `keepOpen`, `linkAs`), List + ListItem, Table + TableTitle, Avatar, GlassModal, ConfirmDialog.
- Иконки `<Icon>` (Phosphor Regular, 16 / 20).
- README: подключение, «Нужно → Бери», «Как выбрать», кнопки, иконки, текст, цвета, шапка, логотип, даты, фокус, движение, правила кита.

Ломает: ничего (первая версия).
