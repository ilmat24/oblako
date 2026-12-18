import {
  AppHeader,
  Avatar,
  AvatarButton,
  PageHeader,
  Status,
  STATUS_TONES,
  Tag,
  Badge,
  BADGE_STATUSES,
  BADGE_VARIANTS,
  Brand,
  Button,
  BUTTON_VARIANTS,
  buttonClass,
  type ButtonSize,
  type ButtonVariant,
  Card,
  Checkbox,
  DATE_MESSAGES_RU,
  DateField,
  type DateMessages,
  DateRange,
  type DateRangeValue,
  EmptyState,
  Field,
  Fields,
  GlassIcons,
  GlassModal,
  Icon,
  IconButton,
  List,
  ListItem,
  Menu,
  MenuIconItem,
  MenuIconRow,
  MenuItem,
  MenuSection,
  MenuSeparator,
  presetRange,
  Progress,
  Search,
  Segmented as ObSegmented,
  Select,
  Table,
  TableTitle,
  Tabs,
  TimeField,
  ToastProvider,
  toDateString,
  Toolbar,
  type ToolbarSize,
  Tooltip,
  useToast,
} from "oblako";
import {
  type CSSProperties,
  Fragment,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

// experiment, not in the kit's public API yet
import { BadgeGroup } from "../../components/BadgeGroup";
import "../../components/badge-group.css";
import { Chips, KindIcon, TrashIcon } from "./site";
import { ChevronIcon, GlobeIcon, Segmented } from "./site";
import { logoImg } from "./site";
import { CERT_HEIGHT, CERT_WIDTH, Certificate } from "./site";
import { FormsStory } from "./FormsStory";
import { CallGestureIcon, MegaphoneIcon, QuestionIcon, SlackIcon } from "./site";
import { type GiftStyleId, sampleGift } from "./site";
import { IconsStory } from "./IconsStory";
import { CapIcon, GiftIcon } from "./site";
import { OverlaysStory } from "./OverlaysStory";

/**
 * oblako demo — the kit: one playground per component.
 * Local only, for trying looks before they go into the app.
 * Buttons are the project's real ones (same classes and parents), not copies.
 */
type Content = "certificate" | "form" | "message";
type Footer = "none" | "meta" | "buttons";

const DESIGNS: GiftStyleId[] = ["newyear", "pixel", "window", "stickers", "rocket"];

type Story =
  | "compare"
  | "icons"
  | "button"
  | "iconbutton"
  | "field"
  | "date"
  | "search"
  | "checkbox"
  | "segmented"
  | "tabs"
  | "badge"
  | "status"
  | "tag"
  | "list"
  | "table"
  | "card"
  | "toolbar"
  | "feedback"
  | "modal"
  | "inventory"
  | "header"
  | "logo"
  | "overlays"
  | "menu"
  | "forms";

const STORIES: { group: string; items: { id: Story; name: string }[] }[] = [
  {
    group: "Раскладка",
    items: [
      { id: "header", name: "Шапка и навигация" },
      { id: "logo", name: "Логотип" },
    ],
  },
  {
    group: "Компоненты",
    items: [
      { id: "icons", name: "Иконки" },
      { id: "button", name: "Button" },
      { id: "iconbutton", name: "IconButton" },
      { id: "field", name: "Field" },
      { id: "date", name: "DateField · DateRange" },
      { id: "search", name: "Search" },
      { id: "checkbox", name: "Checkbox" },
      { id: "segmented", name: "Segmented" },
      { id: "tabs", name: "Tabs" },
      { id: "pageheader", name: "PageHeader" },
      { id: "badge", name: "Badge (счётчик)" },
      { id: "status", name: "Status" },
      { id: "tag", name: "Tag" },
      { id: "list", name: "List · ListItem" },
      { id: "table", name: "Table" },
      { id: "card", name: "Card · EmptyState · Progress" },
      { id: "toolbar", name: "Toolbar" },
      { id: "feedback", name: "Tooltip · Toast" },
      { id: "modal", name: "Glass modal" },
      { id: "menu", name: "Menu" },
      { id: "overlays", name: "Menu · Popover · Avatar · Confirm" },
      { id: "forms", name: "Select · Textarea · S · иконки" },
    ],
  },
  { group: "Как есть сейчас", items: [{ id: "inventory", name: "Весь кит" }] },
];

function readStory(): Story {
  const id = window.location.hash.slice(1);
  return STORIES.some((g) => g.items.some((i) => i.id === id))
    ? (id as Story)
    : "button";
}

/** The oblako logo: a soft cloud. */
function CloudLogo() {
  return (
    <svg className="ob__cloud" viewBox="0 0 40 28" aria-hidden="true">
      <defs>
        <linearGradient id="ob-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6f5ea" />
        </linearGradient>
        <linearGradient id="ob-cloud-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#68e0b8" />
          <stop offset="1" stopColor="#7cc4f5" />
        </linearGradient>
      </defs>
      <path
        d="M11 25.5h19.5a7 7 0 0 0 .9-13.94A9.5 9.5 0 0 0 13.2 9.1 7.6 7.6 0 0 0 11 25.5Z"
        fill="url(#ob-cloud)"
        stroke="url(#ob-cloud-edge)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 15.2a5.2 5.2 0 0 1 4.6-3.1"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".9"
      />
    </svg>
  );
}

export default function Kit() {
  const [story, setStory] = useState<Story>(readStory);
  // ?embed=cert|vacation — only the header, for the phone/tablet frames on «Шапка»
  const [embed] = useState(() =>
    new URLSearchParams(window.location.search).get("embed"),
  );

  useEffect(() => {
    const onHash = () => setStory(readStory());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  if (embed === "cert" || embed === "vacation")
    return (
      <div className="kit-embed">
        <DemoHeader product={embed} />
      </div>
    );

  return (
    <div className="ob">
      <aside className="ob__side">
        <div className="ob__brand">
          <CloudLogo />
          <div>
            <b>oblako</b>
            <span>UI-кит</span>
          </div>
        </div>
        {STORIES.map((g) => (
          <nav key={g.group} className="ob__nav" aria-label={g.group}>
            <span>{g.group}</span>
            {g.items.map((i) => (
              <a
                key={i.id}
                href={`#${i.id}`}
                aria-current={story === i.id ? "page" : undefined}
              >
                {i.name}
              </a>
            ))}
          </nav>
        ))}
      </aside>
      <main className="ob__main kit">
        {story === "header" && <HeaderStory />}
        {story === "logo" && <LogoStory />}
        {story === "icons" && <IconsStory />}
        {story === "button" && <ButtonStory />}
        {story === "iconbutton" && <IconButtonStory />}
        {story === "field" && <FieldStory />}
        {story === "date" && <DateStory />}
        {story === "search" && <SearchStory />}
        {story === "checkbox" && <CheckboxStory />}
        {story === "segmented" && <SegmentedStory />}
        {story === "tabs" && <TabsStory />}
        {story === "pageheader" && <PageHeaderStory />}
        {story === "badge" && <BadgeStory />}
        {story === "status" && <StatusStory />}
        {story === "tag" && <TagStory />}
        {story === "list" && <ListStory />}
        {story === "table" && <TableStory />}
        {story === "card" && <CardStory />}
        {story === "toolbar" && <ToolbarStory />}
        {story === "feedback" && <FeedbackStory />}
        {story === "modal" && <ModalStory />}
        {story === "menu" && <MenuStory />}
        {story === "overlays" && <OverlaysStory />}
        {story === "forms" && <FormsStory />}
        {story === "inventory" && (
          <>
            <header className="kit__head">
              <h1>Весь кит</h1>
              <p>
                Всё, что есть в конструкторе и статистике, по группам дизайн-системы:
                токены → кнопки → поля → выбор → данные → обратная связь → окна → аудит.
                Настоящие классы и живые куски страниц, ничего не перерисовано.
              </p>
            </header>
            <Inventory />
          </>
        )}
      </main>
    </div>
  );
}

/* ---------- Было → стало: the real pages side by side ----------
 * Both frames load the live page. The right one gets the proposed CSS injected,
 * so the site itself never changes until a decision is accepted and ported.
 */

/** A crop of a live page: `focus` is centred in a `w`×`h` window (page px). */
type Scene = {
  name: string;
  page: string;
  action?: "dialog";
  /** Clicked one after another before the crop (open a menu, a panel, a tab) */
  clicks?: string[];
  /** Wait for this before setting up (default: a table row on the stats page) */
  ready?: string;
  /** Put the focus near the top of the crop (for popovers that open downwards) */
  top?: boolean;
  /** Extra wait after the clicks (data that loads on click) */
  delay?: number;
  focus: string;
  w: number;
  h: number;
};

interface Change {
  id: string;
  title: string;
  why: string;
  scenes: Scene[];
  options: { id: string; label: string; css: string }[];
  /** What was decided; the picked option is the first one */
  verdict?: string;
}

const CHANGES: Change[] = [
  {
    id: "csv-flat",
    title: "«CSV» в строке фильтров → плоская tertiary",
    why: "Правило «Где какую»: на сером фоне страницы только плоские кнопки, объёмную рядом с плоской «Сбросить» не ставим. В шторке фильтров на телефоне (белая) CSV остаётся secondary.",
    scenes: [
      {
        name: "Строка фильтров",
        page: "",
        // a period picked, so «Сбросить» shows next to CSV
        clicks: [".stats__filters-rest .stats__chips button:nth-of-type(2)"],
        delay: 800,
        focus: ".stats__filters-rest .stats__csv",
        w: 640,
        h: 120,
      },
    ],
    options: [
      {
        id: "tertiary",
        label: "tertiary L",
        css: `.stats__filters .stats__csv { border: 0; background: var(--ob-bg-surface); color: var(--ob-text); padding-bottom: 0; box-shadow: none; }
@media (hover: hover) and (pointer: fine) { .stats__filters .stats__csv:hover { background: var(--ob-bg-surface); box-shadow: var(--ob-shadow-md); } }
.stats__filters .stats__csv:active { margin-top: 0; height: var(--h); transform: scale(0.97); }`,
      },
    ],
  },
];

const DARK_FILTER: Change = {
  id: "filter-dark",
  title: "Активный фильтр колонки — тёмный, «Сбросить» — серый",
  why: "Зелёный оставляем главным кнопкам и отметкам (чекбокс, переключатель). Выбранный фильтр — тёмный текст и тёмный счётчик, как у счётчиков типа. «Сбросить» — серый, тёмнеет при наведении.",
  scenes: [
    {
      name: "Фильтр колонки",
      page: "",
      clicks: [
        ".col-filter__btn",
        ".col-filter__list li:nth-child(1) .ob-check",
        ".col-filter__list li:nth-child(3) .ob-check",
      ],
      top: true,
      focus: ".col-filter",
      w: 560,
      h: 420,
    },
  ],
  options: [
    {
      id: "dark",
      label: "Тёмный",
      css: `.col-filter__btn.is-active { color: var(--gkit-neutral-900); }
.col-filter__count { background: var(--gkit-neutral-900); }
.col-filter__clear { color: var(--gkit-neutral-500); font-weight: 600; transition: color 120ms ease; }
@media (hover: hover) and (pointer: fine) { .col-filter__clear:hover { color: var(--gkit-neutral-900); } }`,
    },
  ],
};
CHANGES.push(DARK_FILTER);

function CompareStory() {
  const [picked, setPicked] = useState<Record<string, string>>(() =>
    Object.fromEntries(CHANGES.map((c) => [c.id, c.options[0].id])),
  );

  return (
    <>
      <header className="kit__head">
        <h1>Было → стало</h1>
        <p>
          Слева — сайт как сейчас, справа — тот же сайт с предложенной правкой. Обе
          страницы живые: можно наводить и нажимать. На настоящем сайте ничего не
          меняется. Здесь только то, что ждёт решения: принятое уже на сайте.
        </p>
      </header>
      {CHANGES.map((c) => {
        const option = c.options.find((o) => o.id === picked[c.id]) ?? c.options[0];
        return (
          <section key={c.id} className="kit__card ob-change">
            <div className="kit__card-head">
              <h2>{c.title}</h2>
              <span className={`ob-verdict${c.verdict ? " is-done" : ""}`}>
                {c.verdict ?? "Ждёт решения"}
              </span>
            </div>
            <p className="ob-change__why">{c.why}</p>
            {c.options.length > 1 && (
              <div className="admin ob-change__options">
                <Chips
                  label="Вариант"
                  value={option.id}
                  options={c.options.map((o) => [o.id, o.label])}
                  onChange={(v) => setPicked((p) => ({ ...p, [c.id]: v }))}
                />
              </div>
            )}
            {c.scenes.map((sc) => (
              <div key={sc.name} className="ob-compare">
                <LiveFrame label={`Было · ${sc.name}`} scene={sc} />
                <LiveFrame label={`Стало · ${sc.name}`} scene={sc} css={option.css} />
              </div>
            ))}
          </section>
        );
      })}
    </>
  );
}

const FRAME_W = 1280;
const FRAME_H = 900;

/** A live page in an iframe, zoomed to one spot; optional CSS is injected into it. */
function LiveFrame({
  label,
  scene,
  css,
}: {
  label: string;
  scene: Scene;
  css?: string;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / scene.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [scene.w]);

  // Keep the injected style in step with the chosen option
  useEffect(() => {
    const doc = ref.current?.contentDocument;
    if (!spot || !doc) return;
    let style = doc.getElementById("oblako-proposal");
    if (!css) return style?.remove();
    if (!style) {
      style = doc.createElement("style");
      style.id = "oblako-proposal";
      doc.head.appendChild(style);
    }
    style.textContent = css;
  }, [css, spot]);

  const onLoad = () => {
    const win = ref.current?.contentWindow;
    if (!win) return;
    // Wait for the page's data, then set the scene up the same way in both frames
    const ready = () => {
      const doc = win.document;
      const hide = doc.createElement("style");
      hide.textContent = "nextjs-portal{display:none!important}";
      doc.head.appendChild(hide);
      const clicks = scene.action === "dialog" ? [".stats__del"] : (scene.clicks ?? []);
      clicks.forEach((sel, i) =>
        setTimeout(() => doc.querySelector<HTMLElement>(sel)?.click(), i * 300),
      );
      // Find the focus once it is there (popovers and the share bar appear late)
      const place = (tries: number) => {
        const el = doc.querySelector<HTMLElement>(scene.focus);
        if (!el && tries < 25) return setTimeout(() => place(tries + 1), 200);
        // Just appeared: let its entrance animation settle before measuring
        if (el && tries > 0 && tries < 100) return setTimeout(() => place(100), 700);
        // Same focus in both frames: no ring left over from the scene setup
        (doc.activeElement as HTMLElement | null)?.blur();
        if (!el) return setSpot({ x: 0, y: 0 });
        // scrollIntoView also scrolls the cropping box and the kit page: put both back
        const kitX = window.scrollX;
        const kitY = window.scrollY;
        el.scrollIntoView({
          behavior: "instant",
          block: scene.top ? "start" : "center",
          inline: "center",
        });
        if (box.current) box.current.scrollTop = box.current.scrollLeft = 0;
        window.scrollTo({ left: kitX, top: kitY, behavior: "instant" });
        const r = el.getBoundingClientRect();
        const x = Math.min(
          Math.max(r.left + r.width / 2 - scene.w / 2, 0),
          FRAME_W - scene.w,
        );
        const y = Math.min(
          Math.max(scene.top ? r.top - 16 : r.top + r.height / 2 - scene.h / 2, 0),
          FRAME_H - scene.h,
        );
        setSpot({ x, y });
      };
      setTimeout(() => place(0), 400 + clicks.length * 300 + (scene.delay ?? 0));
    };
    const wait = (tries: number) =>
      win.document.querySelector(scene.ready ?? ".stats__open") || tries > 40
        ? ready()
        : setTimeout(() => wait(tries + 1), 100);
    wait(0);
  };

  // Live pieces of the host site are not part of the public demo
  if (!scene.page)
    return (
      <figure className="ob-frame">
        <figcaption>{label}</figcaption>
        <p className="ob-frame__off">Живой кусок сайта — только на сайте.</p>
      </figure>
    );

  return (
    <figure className="ob-frame">
      <figcaption>{label}</figcaption>
      <div ref={box} className="ob-frame__box" style={{ height: scene.h * scale }}>
        <iframe
          ref={ref}
          src={scene.page}
          title={label}
          onLoad={onLoad}
          style={{
            width: FRAME_W,
            height: FRAME_H,
            opacity: spot ? 1 : 0,
            transform: `scale(${scale}) translate(${-(spot?.x ?? 0)}px, ${-(spot?.y ?? 0)}px)`,
          }}
        />
      </div>
    </figure>
  );
}

/* ---------- Doc page, Taiga-style: title, tabs, sections with demo boxes, «On this page» ---------- */

type DemoTab = "preview" | "code" | "styles";

/** One example: a preview box with Превью / Код / Стили tabs. */
function Demo({
  children,
  code,
  tokens,
  white,
}: {
  children: ReactNode;
  code: string;
  tokens: string[];
  white?: boolean;
}) {
  const [tab, setTab] = useState<DemoTab>("preview");
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };
  return (
    <div className="doc-demo">
      <div className="doc-demo__bar" role="tablist">
        {(
          [
            ["preview", "Превью"],
            ["code", "Код"],
            ["styles", "Стили"],
          ] as const
        ).map(([id, name]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className="doc-demo__tab"
            onClick={() => setTab(id)}
          >
            {name}
          </button>
        ))}
        <button type="button" className="doc-demo__copy" onClick={copy}>
          {copied ? "Скопировано" : "Копировать код"}
        </button>
      </div>
      {tab === "preview" && (
        <div
          className={`doc-demo__body${white ? " doc-demo__body--white ob-on-white" : ""}`}
        >
          {children}
        </div>
      )}
      {tab === "code" && <pre className="doc-demo__code">{code}</pre>}
      {tab === "styles" && (
        <ul className="doc-demo__tokens">
          {tokens.map((t) => (
            <li key={t}>
              {/color|bg|text|border|focus|ledge/.test(t) && (
                <i style={{ background: `var(${t})` }} />
              )}
              <code>{t}</code>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DocSection({
  id,
  title,
  about,
  children,
}: {
  id: string;
  title: string;
  about?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="doc-section">
      <h2>{title}</h2>
      {about && <p>{about}</p>}
      {children}
    </section>
  );
}

/** Right column: section list that follows the scroll. */
function OnThisPage({ items, also }: { items: [string, string][]; also?: ReactNode }) {
  const [active, setActive] = useState(items[0]?.[0]);
  useEffect(() => {
    const els = items
      .map(([id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <aside className="doc-toc">
      <b>На этой странице</b>
      <nav>
        {items.map(([id, name]) => (
          <a
            key={id}
            href={`#${window.location.hash.slice(1)}`}
            aria-current={active === id ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {name}
          </a>
        ))}
      </nav>
      {also && (
        <>
          <b>См. также</b>
          <div className="doc-toc__also">{also}</div>
        </>
      )}
    </aside>
  );
}

/** Taiga-style component page: title, Примеры / API tabs, sections, «На этой странице». */
function DocPage({
  name,
  status,
  lead,
  examples,
  api,
  examplesToc,
  apiToc,
  also,
}: {
  name: string;
  status: string;
  lead: ReactNode;
  examples: ReactNode;
  api: ReactNode;
  examplesToc: [string, string][];
  apiToc: [string, string][];
  also?: [string, string][];
}) {
  const [tab, setTab] = useState<"examples" | "api">("examples");
  return (
    <div className="doc">
      <div className="doc__main">
        <header className="doc__head">
          <h1>
            {name} <span className="doc__badge">oblako</span>
            <span className="doc__ver">{status}</span>
          </h1>
          <div className="doc__tabs" role="tablist">
            {(
              [
                ["examples", "Примеры"],
                ["api", "API"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="doc__lead">{lead}</p>
        </header>
        {tab === "examples" ? examples : api}
      </div>
      <OnThisPage
        key={tab}
        items={tab === "examples" ? examplesToc : apiToc}
        also={
          also &&
          also.map(([id, label], i) => (
            <Fragment key={id}>
              {i > 0 && ", "}
              <a href={`#${id}`}>{label}</a>
            </Fragment>
          ))
        }
      />
    </div>
  );
}

/** API table: name, type, default, what it does. */
function PropsTable({ rows }: { rows: [string, string, string, string][] }) {
  return (
    <table className="doc-table">
      <thead>
        <tr>
          <th>Свойство</th>
          <th>Тип</th>
          <th>По умолчанию</th>
          <th>Описание</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([n, type, def, about]) => (
          <tr key={n}>
            <td>
              <code>{n}</code>
            </td>
            <td>
              <code className="doc-type">{type}</code>
            </td>
            <td>
              <code>{def}</code>
            </td>
            <td>{about}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------- Button page ---------- */

const ICONS = {
  none: undefined,
  slack: <SlackIcon />,
  download: GlassIcons.download,
} as const;

const SIZE_PX: Record<ButtonSize, number> = { l: 48, m: 40, s: 32 };
const RADIUS: Record<ButtonVariant, Record<ButtonSize, number>> = {
  primary: { l: 12, m: 10, s: 8 },
  secondary: { l: 12, m: 10, s: 8 },
  tertiary: { l: 14, m: 14, s: 10 },
  danger: { l: 14, m: 14, s: 10 },
};

const VARIANT_ABOUT: Record<ButtonVariant, string> = {
  primary: "главное действие, одно на экран",
  secondary: "второе действие рядом с главным",
  tertiary: "назад, сбросить, отмена, открыть",
  danger: "то, что нельзя отменить",
};

const BUTTON_SECTIONS: [string, string][] = [
  ["sizes", "Размеры"],
  ["appearance", "Вид"],
  ["icons", "С иконкой"],
  ["white", "На белом фоне"],
  ["disabled", "Неактивная"],
  ["playground", "Песочница"],
  ["where", "Где какую"],
  ["mapping", "Что чем станет"],
];

/** «Где какую»: when a button is 3D (primary/secondary) and when it's flat (tertiary/danger) */
const BUTTON_WHERE: [string, string, string][] = [
  [
    "Сделать дело: получить результат",
    "primary, secondary — объёмные",
    "Скачать PDF / JPG, CSV, Написать в Slack, Показать N результатов",
  ],
  [
    "Перейти или помочь",
    "tertiary — плоская",
    "Статистика, Назад, Сбросить, листание, Открыть, Отмена",
  ],
  ["Удалить, необратимо", "danger — плоская", "Удалить в окне подтверждения"],
];

const BUTTON_PROPS: [string, string, string, string][] = [
  [
    "variant",
    '"primary" | "secondary" | "tertiary" | "danger"',
    '"primary"',
    "Важность действия. Вид следует из неё.",
  ],
  ["size", '"l" | "m" | "s"', '"l"', "Высота 48 / 40 / 32."],
  ["icon", "ReactNode", "—", "Иконка слева от текста, 1.125em."],
  ["children", "ReactNode", "—", "Текст кнопки. Обязателен, даже рядом с иконкой."],
  ["disabled", "boolean", "false", "Прозрачность 0.6, курсор not-allowed."],
  ["…rest", "ButtonHTMLAttributes", "—", "onClick, type, aria-* — уходят на <button>."],
];

function ButtonStory() {
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("l");
  const [icon, setIcon] = useState<keyof typeof ICONS>("none");
  const [disabled, setDisabled] = useState("нет");
  const [surface, setSurface] = useState("серый");
  const [label, setLabel] = useState("Скачать PDF");

  const playCode = `<Button variant="${variant}" size="${size}"${icon !== "none" ? ` icon={<${icon === "slack" ? "SlackIcon" : "DownloadIcon"} />}` : ""}${disabled === "да" ? " disabled" : ""}>\n  ${label}\n</Button>`;

  return (
    <DocPage
      name="Button"
      status="v0.1 · черновик"
      lead={
        <>
          Кнопка для любого действия. Вид выбирается по важности действия, а не по
          вкусу: главное — <code>primary</code>, второе рядом — <code>secondary</code>,
          служебное — <code>tertiary</code>, необратимое — <code>danger</code>. Пока
          живёт только в ките, на сайте ничего не меняется.
        </>
      }
      examplesToc={BUTTON_SECTIONS}
      apiToc={[
        ["props", "Свойства"],
        ["import", "Подключение"],
        ["states", "Состояния"],
      ]}
      also={[
        ["iconbutton", "IconButton"],
        ["modal", "Glass modal"],
      ]}
      examples={
        <>
          <DocSection
            id="sizes"
            title="Размеры"
            about="Три высоты. L — для главных действий страницы, M — в панелях и окнах, S — в строках таблицы."
          >
            <Demo
              code={`<Button size="l">Large</Button>\n<Button size="m">Medium</Button>\n<Button size="s">Small</Button>`}
              tokens={[
                "--ob-bg-accent",
                "--ob-text-on-accent",
                "--ob-ledge-on-accent",
                "--ob-font-weight-semibold",
              ]}
            >
              {(["l", "m", "s"] as const).map((sz) => (
                <Button key={sz} size={sz}>
                  {sz === "l" ? "Large" : sz === "m" ? "Medium" : "Small"}
                </Button>
              ))}
            </Demo>
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Размер</th>
                  <th>Высота</th>
                  <th>Шрифт</th>
                  <th>Отступ</th>
                  <th>Радиус 3D / плоская</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>l</code>
                  </td>
                  <td>48</td>
                  <td>16</td>
                  <td>20</td>
                  <td>12 / 14</td>
                </tr>
                <tr>
                  <td>
                    <code>m</code>
                  </td>
                  <td>40</td>
                  <td>14</td>
                  <td>16</td>
                  <td>10 / 14</td>
                </tr>
                <tr>
                  <td>
                    <code>s</code>
                  </td>
                  <td>32</td>
                  <td>13</td>
                  <td>14</td>
                  <td>8 / 10</td>
                </tr>
              </tbody>
            </table>
          </DocSection>

          <DocSection
            id="appearance"
            title="Вид"
            about="primary и secondary — объёмные, с полкой снизу, при нажатии опускаются. tertiary и danger — плоские плитки, при нажатии чуть сжимаются."
          >
            <Demo
              code={BUTTON_VARIANTS.map(
                (v) =>
                  `<Button variant="${v}">${v === "danger" ? "Удалить" : "Кнопка"}</Button>`,
              ).join("\n")}
              tokens={[
                "--ob-bg-accent",
                "--ob-bg-accent-strong",
                "--ob-bg-surface",
                "--ob-border",
                "--ob-text-secondary",
                "--ob-text",
                "--ob-shadow-md",
                "--ob-bg-danger",
                "--ob-bg-danger-strong",
              ]}
            >
              {BUTTON_VARIANTS.map((v) => (
                <Button key={v} variant={v}>
                  {v === "danger" ? "Удалить" : v[0].toUpperCase() + v.slice(1)}
                </Button>
              ))}
            </Demo>
            <ul className="doc-list">
              {BUTTON_VARIANTS.map((v) => (
                <li key={v}>
                  <code>{v}</code> — {VARIANT_ABOUT[v]}
                </li>
              ))}
            </ul>
          </DocSection>

          <DocSection
            id="icons"
            title="С иконкой"
            about="Иконка слева, размер 1.125em — растёт вместе с кнопкой. Текст оставляем всегда."
          >
            <Demo
              code={`<Button variant="secondary" size="m" icon={<SlackIcon />}>\n  Написать в Slack\n</Button>\n<Button icon={<DownloadIcon />}>Скачать PDF</Button>`}
              tokens={["--ob-text-secondary", "--ob-border"]}
            >
              <Button variant="secondary" size="m" icon={<SlackIcon />}>
                Написать в Slack
              </Button>
              <Button icon={GlassIcons.download}>Скачать PDF</Button>
            </Demo>
          </DocSection>

          <DocSection
            id="white"
            title="На белом фоне"
            about={
              <>
                В окне или таблице белая плитка tertiary пропала бы — внутри{" "}
                <code>.ob-on-white</code> она становится серой.
              </>
            }
          >
            <Demo
              white
              code={`<div className="ob-on-white">\n  <Button variant="tertiary" size="m">Отмена</Button>\n  <Button variant="danger" size="m">Удалить</Button>\n</div>`}
              tokens={["--ob-bg-muted", "--ob-bg-muted-hover", "--ob-bg-danger"]}
            >
              <Button variant="tertiary" size="m">
                Отмена
              </Button>
              <Button variant="danger" size="m">
                Удалить
              </Button>
            </Demo>
          </DocSection>

          <DocSection
            id="disabled"
            title="Неактивная"
            about="Прозрачность 0.6, без наведения и нажатия."
          >
            <Demo
              code={BUTTON_VARIANTS.map(
                (v) => `<Button variant="${v}" disabled>…</Button>`,
              ).join("\n")}
              tokens={["--ob-bg-accent", "--ob-bg-surface", "--ob-bg-danger"]}
            >
              {BUTTON_VARIANTS.map((v) => (
                <Button key={v} variant={v} disabled>
                  {v === "danger" ? "Удалить" : "Кнопка"}
                </Button>
              ))}
            </Demo>
          </DocSection>

          <DocSection
            id="playground"
            title="Песочница"
            about="Собери любую кнопку — код обновится сам."
          >
            <div className="doc-play">
              <form
                className="kit__controls admin"
                onSubmit={(e) => e.preventDefault()}
              >
                <label>
                  Текст
                  <input value={label} onChange={(e) => setLabel(e.target.value)} />
                </label>
                <Choice
                  label="Вариант"
                  value={variant}
                  options={BUTTON_VARIANTS}
                  onChange={setVariant}
                />
                <Choice
                  label="Размер"
                  value={size}
                  options={["l", "m", "s"]}
                  onChange={setSize}
                />
                <Choice
                  label="Иконка"
                  value={icon}
                  options={["none", "slack", "download"]}
                  onChange={setIcon}
                />
                <Choice
                  label="Disabled"
                  value={disabled}
                  options={["нет", "да"]}
                  onChange={setDisabled}
                />
                <Choice
                  label="Фон"
                  value={surface}
                  options={["серый", "белый"]}
                  onChange={setSurface}
                />
              </form>
              <Demo
                white={surface === "белый"}
                code={playCode}
                tokens={[
                  "--ob-bg-accent",
                  "--ob-bg-surface",
                  "--ob-bg-muted",
                  "--ob-bg-danger",
                  "--ob-focus-ring",
                ]}
              >
                <Button
                  variant={variant}
                  size={size}
                  icon={ICONS[icon]}
                  disabled={disabled === "да"}
                >
                  {label}
                </Button>
                <span className="doc-demo__note">
                  {SIZE_PX[size]}px · радиус {RADIUS[variant][size]}
                </span>
              </Demo>
            </div>
          </DocSection>

          <DocSection
            id="where"
            title="Где какую"
            about="Вид кнопки говорит, что она делает. Объёмная — главное дело экрана, плоская — переход или помощь."
          >
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Кнопка нужна, чтобы</th>
                  <th>Бери</th>
                  <th>На сайте</th>
                </tr>
              </thead>
              <tbody>
                {BUTTON_WHERE.map(([why, take, site]) => (
                  <tr key={why}>
                    <td>{why}</td>
                    <td>{take}</td>
                    <td>{site}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ol className="doc-list">
              <li>
                <b>Primary — одна на панель.</b> Второе по важности дело — secondary.
              </li>
              <li>
                <b>Объёмные и плоские в одном ряду не смешиваем.</b> Вместе: primary +
                secondary, или tertiary + danger.
              </li>
              <li>
                <b>Объёмные — только внутри белого контейнера</b>: панель, окно, меню.
                На сером фоне страницы — только плоские.
              </li>
              <li>
                <b>В шапке</b> — только tertiary L и иконки-плитки.
              </li>
            </ol>
            <div className="doc-dodont">
              <figure className="doc-dodont__item">
                <div className="doc-dodont__stage">
                  <div className="doc-dodont__panel ob-on-white">
                    <Button variant="primary">Скачать PDF</Button>
                    <Button variant="secondary">Скачать JPG</Button>
                  </div>
                  <div className="doc-dodont__row">
                    <Button variant="tertiary">Сбросить</Button>
                    <Button variant="tertiary">Дальше →</Button>
                  </div>
                </div>
                <figcaption className="is-do">
                  Можно: объёмные вместе в белой панели, на сером — плоские
                </figcaption>
              </figure>
              <figure className="doc-dodont__item">
                <div className="doc-dodont__stage">
                  <div className="doc-dodont__row">
                    <Button variant="tertiary">Сбросить</Button>
                    <Button variant="secondary">CSV</Button>
                  </div>
                  <div className="doc-dodont__row">
                    <Button variant="primary">Скачать</Button>
                    <Button variant="primary">Сохранить</Button>
                  </div>
                </div>
                <figcaption className="is-dont">
                  Нельзя: объёмная рядом с плоской на сером; две primary
                </figcaption>
              </figure>
            </div>
          </DocSection>

          <DocSection
            id="mapping"
            title="Что чем станет"
            about="Какие кнопки сайта заменит Button. Решения — в «Было → стало»."
          >
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Сейчас</th>
                  <th>Где</th>
                  <th>Будет</th>
                  <th>Что изменится</th>
                </tr>
              </thead>
              <tbody>
                {MAPPING.map((m) => (
                  <tr key={m.now}>
                    <td>
                      <code>{m.now}</code>
                    </td>
                    <td>{m.where}</td>
                    <td>
                      <code>{m.next}</code>
                    </td>
                    <td>{m.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="props" title="Свойства">
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Свойство</th>
                  <th>Тип</th>
                  <th>По умолчанию</th>
                  <th>Описание</th>
                </tr>
              </thead>
              <tbody>
                {BUTTON_PROPS.map(([name, type, def, about]) => (
                  <tr key={name}>
                    <td>
                      <code>{name}</code>
                    </td>
                    <td>
                      <code className="doc-type">{type}</code>
                    </td>
                    <td>
                      <code>{def}</code>
                    </td>
                    <td>{about}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DocSection>
          <DocSection id="import" title="Подключение">
            <pre className="doc-demo__code doc-demo__code--alone">{`import "…/oblako/oblako.css"; // один раз в корне\nimport { Button } from "…/oblako";`}</pre>
          </DocSection>
          <DocSection id="states" title="Состояния">
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Состояние</th>
                  <th>primary / secondary</th>
                  <th>tertiary / danger</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Наведение</td>
                  <td>фон темнее</td>
                  <td>тень md / фон темнее</td>
                </tr>
                <tr>
                  <td>Нажатие</td>
                  <td>опускается на полку</td>
                  <td>scale 0.97</td>
                </tr>
                <tr>
                  <td>Фокус</td>
                  <td colSpan={2}>
                    кольцо 2px <code>--ob-focus-ring</code>, отступ 2px
                  </td>
                </tr>
                <tr>
                  <td>Неактивная</td>
                  <td colSpan={2}>прозрачность 0.6</td>
                </tr>
                <tr>
                  <td>Меньше движения</td>
                  <td colSpan={2}>без сжатия при нажатии</td>
                </tr>
              </tbody>
            </table>
          </DocSection>
        </>
      }
    />
  );
}

const MAPPING = [
  {
    now: "btn btn--primary",
    where: "Скачать PDF",
    next: "primary · L",
    change: "ничего",
  },
  {
    now: "btn btn--secondary",
    where: "Скачать JPG",
    next: "secondary · L",
    change: "ничего",
  },
  {
    now: "slack-btn",
    where: "Написать в Slack",
    next: "secondary · M + иконка",
    change: "ничего",
  },
  {
    now: "slack-btn stats__csv",
    where: "Скачать CSV",
    next: "secondary · M",
    change: "ничего",
  },
  {
    now: "text-btn (44)",
    where: "Назад в конструктор, листать таблицу",
    next: "tertiary · L",
    change: "44 → 48",
  },
  {
    now: "text-btn (40)",
    where: "Сбросить фильтры",
    next: "tertiary · M",
    change: "ничего",
  },
  {
    now: "text-btn в окне",
    where: "Отмена удаления",
    next: "tertiary · M или L",
    change: "44 → 40 или 48",
  },
  {
    now: "stats__confirm-remove",
    where: "Удалить",
    next: "danger · M или L",
    change: "44 → 40 или 48",
  },
  {
    now: "stats__open",
    where: "Открыть (строка таблицы)",
    next: "tertiary · S  или  secondary · S",
    change: "серая плитка / с полкой",
  },
];

/* ---------- Inventory: what exists today, grouped by component ----------
 * Nothing here restyles anything: every sample is the real class inside its real parent.
 * Sizes are measured on the host site (11.12.2026).
 */

const X_ICON = (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M3.5 3.5l9 9M12.5 3.5l-9 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const FILTER_CHEVRON = (
  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
    <path
      d="M2 3.5 5 6.5 8 3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SEARCH_ICON = (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="m13 13 3.5 3.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

// oblako semantic colours (oblako/tokens.css). Components use only these.
const COLORS: { group: string; items: [string, string][] }[] = [
  {
    group: "Текст",
    items: [
      ["text", "основной текст, заголовки"],
      ["text-secondary", "пункты меню, ячейки"],
      ["text-muted", "подписи, подсказки"],
      ["text-subtle", "плейсхолдер, неактивное"],
      ["text-accent", "зелёный текст"],
      ["text-success", "готово, сохранено"],
      ["text-danger", "ошибки"],
      ["text-decor", "разделители «·»"],
      ["text-on-accent", "на зелёном, красном, тёмном"],
    ],
  },
  {
    group: "Фон",
    items: [
      ["bg-page", "фон приложения"],
      ["bg-surface", "карточки, панели, окна"],
      ["bg-subtle", "тихие зоны на белом"],
      ["bg-muted", "серые плитки"],
      ["bg-muted-hover", "наведение на плитку"],
      ["bg-selected", "выбранное — тёмное"],
      ["bg-accent", "главное действие"],
      ["bg-accent-strong", "нажато, отмечено"],
      ["bg-accent-soft", "бледная зелёная плашка"],
      ["bg-danger", "«Удалить»"],
      ["bg-danger-soft", "фон ошибки"],
    ],
  },
  {
    group: "Состояния",
    items: [
      ["text-warning", "ожидание, скоро срок"],
      ["bg-warning-soft", "фон предупреждения"],
      ["bg-warning", "заливка warning (текст тёмный)"],
      ["border-warning", "рамка warning"],
      ["text-info", "информация, ссылки на справку"],
      ["bg-info-soft", "фон информации"],
      ["bg-info", "заливка info"],
      ["border-info", "рамка info"],
      ["bg-success-soft", "фон «готово»"],
      ["border-success", "рамка «готово»"],
      ["text-danger-strong", "ошибка на красном фоне"],
      ["border-danger", "рамка ошибки"],
    ],
  },
  {
    group: "Рамки и фокус",
    items: [
      ["border", "рамки, разделители"],
      ["border-subtle", "линии внутри карточки"],
      ["border-strong", "поля, чекбоксы"],
      ["border-hover", "наведение на поле"],
      ["border-accent", "активное поле"],
      ["focus-ring", "кольцо фокуса"],
    ],
  },
];

const PALETTE: [string, string[]][] = [
  ["gray", ["0", "50", "100", "200", "300", "400", "500", "800", "900"]],
  ["green", ["50", "100", "300", "400", "500", "600", "700"]],
  ["red", ["50", "200", "500", "600", "700"]],
  ["amber", ["50", "200", "500", "700"]],
  ["blue", ["50", "200", "500", "700"]],
];

const TYPE: [string, string, string][] = [
  ["48 / 600", "Заголовок статистики", "stats__title"],
  ["25 / 600", "Логотип «сертификаты»", "brand__title"],
  ["20 / 800", "Заголовок окна", "stats__confirm-title"],
  ["16 / 800", "Заголовок новости", "news-hero__title"],
  ["16 / 600", "Кнопка L, меню языка", "btn"],
  ["16 / 400", "Текст в поле", "field input"],
  ["15 / 400", "Ячейка таблицы", "stats__table td"],
  ["14 / 700", "Плоская кнопка", "text-btn"],
  ["14 / 600", "Подпись поля, кнопка M", "field__label"],
  ["14 / 500", "Шапка таблицы", "stats__table th"],
  ["13 / 400", "Подсказка, подпись в ячейке", "field__hint"],
  ["12 / 700", "Заголовок секции формы", "section__title"],
  ["12 / 400", "Даты в новостях", "news-row__date"],
];

const RADII: [string, number, string][] = [
  ["xs", 4, "метки, бейджи"],
  ["sm", 8, "кнопка S, фильтр колонки"],
  ["md", 10, "поля, кнопка M, пункты меню"],
  ["lg", 12, "кнопка L, меню, карточки"],
  ["xl", 14, "плоские кнопки, карточка новости"],
  ["2xl", 16, "панель, сцена"],
  ["3xl", 20, "окно удаления"],
  ["4xl", 24, "большие листы"],
  ["full", 999, "таблетки, счётчики"],
];

const SHADOWS: [string, string][] = [
  ["xs", "спокойные контролы"],
  ["sm", "приподнятые плитки"],
  ["md", "поповеры, меню"],
  ["lg", "плавающие панели"],
  ["xl", "окна"],
];

function Tokens() {
  return (
    <Group
      id="tokens"
      title="Токены"
      note="oblako: свои токены --ob-*, значения 1:1 с сайтом. Шрифт — только Nunito Sans."
    >
      <Family
        name="Цвета"
        about="Семантика --ob-*: по назначению, а не по оттенку. Компоненты берут только их."
      >
        <div className="kit__tokens">
          {COLORS.map((g) => (
            <div key={g.group} className="kit__swatches">
              <b>{g.group}</b>
              {g.items.map(([k, use]) => (
                <div key={k} className="kit__swatch">
                  <i style={{ background: `var(--ob-${k})` }} />
                  <code>{k}</code>
                  <span>{use}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Family>
      <Family
        name="Палитра"
        about="Сырые значения. Напрямую не используем — только через семантику."
      >
        <div className="kit__tokens">
          {PALETTE.map(([hue, steps]) => (
            <div key={hue} className="kit__swatches">
              <b>{hue}</b>
              {steps.map((k) => (
                <div key={k} className="kit__swatch">
                  <i style={{ background: `var(--ob-${hue}-${k})` }} />
                  <code>{k}</code>
                  <span />
                </div>
              ))}
            </div>
          ))}
        </div>
      </Family>
      <Family name="Шрифт" about="13 стилей. Размер / жирность → где.">
        <div className="kit__type">
          {TYPE.map(([spec, use, cls]) => {
            const [fs, fw] = spec.split(" / ").map(Number);
            return (
              <div key={spec}>
                <span style={{ fontSize: Math.min(fs, 32), fontWeight: fw }}>
                  {use}
                </span>
                <code>{spec}</code>
                <span className="kit__size">{cls}</span>
              </div>
            );
          })}
        </div>
      </Family>
      <Family
        name="Радиусы"
        about="Шкала --ob-radius-*. Вне шкалы пока: 5 чекбокс, 6 segmented, 9 и 22 стекло."
      >
        <div className="kit__radii">
          {RADII.map(([name, r, use]) => (
            <div key={name}>
              <i style={{ borderRadius: `var(--ob-radius-${name})` }} />
              <code>
                {name} · {r === 999 ? "pill" : r}
              </code>
              <span>{use}</span>
            </div>
          ))}
        </div>
      </Family>
      <Family name="Тени" about="Шкала --ob-shadow-*.">
        <div className="kit__shadows">
          {SHADOWS.map(([name, use]) => (
            <div key={name}>
              <i style={{ boxShadow: `var(--ob-shadow-${name})` }} />
              <b>{name}</b>
              <span className="kit__size">{use}</span>
            </div>
          ))}
        </div>
      </Family>
      <Family name="Движение" about="Две кривые, длительности 150–420 мс.">
        <ul className="kit__issues">
          <li>
            <code>--ob-ease-out</code> cubic-bezier(.23, 1, .32, 1) — появление,
            нажатие, меню
          </li>
          <li>
            <code>--ob-ease-in-out</code> cubic-bezier(.77, 0, .175, 1) — перетекание
            долей
          </li>
          <li>
            Нажатие 3D: опускается на полку · плоские: scale .97 · окна: 150–260 мс
          </li>
        </ul>
      </Family>
    </Group>
  );
}

function Inventory() {
  const [kind, setKind] = useState<"cert" | "gift">("gift");
  const [lang, setLang] = useState<"ru" | "en">("ru");
  const [chip, setChip] = useState("all");
  const [statsKind, setStatsKind] = useState<"all" | "gift" | "cert">("all");
  const [tab, setTab] = useState<"contact" | "news">("contact");
  const [style, setStyle] = useState<GiftStyleId>("newyear");

  return (
    <>
      <nav className="kit__toc" aria-label="Разделы">
        <a href="#tokens">Токены</a>
        <a href="#buttons">Кнопки</a>
        <a href="#icon-buttons">Иконки-кнопки</a>
        <a href="#inputs">Поля ввода</a>
        <a href="#controls">Выбор</a>
        <a href="#data">Данные</a>
        <a href="#feedback">Обратная связь</a>
        <a href="#overlays">Поверхности и окна</a>
        <a href="#issues">Аудит</a>
      </nav>

      <Tokens />

      {/* ---------- Buttons ---------- */}
      <Group
        id="buttons"
        title="Кнопки"
        note="Три семейства. Состояния у всех: обычное, наведение, нажатие, неактивное."
      >
        <Family
          name="Button 3D"
          about="Кнопка с «полкой» снизу: при нажатии опускается. Главные действия."
        >
          <Spec
            name="btn btn--primary"
            size="L · 48px · радиус 12 · 16/600 · полка 4px"
            where="Конструктор: «Скачать PDF»"
          >
            <div className="actions kit__w200">
              <button type="button" className="btn btn--primary">
                Скачать PDF
              </button>
            </div>
          </Spec>
          <Spec
            name="btn btn--secondary"
            size="L · 48px · радиус 12 · 16/600 · полка 4px · рамка"
            where="Конструктор: «Скачать JPG»"
          >
            <div className="actions kit__w200">
              <button type="button" className="btn btn--secondary">
                Скачать JPG
              </button>
            </div>
          </Spec>
          <Spec
            name="slack-btn"
            size="M · 40px · радиус 10 · 14/600 · полка 3px · рамка"
            where="Помощь: «Написать в Slack» (с иконкой слева)"
          >
            <a
              className="slack-btn kit__w200"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              <SlackIcon />
              Написать в Slack
            </a>
          </Spec>
          <Spec
            name="slack-btn stats__csv"
            size="M · 40px · то же, что выше, без иконки"
            where="Статистика: «Скачать CSV»"
          >
            <div className="app admin kit__admin">
              <a
                className="slack-btn stats__csv"
                href="#"
                onClick={(e) => e.preventDefault()}
              >
                Скачать CSV
              </a>
            </div>
          </Spec>
          <Spec
            name="состояние: disabled"
            size="прозрачность 0.6, курсор «нельзя»"
            where="Пока не заполнены обязательные поля / идёт скачивание"
          >
            <div className="actions kit__w360">
              <button type="button" className="btn btn--primary" disabled>
                Скачать PDF
              </button>
              <button type="button" className="btn btn--secondary" disabled>
                Скачать JPG
              </button>
            </div>
          </Spec>
        </Family>

        <Family
          name="Button flat"
          about="Плоская плитка без рамки и полки. Второстепенные действия в статистике."
        >
          <Spec
            name="text-btn"
            size="44px · радиус 14 · 14/700 · белая"
            where="Шапка статистики: «Назад в конструктор»; таблица: «← Назад / Дальше →»"
          >
            <div className="app admin kit__admin kit__row">
              <button type="button" className="text-btn">
                ← Назад
              </button>
              <button type="button" className="text-btn" disabled>
                Дальше →
              </button>
            </div>
          </Spec>
          <Spec
            name="text-btn в строке фильтров"
            size="40px — подогнана под высоту фильтров"
            where="Статистика: «Сбросить» фильтры"
          >
            <div className="app admin kit__admin">
              <div className="stats__filters kit__filters">
                <button type="button" className="text-btn">
                  Сбросить
                </button>
              </div>
            </div>
          </Spec>
          <Spec
            name="text-btn в окне + stats__confirm-remove"
            size="44px · радиус 14 · 14/700 · серая / красная (danger)"
            where="Окно удаления строки: «Отмена / Удалить»"
          >
            <div className="app admin kit__admin kit__dialog-bg">
              <div className="stats__confirm-actions">
                <button type="button" className="text-btn">
                  Отмена
                </button>
                <button type="button" className="stats__confirm-remove">
                  Удалить
                </button>
              </div>
            </div>
          </Spec>
        </Family>

        <Family
          name="Button secondary S"
          about="Одна-единственная: маленькая, с рамкой, но без полки — выбивается из 3D-семейства."
        >
          <Spec
            name="stats__open"
            size="S · 32px · радиус 10 · 13/700 · рамка"
            where="Строка таблицы: «Открыть»"
          >
            <table className="stats__table kit__table">
              <tbody>
                <tr>
                  <td className="stats__sticky">
                    <button type="button" className="stats__open">
                      Открыть
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </Spec>
        </Family>
      </Group>

      {/* ---------- Icon buttons ---------- */}
      <Group
        id="icon-buttons"
        title="Иконки-кнопки"
        note="Кнопка, в которой только иконка."
      >
        <Family name="IconButton tile" about="Белая плитка, как Button flat.">
          <Spec
            name="icon-btn"
            size="44×44 · радиус 14"
            where="Шапка: помощь (точка — есть новости)"
          >
            <div className="kit__row">
              <button type="button" className="icon-btn" aria-label="Помощь">
                <QuestionIcon />
              </button>
              <button type="button" className="icon-btn" aria-label="Помощь">
                <QuestionIcon />
                <span className="icon-btn__dot" aria-hidden="true" />
              </button>
            </div>
          </Spec>
        </Family>
        <Family
          name="IconButton ghost"
          about="Без фона, серая; фон появляется при наведении."
        >
          <Spec
            name="stats__del"
            size="32×32 · радиус 8"
            where="Строка таблицы: удалить"
          >
            <table className="stats__table kit__table">
              <tbody>
                <tr>
                  <td className="stats__del-cell">
                    <button type="button" className="stats__del" aria-label="Удалить">
                      <TrashIcon />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </Spec>
          <Spec
            name="gm__close"
            size="30×30 · радиус 9"
            where="Стеклянная модалка: закрыть"
          >
            <div className="gm kit__static kit__gm-head">
              <header className="gm__head">
                <span className="gm__icon">{MODAL_ICONS.type}</span>
                <span className="gm__title">Маша Иванова</span>
                <button type="button" className="gm__close" aria-label="Закрыть">
                  {X_ICON}
                </button>
              </header>
            </div>
          </Spec>
        </Family>
      </Group>

      {/* ---------- Inputs ---------- */}
      <Group
        id="inputs"
        title="Поля ввода"
        note="Подпись, поле, подсказка или ошибка. Шрифт в поле 16 — чтобы телефон не увеличивал страницу."
      >
        <Family
          name="Text field"
          about="Поле формы конструктора. Высота 44 · радиус 10 · рамка neutral-200."
        >
          <Spec
            name="field"
            size="подпись 14/600 · поле 16/400 · подсказка 13"
            where="Конструктор: имя, причина, от кого, код…"
          >
            <div className="fields kit__w360">
              <div className="field">
                <label className="field__label" htmlFor="kit-f1">
                  Имя получателя
                </label>
                <input id="kit-f1" defaultValue="Маша Иванова" />
              </div>
            </div>
          </Spec>
          <Spec
            name="field + field__hint + field__optional"
            size="подсказка 13 · neutral-500"
            where="Конструктор: необязательные поля с подсказкой"
          >
            <div className="fields kit__w360">
              <div className="field">
                <label className="field__label" htmlFor="kit-f2">
                  Пожелание
                  <span className="field__optional">необязательно</span>
                </label>
                <input id="kit-f2" placeholder="До 160 символов" />
                <span className="field__hint">Покажем под именем</span>
              </div>
            </div>
          </Spec>
          <Spec
            name="field--invalid + field__error"
            size="рамка и текст danger-500 · вторая строка — шутка, серая"
            where="Конструктор: пустое обязательное поле"
          >
            <div className="fields kit__w360">
              <div className="field field--invalid">
                <label className="field__label" htmlFor="kit-f3">
                  Имя получателя
                </label>
                <input id="kit-f3" aria-invalid defaultValue="" />
                <span className="field__error">
                  Впишите имя
                  <span className="field__error-note">
                    Сертификат без имени — как торт без свечек
                  </span>
                </span>
              </div>
            </div>
          </Spec>
          <Spec
            name="field · type=date"
            size="46px — на 2px выше обычного поля (системный календарь)"
            where="Конструктор: «Действует до»"
          >
            <div className="fields kit__w360">
              <div className="field">
                <label className="field__label" htmlFor="kit-f4">
                  Действует до
                </label>
                <input id="kit-f4" type="date" defaultValue="2027-03-01" />
              </div>
            </div>
          </Spec>
        </Family>
        <Family
          name="Search"
          about="Поиск без подписи. Два разных вида — кандидат в один компонент."
        >
          <Spec
            name="stats__search"
            size="40px · радиус 10 · 14/400 · без иконки"
            where="Статистика: строка фильтров"
          >
            <div className="app admin kit__admin kit__w360">
              <input
                className="stats__search"
                type="search"
                placeholder="Поиск по имени, коду…"
              />
            </div>
          </Spec>
          <Spec
            name="col-filter__search"
            size="40px · радиус 10 · фон neutral-50 · иконка лупы"
            where="Выпадашка фильтра колонки"
          >
            <div className="app admin kit__admin">
              <div className="col-filter__pop kit__static kit__pop">
                <label className="col-filter__search">
                  {SEARCH_ICON}
                  <input type="search" placeholder="Найти" />
                </label>
              </div>
            </div>
          </Spec>
        </Family>
        <Family
          name="Checkbox"
          about="Только внутри фильтра колонки: строка 35px, квадрат 18 · радиус 5."
        >
          <Spec
            name="col-filter__item"
            size="14/400 · отмечен — мягкая зелёная заливка"
            where="Выпадашка фильтра колонки"
          >
            <div className="app admin kit__admin">
              <ul className="col-filter__list col-filter__pop kit__static kit__pop">
                {["Новый год", "8 бит"].map((l, i) => (
                  <li key={l}>
                    <label className="col-filter__item">
                      <input type="checkbox" defaultChecked={i === 0} />
                      <span className="col-filter__label">{l}</span>
                      <span className="col-filter__sub">{i ? 4 : 12}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </Spec>
        </Family>
      </Group>

      {/* ---------- Controls ---------- */}
      <Group
        id="controls"
        title="Выбор и навигация"
        note="Не кнопки: выбирают одно значение из нескольких."
      >
        <Family
          name="Segmented"
          about="Выбор одного из 2–3 вариантов. Белая «пилюля» едет под выбранным."
        >
          <Spec
            name="segmented segmented--wide"
            size="36px · радиус 6 · 14/700 · без иконок"
            where="Конструктор: язык, пол, длительность, формат"
          >
            <div className="kit__w360">
              <Segmented
                label="Язык"
                value={lang}
                wide
                options={[
                  { value: "ru", label: "Русский" },
                  { value: "en", label: "English" },
                ]}
                onChange={setLang}
              />
            </div>
          </Spec>
          <Spec
            name="segmented stats__chips"
            size="36px · радиус 6 · 14/700 — тот же Segmented, без едущей пилюли"
            where="Статистика: период, формат файла"
          >
            <div className="app admin kit__admin">
              <Chips
                label="Формат"
                value={chip}
                options={[
                  ["all", "Любой файл"],
                  ["pdf", "PDF"],
                  ["jpg", "JPG"],
                ]}
                onChange={setChip}
              />
            </div>
          </Spec>
          <Spec
            name="segmented segmented--floating"
            size="37px · радиус 10 · 15/600 · с иконками"
            where="Шапка конструктора: учебный / подарочный"
          >
            <Segmented
              className="segmented--floating"
              label="Тип"
              value={kind}
              options={[
                { value: "cert", label: "Учебный", icon: <CapIcon /> },
                { value: "gift", label: "Подарочный", icon: <GiftIcon /> },
              ]}
              onChange={setKind}
            />
          </Spec>
        </Family>

        <Family name="Select" about="Кнопка-плитка открывает меню со списком.">
          <Spec
            name="lang-select"
            size="44px · радиус 14 · 16/600 · пункты меню 36px"
            where="Шапка: язык интерфейса"
          >
            <div className="lang-select">
              <button type="button" className="lang-select__btn" aria-label="Язык">
                <GlobeIcon />
                RU
                <ChevronIcon />
              </button>
            </div>
          </Spec>
        </Family>

        <Family name="Tabs" about="Переключают содержимое панели.">
          <Spec
            name="help__tab"
            size="34px · 14/600 · подчёркивание"
            where="Панель помощи"
          >
            <div className="help__tabs kit__w360" role="tablist">
              {(["contact", "news"] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={`help__tab${tab === id ? " selected" : ""}`}
                  onClick={() => setTab(id)}
                >
                  <span className="help__tab-icon">
                    {id === "news" ? <MegaphoneIcon /> : <CallGestureIcon />}
                  </span>
                  {id === "news" ? "Что нового" : "Связаться"}
                </button>
              ))}
            </div>
          </Spec>
        </Family>

        <Family
          name="Template picker"
          about="Карточка-радио: превью шаблона и название."
        >
          <Spec
            name="style-card"
            size="L · 48px · радиус 12 · рамка; выбранная — зелёная рамка"
            where="Конструктор: выбор шаблона"
          >
            <div className="styles kit__w360">
              {(["newyear", "pixel"] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`style-card${id === style ? " is-active" : ""}`}
                  aria-pressed={id === style}
                  onClick={() => setStyle(id)}
                >
                  <div className="style-card__thumb">
                    <Certificate
                      options={{
                        kind: "gift",
                        styleId: id,
                        lang: "ru",
                        data: sampleGift("ru"),
                      }}
                      pixelWidth={64 * (window.devicePixelRatio || 1)}
                    />
                  </div>
                  <span className="style-card__name">
                    {id === "newyear" ? "Новый год" : "8 бит"}
                  </span>
                </button>
              ))}
            </div>
          </Spec>
        </Family>

        <Family
          name="Heading filter"
          about="Фильтр прямо в заголовке: таблетки со счётчиком. Только в статистике."
        >
          <Spec
            name="stats__kind"
            size="63px · таблетка · шрифт заголовка 48/600"
            where="Статистика: «все / подарочные / учебные»"
            wide
          >
            <div className="app admin kit__admin">
              <h1 className="stats__title kit__title">
                <span className="stats__kinds" role="group" aria-label="Тип">
                  {(["all", "gift", "cert"] as const).map((k) => {
                    const active = statsKind === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        className={`stats__kind${k === "all" ? " stats__kind--plain" : ""}${active ? " is-active" : ""}`}
                        aria-pressed={active}
                        onClick={() => setStatsKind(k)}
                      >
                        {k !== "all" && <KindIcon kind={k} />}
                        {{ all: "все", gift: "подарочные", cert: "учебные" }[k]}
                        <span className="stats__kind-count">
                          {{ all: 42, gift: 30, cert: 12 }[k]}
                        </span>
                      </button>
                    );
                  })}
                </span>
              </h1>
            </div>
          </Spec>
        </Family>
      </Group>

      {/* ---------- Parts ---------- */}
      <Group
        id="data"
        title="Данные"
        note="Таблица статистики и всё, что в ней показывает числа и типы."
      >
        <Family
          name="Table"
          about="Шапка 47px серой полосой со скруглением 12, строка 68px, текст 15."
        >
          <Spec
            name="stats__table · строка"
            size="имя 15/600 · подпись 13 neutral-500 · код моноширинным · дата серым"
            where="Статистика: список скачиваний"
            wide
          >
            <div className="app admin kit__admin">
              <table className="stats__table kit__table">
                <thead>
                  <tr>
                    <th>Получатель</th>
                    <th>Код</th>
                    <th>Когда</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="stats__who">
                        <KindIcon kind="gift" />
                        <div>
                          <div className="stats__name">Маша Иванова</div>
                          <div className="stats__sub">Новый год · RU</div>
                        </div>
                      </div>
                    </td>
                    <td className="stats__mono">GIFT-7K2Q</td>
                    <td className="stats__num stats__muted">11 дек, 14:20</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Spec>
          <Spec
            name="col-filter__btn"
            size="31px · радиус 8 · 14/500; активный — зелёный со счётчиком"
            where="Статистика: заголовки колонок"
          >
            <div className="app admin kit__admin">
              <table className="stats__table kit__table">
                <thead>
                  <tr>
                    {[0, 2].map((n) => (
                      <th key={n}>
                        <div className="col-filter col-filter--left">
                          <button
                            type="button"
                            className={`col-filter__btn${n ? " is-active" : ""}`}
                          >
                            Получатель
                            {n > 0 && <span className="col-filter__count">{n}</span>}
                            {FILTER_CHEVRON}
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
              </table>
            </div>
          </Spec>
          <Spec
            name="col-filter__clear"
            size="34px · 14/700 · зелёный текст, низ выпадашки"
            where="Выпадашка фильтра колонки, когда что-то отмечено: «Сбросить»"
          >
            <div className="app admin kit__admin">
              <div className="col-filter__pop kit__static">
                <button type="button" className="col-filter__clear">
                  Сбросить
                </button>
              </div>
            </div>
          </Spec>
        </Family>
        <Family
          name="Share bar"
          about="Полоса долей шаблонов + легенда. Появляется, когда выбран тип."
        >
          <Spec
            name="stats__tpl"
            size="живая страница · наведение — подсказка, клик — фильтр"
            where="Статистика → «подарочные»"
            wide
          >
            <LiveFrame
              label="Статистика · подарочные"
              scene={{
                name: "Доли",
                page: "",
                clicks: [".stats__kind:nth-child(2)"],
                delay: 1500,
                top: true,
                focus: ".stats__head",
                w: 1280,
                h: 360,
              }}
            />
          </Spec>
        </Family>
        <Family name="Badge" about="Маленькие метки. Три вида, общего компонента нет.">
          <Spec
            name="news-hero__badge"
            size="20px · таблетка · 12/700 · зелёная"
            where="Помощь: «Новое»"
          >
            <span className="news-hero__badge">Новое</span>
          </Spec>
          <Spec
            name="stats__kind-count"
            size="29px · таблетка · 13/800 · чёрная с обводкой фона"
            where="Статистика: счётчик у типа"
          >
            <div className="app admin kit__admin">
              <span className="stats__kind-count kit__static">42</span>
            </div>
          </Spec>
          <Spec
            name="col-filter__count"
            size="счётчик в кнопке фильтра"
            where="Заголовок колонки"
          >
            <div className="app admin kit__admin">
              <div className="col-filter">
                <button type="button" className="col-filter__btn is-active">
                  Шаблон<span className="col-filter__count">2</span>
                  {FILTER_CHEVRON}
                </button>
              </div>
            </div>
          </Spec>
        </Family>
        <Family
          name="Kind icon"
          about="Шапочка и подарок на мягкой подложке — тип сертификата."
        >
          <Spec name="KindIcon" size="20 · в таблице и фильтре типа" where="Статистика">
            <div className="admin kit__row">
              <KindIcon kind="cert" />
              <KindIcon kind="gift" />
            </div>
          </Spec>
          <Spec
            name="CapIcon · GiftIcon"
            size="в переключателе типа"
            where="Шапка конструктора"
          >
            <div className="kit__row">
              <CapIcon />
              <GiftIcon />
            </div>
          </Spec>
        </Family>
      </Group>

      {/* ---------- Feedback ---------- */}
      <Group
        id="feedback"
        title="Обратная связь"
        note="Ошибки, пусто, загрузка. Тостов и баннеров в проекте нет."
      >
        <Family name="Inline error" about="Красный текст без фона и иконки.">
          <Spec
            name="error"
            size="14/400 · danger-500"
            where="Конструктор над кнопками: «Заполните…», ошибка скачивания"
          >
            <div className="kit__w360">
              <div className="error" role="alert">
                Заполните обязательные поля
              </div>
            </div>
          </Spec>
          <Spec
            name="stats__confirm-error"
            size="в окне удаления"
            where="Не получилось удалить"
          >
            <div className="app admin kit__admin">
              <p className="stats__confirm-error">
                Не получилось удалить. Попробуйте ещё раз.
              </p>
            </div>
          </Spec>
        </Family>
        <Family
          name="Empty / loading"
          about="Одна строка серым по центру. Для таблицы — и пусто, и загрузка, и ошибка."
        >
          <Spec
            name="stats__empty"
            size="серый текст по центру таблицы"
            where="Статистика: нет данных / загружаем / не загрузилось"
            wide
          >
            <div className="app admin kit__admin">
              <p className="stats__empty">Пока ничего не скачивали</p>
            </div>
          </Spec>
        </Family>
      </Group>

      {/* ---------- Overlays ---------- */}
      <Group
        id="overlays"
        title="Поверхности и окна"
        note="Живые куски страниц: открыты по-настоящему, ничего не перерисовано."
      >
        <Family name="Surface" about="Белые карточки на сером фоне neutral-100.">
          <Spec
            name="panel"
            size="радиус 16 · белая · без тени"
            where="Конструктор: форма справа"
            wide
          >
            <LiveFrame
              label="Конструктор · панель"
              scene={{
                name: "Панель",
                page: "",
                ready: ".panel",
                focus: ".panel__actions",
                w: 640,
                h: 260,
              }}
            />
          </Spec>
          <Spec
            name="stage__frame"
            size="радиус 16 · тень 1/2 + 18/50"
            where="Конструктор: сертификат"
            wide
          >
            <LiveFrame
              label="Конструктор · сцена"
              scene={{
                name: "Сцена",
                page: "",
                ready: ".stage__frame",
                focus: ".stage__frame",
                w: 1000,
                h: 720,
              }}
            />
          </Spec>
        </Family>
        <Family
          name="Menu / Popover"
          about="Белая карточка, рамка neutral-200, радиус 12, тень 8/24. Открывается от кнопки."
        >
          <Spec
            name="lang-menu"
            size="180px · пункты 36px · радиус 10 · 15/700"
            where="Шапка: язык"
            wide
          >
            <LiveFrame
              label="Меню языка"
              scene={{
                name: "Язык",
                page: "",
                ready: ".lang-select__btn",
                clicks: [".lang-select__btn"],
                focus: ".lang-menu",
                w: 520,
                h: 260,
              }}
            />
          </Spec>
          <Spec
            name="col-filter__pop"
            size="298px · поиск + список + «Сбросить»"
            where="Фильтр колонки"
            wide
          >
            <LiveFrame
              label="Фильтр колонки"
              scene={{
                name: "Фильтр",
                page: "",
                clicks: [".col-filter__btn"],
                top: true,
                focus: ".col-filter",
                w: 560,
                h: 420,
              }}
            />
          </Spec>
          <Spec
            name="help__panel"
            size="360px · радиус 12 · тень 12/32 — потяжелее меню"
            where="Шапка: «?»"
            wide
          >
            <LiveFrame
              label="Помощь · связаться"
              scene={{
                name: "Помощь",
                page: "",
                ready: ".icon-btn",
                clicks: [".icon-btn", ".help__tab:nth-child(1)"],
                focus: ".help__panel",
                w: 620,
                h: 560,
              }}
            />
          </Spec>
        </Family>
        <Family
          name="Card + Accordion"
          about="«Что нового»: последний релиз карточкой (радиус 14), старые — строками 52px, раскрываются."
        >
          <Spec
            name="news-hero · news-row"
            size="бейдж · заголовок 16/800 · строки 14/700 + дата 12"
            where="Помощь → «Что нового»"
            wide
          >
            <LiveFrame
              label="Помощь · что нового"
              scene={{
                name: "Новости",
                page: "",
                ready: ".icon-btn",
                clicks: [".icon-btn", ".help__tab:nth-child(2)"],
                focus: ".help__panel",
                w: 620,
                h: 560,
              }}
            />
          </Spec>
        </Family>
        <Family
          name="Dialog"
          about="Два вида окон: белое подтверждение и стеклянное превью."
        >
          <Spec
            name="stats__confirm"
            size="420px · радиус 20 · заголовок 20/800 · тень 24/80"
            where="Удаление строки"
            wide
          >
            <LiveFrame
              label="Окно удаления"
              scene={{
                name: "Удаление",
                page: "",
                action: "dialog",
                focus: ".stats__confirm",
                w: 560,
                h: 340,
              }}
            />
          </Spec>
          <Spec
            name="gm (GlassModal)"
            size="стекло blur 28 · радиус 22 · белое тело 16"
            where="«Открыть» в таблице (локально)"
            wide
          >
            <LiveFrame
              label="Превью сертификата"
              scene={{
                name: "Превью",
                page: "",
                clicks: [".stats__open"],
                focus: ".gm",
                w: 1280,
                h: 900,
              }}
            />
          </Spec>
        </Family>
      </Group>

      {/* ---------- Issues ---------- */}
      <Group
        id="issues"
        title="Аудит"
        note="Только записано. Правим потом точечно, по одной."
      >
        <div className="kit__score">
          <div>
            <b>28</b>
            <span>элементов</span>
          </div>
          <div>
            <b>12</b>
            <span>несостыковок</span>
          </div>
          <div>
            <b>62/100</b>
            <span>оценка</span>
          </div>
        </div>
        <ul className="kit__issues">
          <li>
            <b>Высоты:</b> 48 · 44 · 43 · 40 · 37 · 36 · 34 · 32 · 31 · 30. Для шкалы
            хватило бы 48 / 40 / 32.
          </li>
          <li>
            <b>Радиусы:</b> 6 · 8 · 9 · 10 · 12 · 14 · таблетка. Кандидат: 8 / 12 / 14 /
            таблетка.
          </li>
          <li>
            <b>Два стиля secondary:</b> 3D с полкой (48, 40) и плоская «Открыть» (32).
          </li>
          <li>
            <b>Ghost-иконки:</b> корзина 32/8 и крестик 30/9 — почти одно и то же.
          </li>
          <li>
            <b>Text-btn:</b> 44px, но в строке фильтров 40px — два размера без названия.
          </li>
          <li>
            <b>Поля:</b> форма 44 · дата 46 · поиск 40 · поиск в фильтре 40 с другим
            фоном. Кандидат: поле L 44 и M 40, дата той же высоты.
          </li>
          <li>
            <b>Поиск:</b> два вида — без иконки (статистика) и с лупой (фильтр).
          </li>
          <li>
            <b>Тени:</b> 5 разных — меню 8/24, помощь 12/32, окно 24/80, сцена 18/50,
            стекло. Кандидат: 3 уровня (меню, панель, окно).
          </li>
          <li>
            <b>Жирность:</b> 500 · 600 · 700 · 800 вперемешку: заголовок окна 800,
            новости 800, кнопки 600/700, фильтр колонки 500.
          </li>
          <li>
            <b>Бейджи:</b> три вида без общего компонента.
          </li>
          <li>
            <b>Окна:</b> подтверждение радиус 20, стекло 22, панель 16, меню 12.
          </li>
          <li>
            <b>Цвета:</b> токены GKIT есть, но в CSS ещё встречаются прямые rgba для
            теней и стекла.
          </li>
        </ul>
      </Group>
    </>
  );
}

function Group({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section className="kit__card" id={id}>
      <div className="kit__card-head">
        <h2>{title}</h2>
        <span className="kit__hint">{note}</span>
      </div>
      {children}
    </section>
  );
}

function Family({
  name,
  about,
  children,
}: {
  name: string;
  about: string;
  children?: ReactNode;
}) {
  return (
    <div className="kit__family">
      <h3>
        {name}
        <span>{about}</span>
      </h3>
      {children && <div className="kit__grid">{children}</div>}
    </div>
  );
}

function Spec({
  name,
  size,
  where,
  wide,
  children,
}: {
  name: string;
  size: string;
  where: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <figure className={`kit__spec${wide ? " kit__spec--wide" : ""}`}>
      <div className="kit__sample">{children}</div>
      <figcaption>
        <code>{name}</code>
        <span className="kit__size">{size}</span>
        <span>{where}</span>
      </figcaption>
    </figure>
  );
}

/* ---------- Glass modal ---------- */

/* ---------- Field ---------- */

const DATE_MESSAGES: Record<"ru" | "en" | "es", DateMessages> = {
  ru: DATE_MESSAGES_RU,
  en: {
    tooEarly: (d) => `Not earlier than ${d}`,
    tooLate: (d) => `Not later than ${d}`,
    endBeforeStart: "The end is before the start",
    custom: "Custom",
    days: (n) => `${n} ${n === 1 ? "day" : "days"}`,
    invalid: (f) => `Enter a date as ${f}`,
    letters: { day: "dd", month: "mm", year: "yyyy" },
    calendar: {
      prevMonth: "Previous month",
      nextMonth: "Next month",
      today: "Today",
      open: "Open calendar",
    },
  },
  es: {
    tooEarly: (d) => `No antes del ${d}`,
    tooLate: (d) => `No después del ${d}`,
    endBeforeStart: "El final es anterior al inicio",
    custom: "Otro",
    days: (n) => `${n} ${n === 1 ? "día" : "días"}`,
    invalid: (f) => `Escribe la fecha como ${f}`,
    letters: { day: "dd", month: "mm", year: "aaaa" },
    calendar: {
      prevMonth: "Mes anterior",
      nextMonth: "Mes siguiente",
      today: "Hoy",
      open: "Abrir calendario",
    },
  },
};

const DATE_PRESETS: Record<"ru" | "en" | "es", [string, string, string]> = {
  ru: ["Всё время", "7 дней", "30 дней"],
  en: ["All time", "7 days", "30 days"],
  es: ["Todo", "7 días", "30 días"],
};

const addDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return toDateString(d);
};

function DateStory() {
  const [lang, setLang] = useState<"ru" | "en" | "es">("ru");
  const [limits, setLimits] = useState<"нет" | "только будущее">("только будущее");
  const [presetsOn, setPresetsOn] = useState<YesNo>("да");
  const [single, setSingle] = useState(() => addDays(90));
  const [range, setRange] = useState<DateRangeValue>(() => presetRange(7));
  const [bad, setBad] = useState<DateRangeValue>(() => ({
    from: addDays(0),
    to: addDays(-3),
  }));
  const [past, setPast] = useState(() => addDays(-2));
  const today = toDateString(new Date());
  const m = DATE_MESSAGES[lang];
  const [all, d7, d30] = DATE_PRESETS[lang];
  const presets = [
    { value: "all", label: all, days: null },
    { value: "7", label: d7, days: 7 },
    { value: "30", label: d30, days: 30 },
  ];
  return (
    <DocPage
      name="DateField · DateRange"
      status="v0.1 · черновик"
      lead={
        <>
          Дата и период. Поле — браузерное <code>{'type="date"'}</code>: ввод с
          клавиатуры, колесо на телефоне и скринридер работают сами. Кит добавляет то,
          чего браузер не умеет: дату словами на языке интерфейса, понятные ошибки и
          готовые периоды.
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["single", "Одна дата"],
        ["range", "Период"],
        ["errors", "Ошибки"],
        ["time", "Время · TimeField"],
        ["when", "Когда что"],
      ]}
      apiToc={[
        ["date-props", "DateField"],
        ["range-props", "DateRange"],
      ]}
      also={[
        ["field", "Field"],
        ["segmented", "Segmented"],
      ]}
      examples={
        <>
          <DocSection
            id="play"
            title="Песочница"
            about="Язык меняет дату словами, ошибки и готовые периоды. Формат внутри поля задаёт браузер."
          >
            <div className="doc-play">
              <form
                className="kit__controls admin"
                onSubmit={(e) => e.preventDefault()}
              >
                <Choice
                  label="Язык"
                  value={lang}
                  options={["ru", "en", "es"]}
                  onChange={setLang}
                />
                <Choice
                  label="Ограничение"
                  value={limits}
                  options={["нет", "только будущее"]}
                  onChange={setLimits}
                />
                <Choice
                  label="Готовые периоды"
                  value={presetsOn}
                  options={YES_NO}
                  onChange={setPresetsOn}
                />
              </form>
              <Demo
                white
                code={`<DateField\n  label="Действует до"\n  value={date}\n  onChange={setDate}${limits === "нет" ? "" : "\n  min={today}"}\n  lang="${lang}"\n/>\n\n<DateRange\n  value={range}\n  onChange={setRange}${presetsOn === "да" ? '\n  presets={[{ value: "7", label: "7 дней", days: 7 }, …]}' : ""}\n  lang="${lang}"\n/>`}
                tokens={[
                  "--ob-border",
                  "--ob-focus-ring",
                  "--ob-text-danger",
                  "--ob-text-muted",
                ]}
              >
                <div className="doc-w360 date-story">
                  <DateField
                    label="Действует до"
                    value={single}
                    onChange={setSingle}
                    min={limits === "нет" ? undefined : today}
                    lang={lang}
                    messages={m}
                  />
                  <DateRange
                    value={range}
                    onChange={setRange}
                    presets={presetsOn === "да" ? presets : undefined}
                    fromLabel={{ ru: "С", en: "From", es: "Desde" }[lang]}
                    toLabel={{ ru: "По", en: "To", es: "Hasta" }[lang]}
                    presetsLabel={{ ru: "Период", en: "Period", es: "Periodo" }[lang]}
                    lang={lang}
                    messages={m}
                  />
                </div>
              </Demo>
            </div>
          </DocSection>

          <DocSection
            id="single"
            title="Одна дата"
            about="Под полем — дата словами: внутри поля формат браузера (может быть «12/18/2026»), а словами точно видно, что выбрано."
          >
            <Demo
              white
              code={`<DateField label="Действует до" value={date} onChange={setDate} min={today} />`}
              tokens={["--ob-border", "--ob-focus-ring"]}
            >
              <div className="doc-w360">
                <DateField
                  label="Действует до"
                  value={single}
                  onChange={setSingle}
                  min={today}
                />
              </div>
            </Demo>
          </DocSection>

          <DocSection
            id="range"
            title="Период"
            about="Готовые периоды сверху, свои даты — в полях. Даты совпали с готовым периодом — он выбран, нет — выбран «Свой». Под полями — длина периода."
          >
            <Demo
              white
              code={`<DateRange\n  value={range}\n  onChange={setRange}\n  presets={[\n    { value: "all", label: "Всё время", days: null },\n    { value: "7", label: "7 дней", days: 7 },\n    { value: "30", label: "30 дней", days: 30 },\n  ]}\n/>`}
              tokens={["--ob-bg-muted", "--ob-border", "--ob-text-muted"]}
            >
              <div className="doc-w360">
                <DateRange value={range} onChange={setRange} presets={presets} />
              </div>
            </Demo>
          </DocSection>

          <DocSection
            id="errors"
            title="Ошибки"
            about="Дату можно ввести руками в обход календаря, поэтому min / max проверяются, а граница пишется словами. Конец периода раньше начала — ошибка у «По»."
          >
            <Demo
              white
              code={`<DateField label="Действует до" value="…" min={today} />\n<DateRange value={{ from: today, to: "3 дня назад" }} … />`}
              tokens={["--ob-text-danger"]}
            >
              <div className="doc-w360 date-story">
                <DateField
                  label="Действует до"
                  value={past}
                  onChange={setPast}
                  min={today}
                />
                <DateRange value={bad} onChange={setBad} />
              </div>
            </Demo>
          </DocSection>

          <DocSection
            id="time"
            title="Время · TimeField"
            about="Пара к DateField. 24 часа, «09:30». На компьютере — печатай («930», «9.30», «9») или кликни в поле: список через step минут, прокручен к значению; ↑ ↓, Enter, Esc. На телефоне — системное колесо."
          >
            <TimeDemo />
          </DocSection>
          <DocSection id="when" title="Когда что">
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Нужно</th>
                  <th>Бери</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Одна дата: срок, дата выдачи, день рождения</td>
                  <td>DateField</td>
                </tr>
                <tr>
                  <td>Период для фильтра или отчёта</td>
                  <td>DateRange с готовыми периодами</td>
                </tr>
                <tr>
                  <td>Видеть дни рядом: неделя, расписание, загрузка по дням</td>
                  <td>Свой календарь — отдельный компонент, его пока нет</td>
                </tr>
                <tr>
                  <td>Выбрать из 2–4 близких дат («сегодня / завтра»)</td>
                  <td>Segmented, без поля даты</td>
                </tr>
              </tbody>
            </table>
            <ul className="doc-list">
              <li>Ввод руками работает всегда — календарь только помогает.</li>
              <li>
                Ограничения (min / max) — и серые дни в календаре, и проверка с понятной
                ошибкой.
              </li>
              <li>
                Значение — строка «ГГГГ-ММ-ДД» по местному времени, как у самого поля.
              </li>
            </ul>
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="date-props" title="DateField">
            <PropsTable
              rows={[
                ["label", "ReactNode", "—", "Подпись над полем."],
                ["value / onChange", '"ГГГГ-ММ-ДД"', "—", "Пустая строка — даты нет."],
                [
                  "min / max",
                  '"ГГГГ-ММ-ДД"',
                  "—",
                  "Серые дни в календаре + ошибка при вводе руками.",
                ],
                ["lang", "string", '"ru"', "Язык даты словами и дат в ошибках."],
                [
                  "messages",
                  "DateMessages",
                  "русские",
                  "Тексты ошибок на языке интерфейса.",
                ],
                [
                  "hint",
                  "ReactNode",
                  "—",
                  "Своя подсказка; дата словами встаёт после неё.",
                ],
                [
                  "error",
                  "ReactNode",
                  "—",
                  "Ошибка снаружи (обязательное поле, сервер). Важнее min / max.",
                ],
                ["spellOut", "boolean", "true", "Показывать дату словами."],
              ]}
            />
          </DocSection>
          <DocSection id="range-props" title="DateRange">
            <PropsTable
              rows={[
                [
                  "value / onChange",
                  "{ from, to }",
                  "—",
                  "Обе даты строками; пустая — без границы.",
                ],
                [
                  "presets",
                  "{ value, label, days }[]",
                  "—",
                  "Готовые периоды: последние N дней; days: null — всё время.",
                ],
                ["fromLabel / toLabel", "ReactNode", "«С» / «По»", "Подписи полей."],
                ["min / max", '"ГГГГ-ММ-ДД"', "—", "Общие границы периода."],
                [
                  "lang / messages",
                  "—",
                  "ru",
                  "Как у DateField; плюс «Свой» и «N дней».",
                ],
              ]}
            />
          </DocSection>
        </>
      }
    />
  );
}

function FieldStory() {
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  return (
    <DocPage
      name="Field"
      status="v0.1 · черновик"
      lead={
        <>
          Поле формы: подпись, поле, под ним подсказка или ошибка. Значения 1:1 с полями
          конструктора (<code>.field</code>). Текст в поле 16px — чтобы телефон не
          увеличивал страницу.
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["basic", "Обычное"],
        ["hint", "Подсказка и «необязательно»"],
        ["error", "Ошибка"],
        ["types", "Дата и другие типы"],
        ["slots", "Внутри поля: иконка, выбор, кнопка"],
        ["layout", "Несколько полей"],
        ["live", "Проверка вживую"],
      ]}
      apiToc={[
        ["props", "Свойства"],
        ["a11y", "Доступность"],
      ]}
      also={[
        ["search", "Search"],
        ["checkbox", "Checkbox"],
      ]}
      examples={
        <>
          <FieldPlay />
          <DocSection
            id="basic"
            title="Обычное"
            about="Подпись над полем, шрифт подписи 14/600."
          >
            <Demo
              white
              code={`<Field label="Имя получателя" defaultValue="Маша Иванова" />`}
              tokens={[
                "--ob-text-secondary",
                "--ob-border",
                "--ob-bg-surface",
                "--ob-border-accent",
                "--ob-focus-ring",
              ]}
            >
              <div className="doc-w360">
                <Field label="Имя получателя" defaultValue="Маша Иванова" />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="hint"
            title="Подсказка и «необязательно»"
            about="Подсказка — серая строка 13px. «Необязательно» прижато вправо в строке подписи."
          >
            <Demo
              white
              code={`<Field\n  label="Пожелание"\n  optional="необязательно"\n  hint="Покажем под именем"\n  placeholder="До 160 символов"\n/>`}
              tokens={["--ob-text-muted", "--ob-font-size-sm"]}
            >
              <div className="doc-w360">
                <Field
                  label="Пожелание"
                  optional="необязательно"
                  hint="Покажем под именем"
                  placeholder="До 160 символов"
                />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="error"
            title="Ошибка"
            about="Ошибка заменяет подсказку и красит рамку. Вторая строка — серая, можно пошутить."
          >
            <Demo
              white
              code={`<Field\n  label="Имя получателя"\n  error="Впишите имя"\n  errorNote="Сертификат без имени — как торт без свечек"\n/>`}
              tokens={["--ob-text-danger", "--ob-text-muted"]}
            >
              <div className="doc-w360">
                <Field
                  label="Имя получателя"
                  error="Впишите имя"
                  errorNote="Сертификат без имени — как торт без свечек"
                />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="types"
            title="Дата и другие типы"
            about={
              <>
                Любой <code>type</code> обычного input. Дата на 2px выше из-за
                системного календаря.
              </>
            }
          >
            <Demo
              white
              code={`<Field label="Действует до" type="date" defaultValue="2027-03-01" />\n<Field label="Количество занятий" type="number" defaultValue={8} />`}
              tokens={["--ob-border", "--ob-radius-md"]}
            >
              <div className="doc-w360">
                <Fields row>
                  <Field label="Действует до" type="date" defaultValue="2027-03-01" />
                  <Field label="Занятий" type="number" defaultValue={8} />
                </Fields>
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="slots"
            title="Внутри поля: иконка, выбор, кнопка"
            about="start — иконка слева, end — что угодно справа внутри рамки: Select (сжимается до серой плитки S), Button S, единица измерения. Быстрое добавление «задача + проект + кнопка» — это Field с end, отдельный компонент не нужен."
          >
            <QuickAddDemo />
          </DocSection>
          <DocSection
            id="layout"
            title="Несколько полей"
            about={
              <>
                <code>Fields</code> — столбик с шагом 14, <code>Fields row</code> — два
                поля в строку (на телефоне — столбиком).
              </>
            }
          >
            <Demo
              white
              code={`<Fields>\n  <Field label="Кому" />\n  <Field label="От кого" />\n  <Fields row>\n    <Field label="Действует до" type="date" />\n    <Field label="Код" />\n  </Fields>\n</Fields>`}
              tokens={["--ob-text-secondary"]}
            >
              <div className="doc-w480">
                <Fields>
                  <Field label="Кому" defaultValue="Маша Иванова" />
                  <Field label="От кого" placeholder="Например, бабушка" />
                  <Fields row>
                    <Field label="Действует до" type="date" defaultValue="2027-03-01" />
                    <Field label="Код" defaultValue="GIFT-7K2Q" />
                  </Fields>
                </Fields>
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="live"
            title="Проверка вживую"
            about="Ошибка появляется, когда ушли из пустого поля, и пропадает, как только начали писать."
          >
            <Demo
              white
              code={`const [name, setName] = useState("");\nconst [touched, setTouched] = useState(false);\n\n<Field\n  label="Имя получателя"\n  value={name}\n  onChange={(e) => setName(e.target.value)}\n  onBlur={() => setTouched(true)}\n  error={touched && !name ? "Впишите имя" : undefined}\n/>`}
              tokens={["--ob-text-danger"]}
            >
              <div className="doc-w360">
                <Field
                  label="Имя получателя"
                  value={name}
                  placeholder="Кликни и уйди"
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched(true)}
                  error={touched && !name ? "Впишите имя" : undefined}
                />
              </div>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="props" title="Свойства">
            <PropsTable
              rows={[
                ["label", "ReactNode", "—", "Подпись над полем. Обязательна."],
                ["optional", "ReactNode", "—", "Серый текст справа от подписи."],
                ["hint", "ReactNode", "—", "Подсказка под полем."],
                [
                  "error",
                  "ReactNode",
                  "—",
                  "Ошибка: заменяет подсказку, рамка красная, aria-invalid.",
                ],
                ["errorNote", "ReactNode", "—", "Вторая, серая строка под ошибкой."],
                [
                  "…rest",
                  "InputHTMLAttributes",
                  "—",
                  "type, value, onChange, placeholder… — уходят на <input>.",
                ],
              ]}
            />
          </DocSection>
          <DocSection id="a11y" title="Доступность">
            <ul className="doc-list">
              <li>Подпись связана с полем через id (создаётся сам).</li>
              <li>
                Подсказка и ошибка подключены через <code>aria-describedby</code>.
              </li>
              <li>
                С ошибкой поле получает <code>aria-invalid</code>.
              </li>
            </ul>
          </DocSection>
        </>
      }
    />
  );
}

/* ---------- Search ---------- */

function SearchStory() {
  return (
    <DocPage
      name="Search"
      status="v0.1 · черновик"
      lead={
        <>
          Одно поле поиска вместо двух разных на сайте: <code>plain</code> — белое, без
          иконки (строка фильтров статистики), <code>subtle</code> — светло-серое с
          лупой (внутри выпадашек).
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["plain", "Plain"],
        ["subtle", "Subtle"],
        ["focus", "Фокус"],
      ]}
      apiToc={[["props", "Свойства"]]}
      also={[["field", "Field"]]}
      examples={
        <>
          <SearchPlay />
          <DocSection
            id="plain"
            title="Plain"
            about="На сером фоне страницы, рядом с другими фильтрами. Сейчас — .stats__search."
          >
            <Demo
              code={`<Search placeholder="Поиск по имени, коду…" />`}
              tokens={["--ob-bg-surface", "--ob-border", "--ob-text-muted"]}
            >
              <div className="doc-w360">
                <Search placeholder="Поиск по имени, коду…" />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="subtle"
            title="Subtle"
            about="На белом — в выпадашке фильтра. Лупа слева. Сейчас — .col-filter__search."
          >
            <Demo
              white
              code={`<Search variant="subtle" placeholder="Найти" />`}
              tokens={["--ob-bg-subtle", "--ob-border", "--ob-border-accent"]}
            >
              <div className="doc-w280">
                <Search variant="subtle" placeholder="Найти" />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="focus"
            title="Фокус"
            about="Зелёная рамка и мягкое свечение вместо жёсткой обводки. Кликни в поле."
          >
            <Demo
              code={`<Search autoFocus />`}
              tokens={["--ob-border-accent", "--ob-shadow-focus-accent"]}
            >
              <div className="doc-w360">
                <Search placeholder="Кликни сюда" />
              </div>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <DocSection id="props" title="Свойства">
          <PropsTable
            rows={[
              [
                "variant",
                '"plain" | "subtle"',
                '"plain"',
                "plain — белое, subtle — серое. Лупа есть у обоих: 16 в M, 20 в L.",
              ],
              [
                "…rest",
                "InputHTMLAttributes",
                "—",
                "value, onChange, placeholder… — уходят на <input type=search>.",
              ],
            ]}
          />
        </DocSection>
      }
    />
  );
}

/* ---------- Layout: header and navigation ---------- */

/** Our logo, as on the site */
const CERT_LOGO = (
  // eslint-disable-next-line @next/next/no-img-element -- small static logo
  <img draggable={false} src={logoImg.src} width={30} height={28} alt="" />
);

/** Test: the same plate, another sign — «отпуска» (sun over two bars) */
const VACATION_LOGO = (
  <svg width="30" height="28" viewBox="0 0 24 22" aria-hidden="true">
    <rect width="24" height="22" rx="3" fill="#3380FC" />
    <path d="M10 9.55a4.5 4.5 0 0 1 9 0Z" fill="#FB923C" />
    <rect x="4" y="8.75" width="15.5" height="3.2" rx="1.6" fill="white" />
    <rect x="8" y="13.75" width="12" height="2.8" rx="1.4" fill="white" />
  </svg>
);

/** The account button as on the site: a tile with the avatar inside (initials, no user here) */
const AVATAR = <AvatarButton name="Имя Фамилия" />;

/** A whole header of one product — inline on the page and alone in the ?embed= frames */
function DemoHeader({ product }: { product: "cert" | "vacation" }) {
  const [kind, setKind] = useState<"cert" | "gift">("cert");
  const help = (
    <IconButton label="Помощь">
      <QuestionIcon />
    </IconButton>
  );
  if (product === "vacation")
    return (
      <AppHeader
        brand={<Brand logo={VACATION_LOGO} name="отпуска" />}
        nav={
          <a className={buttonClass("tertiary", "l")} href="#header">
            Календарь
          </a>
        }
        tools={help}
        account={AVATAR}
      />
    );
  return (
    <AppHeader
      brand={<Brand logo={CERT_LOGO} name="сертификаты" />}
      center={
        <ObSegmented
          variant="floating"
          label="Тип"
          value={kind}
          onChange={setKind}
          options={[
            { value: "cert", label: "Учебные", icon: <CapIcon /> },
            { value: "gift", label: "Подарочные", icon: <GiftIcon /> },
          ]}
        />
      }
      nav={
        <a className={buttonClass("tertiary", "l")} href="#header">
          Статистика
        </a>
      }
      tools={help}
      account={AVATAR}
    />
  );
}

type Screen = "компьютер" | "планшет" | "телефон";
const SCREEN_W: Record<Screen, number> = {
  компьютер: 1280,
  планшет: 768,
  телефон: 390,
};

/**
 * Header preview with a screen switch. Breakpoints are media queries, so the header
 * renders in an iframe of the real width (this page with ?embed=), scaled down to fit.
 */
function HeaderPreview({
  product,
  code,
}: {
  product: "cert" | "vacation";
  code: string;
}) {
  const [screen, setScreen] = useState<Screen>("компьютер");
  const [h, setH] = useState(72);
  const [boxW, setBoxW] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const fit = () => {
    const doc = frame.current?.contentDocument;
    if (!doc) return;
    // Hide the Next.js dev badge inside the frame (dev only)
    const hide = doc.createElement("style");
    hide.textContent = "nextjs-portal { display: none; }";
    doc.head.appendChild(hide);
    // The kit loads behind an access check: watch until the header shows up, then its size
    const ro = new ResizeObserver(() => {
      const el = doc.querySelector(".kit-embed");
      if (el) setH(el.getBoundingClientRect().height);
    });
    ro.observe(doc.body);
  };
  const w = SCREEN_W[screen];
  const scale = boxW ? Math.min(1, boxW / w) : 1;
  return (
    <>
      <div className="kit-screen admin">
        <Choice
          label="Экран"
          value={screen}
          options={["компьютер", "планшет", "телефон"]}
          onChange={setScreen}
        />
      </div>
      <Demo
        code={code}
        tokens={["--ob-page-gutter", "--ob-header-pad-top", "--ob-header-gap"]}
      >
        <div ref={box} className="kit-device-box">
          <div className="kit-device" style={{ width: w * scale, height: h * scale }}>
            <iframe
              ref={frame}
              title={`Шапка: ${screen}`}
              src={`${window.location.pathname}?embed=${product}`}
              style={{ width: w, height: h, transform: `scale(${scale})` }}
              onLoad={fit}
            />
          </div>
          <span className="doc-demo__note">
            {w} px{scale < 1 ? ` · уменьшено до ${Math.round(scale * 100)}%` : ""}
          </span>
        </div>
      </Demo>
    </>
  );
}

const BRAND_SIZE = {
  компьютер: { logo: 30, font: 25, gap: 9 },
  телефон: { logo: 28, font: 22, gap: 8 },
} as const;

function LogoStory() {
  const [product, setProduct] = useState<"сертификаты" | "отпуска">("сертификаты");
  const [size, setSize] = useState<keyof typeof BRAND_SIZE>("компьютер");
  const px = BRAND_SIZE[size];
  const logo = product === "сертификаты" ? CERT_LOGO : VACATION_LOGO;
  return (
    <DocPage
      name="Логотип"
      status="v0.1 · правило"
      lead={
        <>
          Плашка со знаком + название продукта. У всех продуктов одна схема: меняются
          цвет плашки, знак и слово. В шапке его ставит <code>{"<Brand>"}</code>.
        </>
      }
      examplesToc={[
        ["play", "Размеры"],
        ["plate", "Плашка"],
        ["sizes", "Таблица размеров"],
        ["rules", "Правила"],
      ]}
      apiToc={[["brand-props", "Brand"]]}
      also={[["header", "Шапка и навигация"]]}
      examples={
        <>
          <DocSection
            id="play"
            title="Размеры"
            about="Переключи продукт и экран. Цифры — ширина плашки, кегль названия и промежуток."
          >
            <div className="doc-play">
              <form
                className="kit__controls admin"
                onSubmit={(e) => e.preventDefault()}
              >
                <Choice
                  label="Продукт"
                  value={product}
                  options={["сертификаты", "отпуска"]}
                  onChange={setProduct}
                />
                <Choice
                  label="Экран"
                  value={size}
                  options={["компьютер", "телефон"]}
                  onChange={setSize}
                />
              </form>
              <Demo
                code={`<Brand logo={<Logo />} name="${product}" />`}
                tokens={["--ob-brand-logo", "--ob-brand-font", "--ob-brand-gap"]}
              >
                <div
                  style={
                    {
                      "--ob-brand-logo": `${px.logo}px`,
                      "--ob-brand-font": `${px.font}px`,
                      "--ob-brand-gap": `${px.gap}px`,
                    } as CSSProperties
                  }
                >
                  <Brand logo={logo} name={product} />
                </div>
                <span className="doc-demo__note">
                  плашка {px.logo} · название {px.font} · между {px.gap}
                </span>
              </Demo>
            </div>
          </DocSection>

          <DocSection
            id="plate"
            title="Плашка"
            about="Крупно: сетка 24 × 22, скругление 3, знак белый."
          >
            <div className="kit-logo">
              <div className="kit-logo__big">{CERT_LOGO}</div>
              <div className="kit-logo__big">{VACATION_LOGO}</div>
            </div>
          </DocSection>

          <DocSection id="sizes" title="Таблица размеров">
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Что</th>
                  <th>Компьютер, планшет</th>
                  <th>Телефон ≤ 600</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Плашка: сетка 24 × 22, скругление 3</td>
                  <td>30 px в ширину</td>
                  <td>28 px</td>
                </tr>
                <tr>
                  <td>Название: Nunito Sans 600, −0.05em, строчными, цвет текста</td>
                  <td>25 px</td>
                  <td>22 px</td>
                </tr>
                <tr>
                  <td>Между плашкой и названием</td>
                  <td>9 px</td>
                  <td>8 px</td>
                </tr>
              </tbody>
            </table>
          </DocSection>

          <DocSection id="rules" title="Правила">
            <ul className="doc-list">
              <li>
                Плашка — один цвет продукта. Знак белый, простой, около 12 × 12 (до 16 в
                ширину), по центру на глаз, не ближе 4 к краям.
              </li>
              <li>
                Вторая деталь допустима, если она про смысл: загнутый уголок «листа» у
                сертификатов.
              </li>
              <li>
                Нельзя: растягивать плашку, цветной или тонкий знак, название с
                заглавной или в цвет плашки.
              </li>
              <li>
                Размеры в коде руками не задаём — только <code>{"<Brand>"}</code>, он
                берёт токены <code>--ob-brand-*</code>.
              </li>
            </ul>
          </DocSection>
        </>
      }
      api={
        <DocSection id="brand-props" title="Brand">
          <PropsTable
            rows={[
              ["logo", "ReactNode", "—", "Плашка со знаком: svg или img."],
              ["name", "string", "—", "Название продукта, одно слово строчными."],
            ]}
          />
        </DocSection>
      }
    />
  );
}

const HEADER_SPACING: [string, string, string, string, string][] = [
  ["Край страницы → шапка и контент", "20", "12", "12", "--ob-page-gutter"],
  ["Отступ шапки сверху", "12", "12", "12", "--ob-header-pad-top"],
  ["Отступ шапки снизу", "12", "0", "0", "--ob-header-pad-bottom"],
  ["Шапка → первый блок страницы", "20", "12", "12", "--ob-content-top"],
  ["Между зонами шапки", "16", "8", "8", "--ob-header-gap"],
  ["Между строками (центр под логотипом)", "—", "12", "12", "--ob-header-row-gap"],
  ["Между ссылками, кнопками, аватаром", "8", "8", "6", "--ob-header-tools-gap"],
  ["Логотип, ширина", "30", "30", "28", "--ob-brand-logo"],
  ["Название продукта", "25", "25", "22", "--ob-brand-font"],
  ["Логотип ↔ название", "9", "9", "8", "--ob-brand-gap"],
];

function HeaderStory() {
  return (
    <DocPage
      name="Шапка и навигация"
      status="v0.1 · правило"
      lead={
        <>
          Одна шапка на все продукты на oblako: слева логотип и название, по центру —
          главный переключатель (если есть), справа — ссылки, помощь и аватар. Отступы
          берутся из токенов раскладки, поэтому новый сервис получает их бесплатно.
        </>
      }
      examplesToc={[
        ["anatomy", "Из чего состоит"],
        ["spacing", "Отступы"],
        ["content", "Что кладём"],
        ["narrow", "Планшет и телефон"],
        ["product", "Другой продукт"],
        ["dont", "Нельзя"],
      ]}
      apiToc={[
        ["header-props", "AppHeader"],
        ["brand-props", "Brand"],
        ["tokens", "Токены"],
      ]}
      also={[
        ["logo", "Логотип"],
        ["segmented", "Segmented"],
        ["iconbutton", "IconButton"],
      ]}
      examples={
        <>
          <DocSection
            id="anatomy"
            title="Из чего состоит"
            about="Строка от 44px: её удобно нажать пальцем. Название 14 / 600 переносится, вторая строка 13 серая — в одну строку с многоточием. Чекбокс и иконка стоят напротив первой строки названия: они отмечают название, и при переносе не повисают между строк. Аватар, стрелка и кнопка — по середине строки. Наведение и нажатие — серый фон, открытая строка (current) — серый фон постоянно."
          >
            <HeaderPreview
              product="cert"
              code={`<AppHeader
  brand={<Brand logo={<img src={logo} alt="" />} name="сертификаты" />}
  center={<Segmented variant="floating" … />}
  nav={<Link className={buttonClass("tertiary", "l")} href="/stats">Статистика</Link>}
  tools={<HelpMenu />}
  account={<Account nav={links} />}
/>`}
            />
          </DocSection>

          <DocSection
            id="spacing"
            title="Отступы"
            about="Шапка и контент страницы стоят на одной вертикали — --ob-page-gutter. Числа в px."
          >
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Что</th>
                  <th>&gt; 900</th>
                  <th>≤ 900</th>
                  <th>≤ 600</th>
                  <th>Токен</th>
                </tr>
              </thead>
              <tbody>
                {HEADER_SPACING.map(([what, wide, tab, phone, token]) => (
                  <tr key={token}>
                    <td>{what}</td>
                    <td>{wide}</td>
                    <td>{tab}</td>
                    <td>{phone}</td>
                    <td>
                      <code>{token}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="doc-list">
              <li>
                Контент страницы берёт отступы из тех же токенов:{" "}
                <code>padding: var(--ob-content-top) var(--ob-page-gutter)</code>.
              </li>
              <li>Высота шапки = 12 + 48 + 12 = 72 на широком экране (кнопки L 48).</li>
              <li>
                Точки перелома две: 900 (планшет) и 600 (телефон). Других не заводим.
              </li>
            </ul>
          </DocSection>

          <DocSection
            id="content"
            title="Что кладём в шапку"
            about="Слева направо, всегда в этом порядке."
          >
            <ol className="doc-list">
              <li>
                <b>Brand</b> — логотип на общей плашке + название продукта строчными. На
                внутренних страницах ведёт на главную продукта.
              </li>
              <li>
                <b>Center</b> — необязательно. Только главный переключатель продукта
                (Segmented floating, 2–3 варианта). Один, не больше.
              </li>
              <li>
                <b>Nav</b> — ссылки на другие страницы продукта: tertiary L. До 2 штук.
              </li>
              <li>
                <b>Tools</b> — иконки-плитки 48: помощь, «Что нового» (точка-бейдж).
              </li>
              <li>
                <b>Account</b> — аватар, всегда последний. В его меню — язык и те же
                ссылки, что в nav.
              </li>
            </ol>
          </DocSection>

          <DocSection
            id="narrow"
            title="Планшет и телефон"
            about="Переключи «Экран» на демо выше — шапка покажется в рамке этой ширины."
          >
            <ul className="doc-list">
              <li>
                <b>≤ 900</b>: центр уходит отдельной строкой под логотип на всю ширину,
                поля 12, снизу у шапки 0 — строка переключателя сама держит отступ.
              </li>
              <li>
                <b>≤ 600</b>: ссылки nav скрываются — поэтому их обязательно дублируем в
                меню аватара. Логотип 28, название 22, промежутки 6.
              </li>
              <li>
                Помощь и аватар остаются всегда: кнопки 48, это удобная цель для пальца.
              </li>
            </ul>
          </DocSection>

          <DocSection
            id="product"
            title="Другой продукт"
            about="Та же плашка 24×22 и радиус 3, свой знак и цвет. Название — одно слово строчными. Пример — тест «отпуска»."
          >
            <HeaderPreview
              product="vacation"
              code={`<AppHeader
  brand={<Brand logo={<VacationLogo />} name="отпуска" />}
  nav={<Link className={buttonClass("tertiary", "l")} href="/calendar">Календарь</Link>}
  tools={<HelpMenu />}
  account={<Account nav={links} />}
/>`}
            />
          </DocSection>

          <DocSection id="dont" title="Нельзя">
            <ul className="doc-list">
              <li>
                Заголовок страницы, поиск, фильтры в шапке — это контент, он ниже.
              </li>
              <li>
                Главная кнопка действия (primary) в шапке — она живёт в панели формы.
              </li>
              <li>Свои отступы у шапки или контента вместо токенов раскладки.</li>
              <li>
                Ссылка только в nav без копии в меню аватара — на телефоне её не будет.
              </li>
              <li>Больше одного переключателя в центре.</li>
            </ul>
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="header-props" title="AppHeader">
            <PropsTable
              rows={[
                [
                  "brand",
                  "ReactNode",
                  "—",
                  "Слева. Обычно <Brand>, на внутренних страницах — в ссылке.",
                ],
                [
                  "center",
                  "ReactNode",
                  "—",
                  "Главный переключатель. Без него зона не рисуется.",
                ],
                ["nav", "ReactNode", "—", "Ссылки tertiary L. Прячутся ≤ 600."],
                ["navLabel", "string", "—", "Имя группы ссылок для скринридера."],
                [
                  "tools",
                  "ReactNode",
                  "—",
                  "Иконки-плитки перед аватаром. Попапы крепятся к правой зоне.",
                ],
                ["account", "ReactNode", "—", "Аватар с меню, всегда последний."],
                ["…rest", "HTMLAttributes<header>", "—", "className, id, aria-*."],
              ]}
            />
          </DocSection>
          <DocSection id="brand-props" title="Brand">
            <PropsTable
              rows={[
                [
                  "logo",
                  "ReactNode",
                  "—",
                  "<img> или <svg>. Ширину задаёт --ob-brand-logo.",
                ],
                ["name", "ReactNode", "—", "Название продукта, выводится строчными."],
                [
                  "className",
                  "string",
                  "—",
                  'Ссылка на главную: оберни в <Link className="ob-brand-link">.',
                ],
              ]}
            />
          </DocSection>
          <DocSection
            id="tokens"
            title="Токены раскладки"
            about="В oblako/tokens.css. Новому продукту можно переопределить их в своём :root — компоненты подстроятся."
          >
            <PropsTable
              rows={[
                [
                  "--ob-space-1…8",
                  "4 · 8 · 12 · 16 · 20 · 24 · 32",
                  "—",
                  "Шаги отступов, кратно 4.",
                ],
                ...HEADER_SPACING.map(
                  ([what, wide, tab, phone, token]): [
                    string,
                    string,
                    string,
                    string,
                  ] => [token, `${wide} / ${tab} / ${phone}`, "—", what],
                ),
              ]}
            />
          </DocSection>
        </>
      }
    />
  );
}

/* ---------- Checkbox ---------- */

function CheckboxStory() {
  const [picked, setPicked] = useState<string[]>(["Новый год"]);
  const toggle = (l: string) =>
    setPicked((p) => (p.includes(l) ? p.filter((x) => x !== l) : [...p, l]));
  return (
    <DocPage
      name="Checkbox"
      status="v0.1 · черновик"
      lead={
        <>
          Строка с лёгким чекбоксом: квадрат 18 · радиус 5, отмеченный — бледно-зелёный.
          Справа можно показать число. Как в фильтре колонки статистики. Вариант
          «сплошная заливка» ждёт решения в «Было → стало».
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["basic", "Обычный"],
        ["list", "Список с числами"],
      ]}
      apiToc={[["props", "Свойства"]]}
      also={[
        ["field", "Field"],
      ]}
      examples={
        <>
          <CheckboxPlay />
          <DocSection
            id="basic"
            title="Обычный"
            about="Наведение — фон строки и рамка светлеют. Фокус с клавиатуры — зелёное свечение."
          >
            <Demo
              white
              code={`<Checkbox label="Новый год" defaultChecked />\n<Checkbox label="8 бит" />`}
              tokens={[
                "--ob-border",
                "--ob-bg-subtle",
                "--ob-bg-accent-soft",
                "--ob-focus-ring-solid",
                "--ob-bg-muted",
              ]}
            >
              <div className="doc-w280">
                <Checkbox label="Новый год" defaultChecked />
                <Checkbox label="8 бит" />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="list"
            title="Список с числами"
            about="sub — серое число справа: сколько строк попадёт под фильтр."
          >
            <Demo
              white
              code={`{options.map((o) => (\n  <Checkbox\n    key={o.label}\n    label={o.label}\n    sub={o.count}\n    checked={picked.includes(o.label)}\n    onChange={() => toggle(o.label)}\n  />\n))}`}
              tokens={["--ob-text-muted", "--ob-font-size-xs"]}
            >
              <div className="doc-w280">
                {[
                  ["Новый год", 12],
                  ["8 бит", 4],
                  ["Окно", 9],
                  ["Наклейки", 2],
                ].map(([l, n]) => (
                  <Checkbox
                    key={l}
                    label={l}
                    sub={n}
                    checked={picked.includes(String(l))}
                    onChange={() => toggle(String(l))}
                  />
                ))}
              </div>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <DocSection id="props" title="Свойства">
          <PropsTable
            rows={[
              ["label", "ReactNode", "—", "Текст строки, обрезается многоточием."],
              ["sub", "ReactNode", "—", "Серое число или текст справа."],
              [
                "…rest",
                "InputHTMLAttributes",
                "—",
                "checked, onChange, disabled… — уходят на <input type=checkbox>.",
              ],
            ]}
          />
        </DocSection>
      }
    />
  );
}

/* ---------- Segmented ---------- */

function SegmentedStory() {
  const [lang, setLang] = useState("ru");
  const [len, setLen] = useState("60");
  const [kind, setKind] = useState("cert");
  return (
    <DocPage
      name="Segmented"
      status="v0.1 · черновик"
      lead={
        <>
          Выбор одного из 2–3 вариантов, все видны сразу. Под выбранным едет одна
          «пилюля». Два вида: <code>default</code> — серая дорожка,{" "}
          <code>floating</code> — белая карточка с иконками.
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["default", "Default"],
        ["wide", "На всю ширину"],
        ["floating", "Floating с иконками"],
      ]}
      apiToc={[
        ["props", "Свойства"],
        ["when", "Когда что"],
      ]}
      also={[
        ["tabs", "Tabs"],
        ["checkbox", "Checkbox"],
      ]}
      examples={
        <>
          <SegmentedPlay />
          <DocSection
            id="default"
            title="Default"
            about="Серая дорожка, белая пилюля. 36px, шрифт 14/700."
          >
            <Demo
              white
              code={`<Segmented\n  label="Длительность"\n  value={len}\n  onChange={setLen}\n  options={[\n    { value: "45", label: "45 мин" },\n    { value: "60", label: "60 мин" },\n    { value: "90", label: "90 мин" },\n  ]}\n/>`}
              tokens={[
                "--ob-bg-muted",
                "--ob-bg-surface",
                "--ob-shadow-pill",
                "--ob-text-secondary",
                "--ob-bg-muted-hover",
              ]}
            >
              <ObSegmented
                label="Длительность"
                value={len}
                onChange={setLen}
                options={[
                  { value: "45", label: "45 мин" },
                  { value: "60", label: "60 мин" },
                  { value: "90", label: "90 мин" },
                ]}
              />
            </Demo>
          </DocSection>
          <DocSection
            id="wide"
            title="На всю ширину"
            about="wide — растягивается по родителю, варианты делят ширину поровну. Так в форме конструктора."
          >
            <Demo
              white
              code={`<ObSegmented wide label="Язык" value={lang} onChange={setLang} options={…} />`}
              tokens={["--ob-bg-muted"]}
            >
              <div className="doc-w360">
                <ObSegmented
                  wide
                  label="Язык"
                  value={lang}
                  onChange={setLang}
                  options={[
                    { value: "ru", label: "Русский" },
                    { value: "en", label: "English" },
                    { value: "es", label: "Español" },
                  ]}
                />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="floating"
            title="Floating с иконками"
            about="Белая карточка с тенью, серая пилюля. Для главного переключателя в шапке."
          >
            <Demo
              code={`<Segmented\n  variant="floating"\n  label="Тип"\n  value={kind}\n  onChange={setKind}\n  options={[\n    { value: "cert", label: "Учебный", icon: <CapIcon /> },\n    { value: "gift", label: "Подарочный", icon: <GiftIcon /> },\n  ]}\n/>`}
              tokens={["--ob-bg-surface", "--ob-shadow-floating", "--ob-bg-muted"]}
            >
              <ObSegmented
                variant="floating"
                label="Тип"
                value={kind}
                onChange={setKind}
                options={[
                  { value: "cert", label: "Учебный", icon: <CapIcon /> },
                  { value: "gift", label: "Подарочный", icon: <GiftIcon /> },
                ]}
              />
            </Demo>
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="props" title="Свойства">
            <PropsTable
              rows={[
                ["label", "string", "—", "Название группы для скринридера."],
                ["value", "T", "—", "Выбранный вариант."],
                [
                  "options",
                  "{ value, label, icon? }[]",
                  "—",
                  "2–3 варианта. Больше — бери Select.",
                ],
                ["onChange", "(v: T) => void", "—", "Выбор варианта."],
                ["wide", "boolean", "false", "Растянуть на ширину родителя."],
                [
                  "variant",
                  '"default" | "floating"',
                  '"default"',
                  "Серая дорожка или белая карточка.",
                ],
              ]}
            />
          </DocSection>
          <DocSection id="when" title="Когда что">
            <ul className="doc-list">
              <li>
                <code>Segmented</code> — меняет значение (язык, формат). Содержимое
                формы остаётся тем же.
              </li>
              <li>
                <code>Tabs</code> — меняет, что показано в панели.
              </li>
              <li>Больше трёх вариантов — Select.</li>
            </ul>
          </DocSection>
        </>
      }
    />
  );
}

/* ---------- Tabs ---------- */

function TabsStory() {
  const [tab, setTab] = useState("contact");
  const [plain, setPlain] = useState("a");
  return (
    <DocPage
      name="Tabs"
      status="v0.1 · черновик"
      lead={
        <>
          Вкладки меняют, что показано в панели. Под выбранной — зелёная черта 4px. Как
          в панели помощи.
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["icons", "С иконками"],
        ["plain", "Только текст"],
      ]}
      apiToc={[["props", "Свойства"]]}
      also={[["segmented", "Segmented"]]}
      examples={
        <>
          <TabsPlay />
          <DocSection
            id="icons"
            title="С иконками"
            about="Наведение — черта появляется бледной."
          >
            <Demo
              white
              code={`<Tabs\n  label="Помощь"\n  value={tab}\n  onChange={setTab}\n  options={[\n    { value: "contact", label: "Связаться", icon: <CallGestureIcon /> },\n    { value: "news", label: "Что нового", icon: <MegaphoneIcon /> },\n  ]}\n/>`}
              tokens={["--ob-text-muted", "--ob-text", "--ob-bg-accent", "--ob-border"]}
            >
              <div className="doc-w360">
                <Tabs
                  label="Помощь"
                  value={tab}
                  onChange={setTab}
                  options={[
                    { value: "contact", label: "Связаться", icon: <CallGestureIcon /> },
                    { value: "news", label: "Что нового", icon: <MegaphoneIcon /> },
                  ]}
                />
              </div>
            </Demo>
          </DocSection>
          <DocSection id="plain" title="Только текст">
            <Demo
              white
              code={`<Tabs label="Раздел" value={v} onChange={setV} options={[…]} />`}
              tokens={["--ob-bg-accent"]}
            >
              <div className="doc-w480">
                <Tabs
                  label="Раздел"
                  value={plain}
                  onChange={setPlain}
                  options={[
                    { value: "a", label: "Все" },
                    { value: "b", label: "Подарочные" },
                    { value: "c", label: "Учебные" },
                  ]}
                />
              </div>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <DocSection id="props" title="Свойства">
          <PropsTable
            rows={[
              ["label", "string", "—", "Название для скринридера."],
              ["value", "T", "—", "Выбранная вкладка."],
              ["options", "{ value, label, icon? }[]", "—", "Вкладки."],
              ["onChange", "(v: T) => void", "—", "Выбор вкладки."],
            ]}
          />
        </DocSection>
      }
    />
  );
}

/* ---------- IconButton ---------- */

function IconButtonStory() {
  return (
    <DocPage
      name="IconButton"
      status="v0.1 · черновик"
      lead={
        <>
          Кнопка, в которой только иконка. Подпись <code>label</code> обязательна — её
          читает скринридер. Три вида вместо трёх разных классов на сайте.
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["variants", "Вид"],
        ["round", "Круглые"],
        ["dot", "С точкой"],
      ]}
      apiToc={[["props", "Свойства"]]}
      also={[
        ["button", "Button"],
        ["modal", "Glass modal"],
      ]}
      examples={
        <>
          <IconButtonPlay />
          <DocSection
            id="variants"
            title="Вид"
            about="tile — белая плитка 44 на сером фоне (шапка). ghost — 32 без фона, серая (закрыть). danger — как ghost, но краснеет (удалить строку)."
          >
            <Demo
              code={`<IconButton label="Помощь"><QuestionIcon /></IconButton>\n<IconButton variant="ghost" label="Закрыть"><XIcon /></IconButton>\n<IconButton variant="danger" label="Удалить"><TrashIcon /></IconButton>`}
              tokens={[
                "--ob-bg-surface",
                "--ob-shadow-md",
                "--ob-text-subtle",
                "--ob-bg-hover-tint",
                "--ob-bg-danger-soft",
                "--ob-text-danger",
              ]}
            >
              <IconButton label="Помощь">
                <QuestionIcon />
              </IconButton>
              <IconButton variant="ghost" label="Закрыть">
                {X_ICON}
              </IconButton>
              <IconButton variant="danger" label="Удалить">
                <TrashIcon />
              </IconButton>
            </Demo>
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Вид</th>
                  <th>Размер</th>
                  <th>Радиус</th>
                  <th>Сейчас на сайте</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>tile</code>
                  </td>
                  <td>44</td>
                  <td>14</td>
                  <td>
                    <code>icon-btn</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>ghost</code>
                  </td>
                  <td>32</td>
                  <td>8</td>
                  <td>
                    <code>gm__close</code> (30 · 9)
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>danger</code>
                  </td>
                  <td>32</td>
                  <td>8</td>
                  <td>
                    <code>stats__del</code>
                  </td>
                </tr>
              </tbody>
            </table>
          </DocSection>
          <DocSection
            id="round"
            title="Круглые"
            about='shape="round" — круг вместо скруглённого квадрата. Для стрелок, которые листают (назад / вперёд), и для круглого «+» в шапке панели.'
          >
            <Demo
              code={`<IconButton shape="round" label="Назад"><Icon name="chevronLeft" size={20} /></IconButton>
<IconButton variant="primary" shape="round" label="Добавить"><Icon name="add" size={20} /></IconButton>`}
              tokens={[
                "--ob-bg-surface",
                "--ob-shadow-md",
                "--ob-bg-accent",
                "--ob-ledge-on-accent",
              ]}
            >
              <div className="kit-round">
                <div className="kit-round__strip">
                  <IconButton shape="round" label="Назад">
                    <Icon name="chevronLeft" size={20} />
                  </IconButton>
                  {["14", "15", "16", "17", "18"].map((d, n) => (
                    <span
                      key={d}
                      className={`kit-round__day${n === 4 ? " is-on" : ""}`}
                    >
                      {d}
                    </span>
                  ))}
                  <IconButton shape="round" label="Вперёд">
                    <Icon name="chevronRight" size={20} />
                  </IconButton>
                </div>
                <div className="kit-round__panel">
                  <span className="ob-text-section-title">Раздел</span>
                  <IconButton variant="primary" shape="round" label="Добавить">
                    <Icon name="add" size={20} />
                  </IconButton>
                </div>
              </div>
            </Demo>
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Где</th>
                  <th>Бери</th>
                  <th>Почему</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Листать на сером фоне страницы</td>
                  <td>tile · round · L 48</td>
                  <td>Плоская: это переход, не дело</td>
                </tr>
                <tr>
                  <td>«+» в шапке белой панели</td>
                  <td>primary · round · M 40</td>
                  <td>Объёмная: главное дело панели, она внутри белого</td>
                </tr>
                <tr>
                  <td>Закрыть, удалить строку</td>
                  <td>ghost / danger · квадрат</td>
                  <td>Круг — только для листания и «+»</td>
                </tr>
              </tbody>
            </table>
          </DocSection>

          <DocSection
            id="dot"
            title="С точкой"
            about="Зелёная точка в углу — внутри есть что-то новое."
          >
            <Demo
              code={`<IconButton label="Помощь" dot><QuestionIcon /></IconButton>`}
              tokens={["--ob-bg-accent", "--ob-bg-surface"]}
            >
              <IconButton label="Помощь" dot>
                <QuestionIcon />
              </IconButton>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <DocSection id="props" title="Свойства">
          <PropsTable
            rows={[
              ["variant", '"tile" | "ghost" | "danger"', '"tile"', "Вид и размер."],
              ["label", "string", "—", "Обязательна: aria-label кнопки."],
              ["dot", "boolean", "false", "Зелёная точка в углу."],
              ["children", "ReactNode", "—", "Иконка 16–20px."],
              [
                "…rest",
                "ButtonHTMLAttributes",
                "—",
                "onClick, aria-expanded… — уходят на <button>.",
              ],
            ]}
          />
        </DocSection>
      }
    />
  );
}

/* ---------- Badge ---------- */

function PageHeaderStory() {
  const crumbs = [
    { label: "Настройки", href: "#" },
    { label: "Команда", href: "#" },
    { label: "Участники" },
  ];
  const invite = (
    <>
      <Button variant="secondary" size="m">
        Экспорт
      </Button>
      <Button size="m">Пригласить</Button>
    </>
  );
  return (
    <DocPage
      name="PageHeader"
      status="v0.5.1 · черновик"
      lead={
        <>
          Верх страницы: где ты (хлебные крошки или «назад»), заголовок, пояснение и
          действия справа. Стандартный (24) для большинства страниц и большой (48) —
          как на странице статистики сертификатов.
        </>
      }
      examplesToc={[
        ["std", "Стандартный"],
        ["crumbs", "Хлебные крошки"],
        ["short", "На уровень вглубь"],
        ["large", "Большой"],
        ["slots", "Иконка и вкладки"],
      ]}
      apiToc={[["props", "Свойства"]]}
      also={[["button", "Button"]]}
      examples={
        <>
          <DocSection
            id="std"
            title="Стандартный"
            about="Страница верхнего уровня: заголовок, пояснение, действия. На телефоне действия уходят под заголовок."
          >
            <Demo
              code={`<PageHeader title="Участники" description="…" actions={<Button>Пригласить</Button>} />`}
            >
              <PageHeader
                title="Участники команды"
                description="Управляй участниками и правами доступа."
                actions={invite}
              />
            </Demo>
          </DocSection>
          <DocSection
            id="crumbs"
            title="Хлебные крошки"
            about="Для вложенных страниц, глубже одного уровня. Последняя — эта страница, не ссылка (aria-current). На телефоне путь сворачивается до одного шага вверх."
          >
            <Demo
              code={`<PageHeader breadcrumbs={[{ label: "Настройки", href: "/s" }, { label: "Команда", href: "/s/team" }, { label: "Участники" }]} title="Участники" />`}
            >
              <PageHeader
                breadcrumbs={crumbs}
                title="Участники команды"
                description="Управляй участниками и правами доступа."
                actions={invite}
              />
            </Demo>
          </DocSection>
          <DocSection
            id="short"
            title="Страница на уровень вглубь"
            about="Две ступени вместо кнопки «назад»: «назад» неоднозначна (в историю или на уровень выше?) и дублирует крошки. На телефоне путь сам сворачивается в одну ссылку «‹ Обзор»."
          >
            <Demo code={`<PageHeader breadcrumbs={[{ label: "Обзор", href: "/" }, { label: "Ремонт квартиры" }]} title="Ремонт квартиры" />`}>
              <PageHeader
                breadcrumbs={[{ label: "Обзор", href: "#" }, { label: "Ремонт квартиры" }]}
                title="Ремонт квартиры"
                description="12 задач, обновлено сегодня"
                actions={<Button size="m">Добавить задачу</Button>}
              />
            </Demo>
          </DocSection>
          <DocSection
            id="large"
            title="Большой"
            about="Заголовок — главный акцент экрана, как на странице статистики сертификатов. 48 на компьютере, 24 на телефоне. Не для рабочих экранов, где важен каждый пиксель."
          >
            <Demo code={`<PageHeader size="large" title="Статистика" description="…" />`}>
              <PageHeader
                size="large"
                title="Статистика"
                description="Скачивания сертификатов за выбранный период."
                actions={<Button size="m">Выгрузить</Button>}
              />
            </Demo>
            <Demo code={`<PageHeader size="large" breadcrumbs={…} title="Статистика" />`}>
              <PageHeader
                size="large"
                breadcrumbs={[{ label: "Сертификаты", href: "#" }, { label: "Статистика" }]}
                title="Статистика"
              />
            </Demo>
          </DocSection>
          <DocSection
            id="slots"
            title="Иконка и вкладки"
            about="icon стоит перед заголовком (иконка проекта). Всё, что внутри, — под строкой заголовка: вкладки, панель фильтров."
          >
            <Demo code={`<PageHeader icon={<Icon name="calendar" size={20} />} title="Календарь">…</PageHeader>`}>
              <PageHeader
                breadcrumbs={[{ label: "Обзор", href: "#" }, { label: "Календарь" }]}
                icon={<Icon name="calendar" size={20} />}
                title="Календарь"
                description="Неделя с 14 по 20 декабря"
                actions={
                  <IconButton label="Изменить" size="m">
                    <Icon name="edit" size={20} />
                  </IconButton>
                }
              >
                <Tabs
                  label="Раздел"
                  value="a"
                  onChange={() => {}}
                  options={[
                    { value: "a", label: "Неделя" },
                    { value: "b", label: "Месяц" },
                  ]}
                />
              </PageHeader>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <DocSection id="props" title="Свойства">
          <table className="doc-table">
            <thead>
              <tr>
                <th>Проп</th>
                <th>Что делает</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["title", "Заголовок страницы (h1)"],
                ["description", "Серый текст под заголовком"],
                ["size", "m (24, по умолчанию) · large (48, на телефоне 24)"],
                ["breadcrumbs", "Путь: [{label, href|onClick}], последний — эта страница"],
                ["icon", "Перед заголовком"],
                ["actions", "Справа; на телефоне под заголовком"],
                ["children", "Под строкой заголовка: Tabs, Toolbar"],
                ["linkAs", "Компонент ссылки (next/link)"],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td>
                    <code>{k}</code>
                  </td>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DocSection>
      }
    />
  );
}

function MenuStory() {
  const [prio, setPrio] = useState("none");
  const [due, setDue] = useState("today");
  const flag = (c: string) => <Icon name="flag" size={20} style={{ color: c }} />;
  const code = `<Menu label="Задача" trigger={(p) => <IconButton {...p} label="Ещё">…</IconButton>}>
  <MenuItem icon={<Icon name="edit" size={20} />} shortcut="⌘E">Изменить</MenuItem>
  <MenuSeparator />
  <MenuSection title="Приоритет" shortcut="Y">
    <MenuIconRow>
      <MenuIconItem icon={…} label="Высокий" checked onSelect={…} />
    </MenuIconRow>
  </MenuSection>
  <MenuSeparator />
  <MenuItem icon={<Icon name="copy" size={20} />} end={<Icon name="chevronRight" />} keepOpen>Скопировать</MenuItem>
  <MenuItem icon={<Icon name="trash" size={20} />} shortcut="⌘⌫" danger>Удалить</MenuItem>
</Menu>`;
  return (
    <DocPage
      name="Menu"
      status="v0.7 · черновик"
      lead={<>Список действий под кнопкой. С горячими клавишами, блоками с заголовком и рядами иконок для быстрого выбора.</>}
      examplesToc={[["full", "Полное меню"]]}
      apiToc={[["props", "Свойства"]]}
      also={[["overlays", "Popover"]]}
      examples={
        <DocSection id="full" title="Полное меню" about="shortcut — только подсказка справа, саму клавишу вешает продукт. Иконки в ряду без подписи: у каждой обязательно label.">
          <Demo code={code}>
            <Menu
              label="Задача"
              align="start"
              width={320}
              trigger={(p) => (
                <IconButton {...p} label="Ещё">
                  <Icon name="menu" />
                </IconButton>
              )}
            >
              <MenuItem icon={<Icon name="edit" size={20} />} shortcut="⌘E">Изменить</MenuItem>
              <MenuItem icon={<Icon name="external" size={20} />} shortcut="⇧G">Перейти к проекту</MenuItem>
              <MenuSeparator />
              <MenuSection title="Срок" shortcut="T">
                <MenuIconRow>
                  {[["today", "calendar", "Сегодня"], ["wake", "wake", "Утром"], ["work", "work", "На работе"], ["walk", "walk", "Вечером"], ["sleep", "sleep", "Без срока"]].map(([id, ic, l]) => (
                    <MenuIconItem key={id} icon={<Icon name={ic as never} size={20} />} label={l} checked={due === id} keepOpen onSelect={() => setDue(id)} />
                  ))}
                </MenuIconRow>
              </MenuSection>
              <MenuSection title="Приоритет" shortcut="Y">
                <MenuIconRow>
                  {[["high", "#c0392b", "Высокий"], ["mid", "#e08a2e", "Средний"], ["low", "#3b6fd8", "Низкий"], ["none", "var(--ob-text-muted)", "Без приоритета"]].map(([id, c, l]) => (
                    <MenuIconItem key={id} icon={flag(c)} label={l} checked={prio === id} keepOpen onSelect={() => setPrio(id)} />
                  ))}
                </MenuIconRow>
              </MenuSection>
              <MenuSeparator />
              <MenuItem icon={<Icon name="bell" size={20} />}>Напоминания</MenuItem>
              <MenuItem icon={<Icon name="copy" size={20} />} end={<Icon name="chevronRight" />} keepOpen>Скопировать</MenuItem>
              <MenuSeparator />
              <MenuItem icon={<Icon name="trash" size={20} />} shortcut="⌘⌫" danger>Удалить</MenuItem>
            </Menu>
          </Demo>
        </DocSection>
      }
      api={
        <DocSection id="props" title="Свойства">
          <PropsTable
            rows={[
              ["MenuItem shortcut", "string", "—", "Серая подсказка клавиш справа: ⌘E"],
              ["MenuSection title", "string", "—", "Блок с жирным заголовком"],
              ["MenuSection shortcut", "string", "—", "Подсказка клавиши справа от заголовка"],
              ["MenuIconRow", "—", "—", "Ряд иконок-выборов внутри MenuSection"],
              ["MenuIconItem icon / label", "ReactNode / string", "—", "Иконка и имя (подсказка и диктор), label обязателен"],
              ["MenuIconItem checked", "boolean", "—", "Текущий выбор: рамка"],
              ["MenuIconItem keepOpen", "boolean", "—", "Не закрывать меню после выбора"],
            ]}
          />
        </DocSection>
      }
    />
  );
}

function StatusStory() {
  const words: Record<string, string> = {
    success: "Опубликован",
    warning: "Ждёт ответа",
    danger: "Просрочен",
    info: "Запланирован",
    muted: "В архиве",
    accent: "Новое",
  };
  return (
    <DocPage
      name="Status"
      status="v0.6 · черновик"
      lead={
        <>
          Слово про важное: состояние, шаг, приоритет, права, «Новое». Цвет помогает, смысл
          несёт слово. Заметнее Tag. Не кликается.
        </>
      }
      examplesToc={[
        ["tones", "Цвета"],
        ["icon", "С иконкой"],
        ["cut", "Длинный текст"],
      ]}
      apiToc={[["props", "Свойства"]]}
      also={[["tag", "Tag"], ["badge", "Badge"]]}
      examples={
        <>
          <DocSection
            id="tones"
            title="Цвета"
            about="success — готово, активно · warning — ждёт, риск · danger — сбой, просрочено · info — запланировано · muted — пауза, архив, черновик · accent — «Новое»."
          >
            <Demo code={STATUS_TONES.map((t) => `<Status tone="${t}">${words[t]}</Status>`).join("\n")}>
              {STATUS_TONES.map((t) => (
                <Status key={t} tone={t}>
                  {words[t]}
                </Status>
              ))}
            </Demo>
          </DocSection>
          <DocSection
            id="icon"
            title="С иконкой"
            about="Иконка 16 только там, где у неё общеизвестный смысл. Одного цвета мало: рядом всегда слово."
          >
            <Demo code={`<Status tone="success" icon={<Icon name="done" />}>Готово</Status>`}>
              <Status tone="success" icon={<Icon name="done" />}>
                Готово
              </Status>
              <Status tone="warning" icon={<Icon name="waiting" />}>
                Ждёт ответа
              </Status>
            </Demo>
          </DocSection>
          <DocSection
            id="cut"
            title="Длинный текст"
            about="Одна строка, до 200 px. Дальше текст обрезается с «…», полный остаётся в подсказке (title). Пиши коротко, с заглавной буквы только первое слово."
          >
            <Demo code={`<Status tone="info">Запланирован на следующий квартал после согласования</Status>`}>
              <Status tone="info">Запланирован на следующий квартал после согласования</Status>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <DocSection id="props" title="Свойства">
          <table className="doc-table">
            <thead>
              <tr>
                <th>Проп</th>
                <th>Что делает</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["tone", "success · warning · danger · info · muted (по умолчанию) · accent"],
                ["icon", "Иконка 16 перед текстом"],
                ["children", "Короткий текст, одна строка"],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td>
                    <code>{k}</code>
                  </td>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DocSection>
      }
    />
  );
}

function TagStory() {
  const [list, setList] = useState(["Школа", "Ремонт", "Отпуск"]);
  return (
    <DocPage
      name="Tag"
      status="v0.6 · черновик"
      lead={
        <>
          К чему относится вещь или по чему её сортируют: проект, категория, метка. Тихий:
          серый, маленький, прямоугольник, а не таблетка. Для состояния — Status, для числа —
          Badge.
        </>
      }
      examplesToc={[
        ["static", "Просто метка"],
        ["swatch", "С цветом проекта"],
        ["action", "Ссылка и кнопка"],
        ["remove", "Убираемый"],
        ["cut", "Длинный текст"],
      ]}
      apiToc={[["props", "Свойства"]]}
      also={[["status", "Status"], ["badge", "Badge"]]}
      examples={
        <>
          <DocSection id="static" title="Просто метка" about="По умолчанию не кликается.">
            <Demo code={`<Tag>Школа</Tag>`}>
              <Tag>Школа</Tag>
              <Tag icon={<Icon name="calendar" />}>Февраль</Tag>
            </Demo>
          </DocSection>
          <DocSection
            id="swatch"
            title="С цветом проекта"
            about="Точка перед текстом, только если цвет что-то значит (цвет проекта). Для красоты не нужна."
          >
            <Demo code={`<Tag swatch="#10b981">Ремонт</Tag>`}>
              <Tag swatch="#10b981">Ремонт</Tag>
              <Tag swatch="#3b82f6">Школа</Tag>
              <Tag swatch="#f97316">Отпуск</Tag>
            </Demo>
          </DocSection>
          <DocSection
            id="action"
            title="Ссылка и кнопка"
            about="С href или onClick вся метка кликается: например, показать всё с этой меткой."
          >
            <Demo code={`<Tag href="/tag/school">Школа</Tag>\n<Tag onClick={filter}>Ремонт</Tag>`}>
              <Tag href="#">Школа</Tag>
              <Tag onClick={() => {}}>Ремонт</Tag>
            </Demo>
          </DocSection>
          <DocSection
            id="remove"
            title="Убираемый"
            about="onRemove добавляет отдельную кнопку «закрыть». Для меток, которые человек добавил сам. Своё название кнопке даёт removeLabel."
          >
            <Demo code={`<Tag onRemove={drop}>Школа</Tag>`}>
              {list.map((t) => (
                <Tag key={t} onRemove={() => setList(list.filter((x) => x !== t))}>
                  {t}
                </Tag>
              ))}
              {list.length === 0 && (
                <Button variant="tertiary" size="s" onClick={() => setList(["Школа", "Ремонт", "Отпуск"])}>
                  Вернуть
                </Button>
              )}
            </Demo>
          </DocSection>
          <DocSection
            id="cut"
            title="Длинный текст"
            about="Одна строка, до 200 px, дальше «…», полный текст в подсказке."
          >
            <Demo code={`<Tag>Очень длинное название проекта для проверки обрезки</Tag>`}>
              <Tag>Очень длинное название проекта для проверки обрезки</Tag>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <DocSection id="props" title="Свойства">
          <table className="doc-table">
            <thead>
              <tr>
                <th>Проп</th>
                <th>Что делает</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["children", "Короткий текст, одна строка"],
                ["swatch", "Цвет проекта: точка перед текстом"],
                ["icon", "Иконка 16 перед текстом"],
                ["href / onClick", "Вся метка — ссылка или кнопка"],
                ["onRemove", "Кнопка «закрыть»; removeLabel — её название"],
                ["linkAs", "Компонент ссылки (next/link)"],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td>
                    <code>{k}</code>
                  </td>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DocSection>
      }
    />
  );
}

function BadgeStory() {
  return (
    <DocPage
      name="Badge"
      status="v0.1 · черновик"
      lead={
        <>
          Число: сколько чего. Только счётчики (count, neutral, dark, plain). Слово про
          состояние или «Новое» — это Status, к чему относится — Tag. Статусные виды,
          accent и tag у Badge ещё работают, но устарели.
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["variants", "Вид"],
        ["status", "Статусы"],
        ["group", "BadgeGroup (тест)"],
        ["inside", "Внутри других элементов"],
      ]}
      apiToc={[["props", "Свойства"]]}
      also={[["button", "Button"]]}
      examples={
        <>
          <BadgePlay />
          <DocSection
            id="variants"
            title="Вид"
            about="accent — «Новое». count — счётчик в кнопке. neutral и dark — счётчик у типа в статистике: серый в покое, тёмный у выбранного."
          >
            <Demo
              code={BADGE_VARIANTS.map(
                (v) =>
                  `<Badge variant="${v}">${v === "accent" ? "Новое" : v === "count" ? "2" : "42"}</Badge>`,
              ).join("\n")}
              tokens={[
                "--ob-bg-accent",
                "--ob-text-on-accent",
                "--ob-bg-muted-hover",
                "--ob-text-muted",
                "--ob-bg-selected",
                "--ob-bg-page",
              ]}
            >
              {BADGE_VARIANTS.map((v) => (
                <Badge key={v} variant={v}>
                  {v === "accent" ? "Новое" : v === "count" ? "2" : "42"}
                </Badge>
              ))}
            </Demo>
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Вид</th>
                  <th>Размер</th>
                  <th>Шрифт</th>
                  <th>Сейчас на сайте</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>accent</code>
                  </td>
                  <td>20</td>
                  <td>12 / 700</td>
                  <td>
                    <code>news-hero__badge</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>count</code>
                  </td>
                  <td>18</td>
                  <td>11 / 700</td>
                  <td>
                    <code>col-filter__count</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>neutral</code>
                  </td>
                  <td>29</td>
                  <td>13 / 800</td>
                  <td>
                    <code>stats__kind-count</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>dark</code>
                  </td>
                  <td>29</td>
                  <td>13 / 800</td>
                  <td>
                    <code>stats__kind-count</code> выбранный
                  </td>
                </tr>
              </tbody>
            </table>
          </DocSection>
          <DocSection
            id="status"
            title="Статусы"
            about="Слово на мягкой плашке: статус проекта, состояние задачи. Смысл — в слове, цвет только помогает. Пять тонов на всё: не заводи новый цвет под новый статус, выбери ближайший смысл."
          >
            <Demo
              code={`<Badge variant="success">Готово</Badge>
<Badge variant="warning">Ждёт</Badge>
<Badge variant="danger">Просрочено</Badge>
<Badge variant="info">Запланировано</Badge>
<Badge variant="muted">На паузе</Badge>`}
              tokens={[
                "--ob-bg-success-soft",
                "--ob-text-accent",
                "--ob-bg-warning-soft",
                "--ob-text-warning",
                "--ob-bg-danger-soft",
                "--ob-text-danger-strong",
                "--ob-bg-info-soft",
                "--ob-text-info",
                "--ob-bg-muted",
                "--ob-text-secondary",
              ]}
              white
            >
              {BADGE_STATUSES.map((v) => (
                <Badge key={v} variant={v}>
                  {STATUS_WORDS[v]}
                </Badge>
              ))}
            </Demo>
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Тон</th>
                  <th>Смысл</th>
                  <th>Примеры</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ["success", "сделано, идёт хорошо", "Готово, В работе, Активен"],
                    ["warning", "ждёт, под угрозой", "Ждёт ответа, Скоро срок"],
                    ["danger", "сломано, просрочено", "Просрочено, Ошибка"],
                    ["info", "впереди, новое", "Запланировано, Новый"],
                    ["muted", "стоит, неактивно", "На паузе, Черновик, Архив"],
                  ] as const
                ).map(([v, m, e]) => (
                  <tr key={v}>
                    <td>
                      <code>{v}</code>
                    </td>
                    <td>{m}</td>
                    <td>{e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DocSection>
          <DocSection
            id="group"
            title="BadgeGroup — тест"
            about="Эксперимент: плашка-объявление. Одна новость и, если нужно, куда по ней перейти. Не статус и не счётчик, для них Badge. Без href / onClick статична, с ними вся плашка — ссылка или кнопка."
          >
            <div style={{ display: "grid", gap: 16, justifyItems: "start" }}>
              <BadgeGroup icon={<Icon name="tasks" />} iconTile>39 обновлений</BadgeGroup>
              <BadgeGroup icon={<Icon name="tasks" />} arrow href="#">39 обновлений</BadgeGroup>
              <BadgeGroup split action="Узнать больше" href="#">Автоматизация</BadgeGroup>
              <BadgeGroup dot action="Посмотреть" onClick={() => {}}>100+ разделов добавлено</BadgeGroup>
              <BadgeGroup size="s" dot>Новое</BadgeGroup>
              <BadgeGroup size="s" icon={<Icon name="time" />} arrow href="#">Обновлено сегодня</BadgeGroup>
            </div>
          </DocSection>
          <DocSection
            id="inside"
            title="Внутри других элементов"
            about="Бейдж не знает, где стоит, — позицию задаёт родитель."
          >
            <Demo
              code={`<Button variant="secondary" size="m">\n  Шаблон <Badge variant="count">2</Badge>\n</Button>`}
              tokens={["--ob-bg-accent"]}
            >
              <Button variant="secondary" size="m">
                Шаблон <Badge variant="count">2</Badge>
              </Button>
              <span className="doc-inline">
                Что нового <Badge>Новое</Badge>
              </span>
            </Demo>
          </DocSection>
        </>
      }
      api={
        <DocSection id="props" title="Свойства">
          <PropsTable
            rows={[
              [
                "variant",
                '"accent" | "count" | "neutral" | "dark"',
                '"accent"',
                "Вид и размер.",
              ],
              ["children", "ReactNode", "—", "Текст или число."],
            ]}
          />
        </DocSection>
      }
    />
  );
}

/* ---------- Glass modal ---------- */

function ModalExample({
  label,
  content,
  footer,
  icon = "type",
  title = "Анна Смирнова",
  design = "newyear",
}: {
  label: string;
  content: Content;
  footer: Footer;
  icon?: keyof typeof MODAL_ICONS | "none";
  title?: string;
  design?: GiftStyleId;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const certWidth = 720;
  return (
    <>
      <Button size="m" variant="secondary" onClick={() => setOpen(true)}>
        {label}
      </Button>
      {open && (
        <GlassModal
          title={title}
          icon={icon === "none" ? undefined : MODAL_ICONS[icon]}
          closeLabel="Закрыть"
          onClose={close}
          className="admin"
          footer={
            footer === "meta" ? (
              <div className="gm__meta">
                <span>Вы (локально)</span>
                <span>11 дек., 12:40</span>
                <span>PDF</span>
              </div>
            ) : footer === "buttons" ? (
              <div className="gm__actions">
                <Button variant="tertiary" size="m" onClick={close}>
                  Отмена
                </Button>
                <Button size="m" onClick={close}>
                  Сохранить
                </Button>
              </div>
            ) : undefined
          }
        >
          {content === "certificate" && (
            <div
              className="stats__dialog-frame"
              style={{
                width: certWidth,
                height: (certWidth * CERT_HEIGHT) / CERT_WIDTH,
              }}
            >
              <Certificate
                options={{
                  kind: "gift",
                  styleId: design,
                  lang: "ru",
                  data: sampleGift("ru"),
                }}
                label="Сертификат"
                errorText="Не загрузилось"
                pixelWidth={certWidth * (window.devicePixelRatio || 1)}
                style={{ display: "block", width: "100%", height: "100%" }}
              />
            </div>
          )}
          {content === "form" && (
            <div className="kit__form">
              <Fields>
                <Field label="Кому" defaultValue="Анна Смирнова" />
                <Field
                  label="Пожелание"
                  optional="необязательно"
                  placeholder="Например: С днём рождения!"
                />
              </Fields>
            </div>
          )}
          {content === "message" && (
            <div className="kit__message">
              <h3>Готово, сертификат скачан</h3>
              <p>Файл сохранён в «Загрузки». Если не скачалось — нажми ещё раз.</p>
              <Button onClick={close}>Закрыть</Button>
            </div>
          )}
        </GlassModal>
      )}
    </>
  );
}

/** Title icons of the glass modal: the certificate's type picture (site) or the kit's line icons */
const MODAL_ICONS = {
  type: (
    <span className="kind-icon">
      <GiftIcon />
    </span>
  ),
  ...GlassIcons,
};

function ModalStory() {
  const [title, setTitle] = useState("Анна Смирнова");
  const [icon, setIcon] = useState<keyof typeof MODAL_ICONS | "none">("type");
  const [content, setContent] = useState<Content>("certificate");
  const [footer, setFooter] = useState<Footer>("meta");
  const [design, setDesign] = useState<GiftStyleId>("newyear");
  return (
    <DocPage
      name="Glass modal"
      status="v0.2 · на сайте в статистике"
      lead={
        <>
          Окно поверх страницы: светлая «стеклянная» рамка с заголовком, белая панель
          внутри и подвал на рамке. Страница за окном размывается. Уже открывает
          просмотр сертификата в статистике.
        </>
      }
      examplesToc={[
        ["preview", "Просмотр"],
        ["form", "Форма"],
        ["message", "Сообщение"],
        ["footer", "Подвал"],
        ["playground", "Песочница"],
      ]}
      apiToc={[
        ["props", "Свойства"],
        ["behaviour", "Поведение"],
      ]}
      also={[
        ["button", "Button"],
        ["iconbutton", "IconButton"],
      ]}
      examples={
        <>
          <DocSection
            id="preview"
            title="Просмотр"
            about="Главный сценарий: показать сертификат крупно. Подвал — кто, когда, формат."
          >
            <Demo
              code={`<GlassModal\n  title="Анна Смирнова"\n  icon={<GiftIcon />}\n  closeLabel="Закрыть"\n  onClose={close}\n  footer={<div className="gm__meta">…</div>}\n>\n  <CertificatePreview />\n</GlassModal>`}
              tokens={[
                "--ob-bg-glass",
                "--ob-shadow-glass",
                "--ob-bg-glass-backdrop",
                "--ob-bg-surface",
                "--ob-shadow-inset-card",
                "--ob-text-decor",
              ]}
            >
              <ModalExample
                label="Открыть просмотр"
                content="certificate"
                footer="meta"
              />
            </Demo>
          </DocSection>
          <DocSection
            id="form"
            title="Форма"
            about="Поля на белой панели, кнопки — в подвале на рамке."
          >
            <Demo
              code={`<GlassModal title="Новый подарочный" footer={<Actions />}>\n  <Fields>…</Fields>\n</GlassModal>`}
              tokens={["--ob-bg-surface"]}
            >
              <ModalExample
                label="Открыть форму"
                content="form"
                footer="buttons"
                title="Новый подарочный"
                icon="download"
              />
            </Demo>
          </DocSection>
          <DocSection
            id="message"
            title="Сообщение"
            about="Короткий итог действия и одна кнопка."
          >
            <Demo
              code={`<GlassModal title="Скачано">\n  <h3>Готово, сертификат скачан</h3>\n  <Button onClick={close}>Закрыть</Button>\n</GlassModal>`}
              tokens={["--ob-bg-surface"]}
            >
              <ModalExample
                label="Открыть сообщение"
                content="message"
                footer="none"
                title="Скачано"
                icon="download"
              />
            </Demo>
          </DocSection>
          <DocSection
            id="footer"
            title="Подвал"
            about={
              <>
                Без подвала, с мета-строкой (разделители «·» —{" "}
                <code>--ob-text-decor</code>) или с кнопками.
              </>
            }
          >
            <Demo
              code={`footer={<div className="gm__meta"><span>Вы</span><span>11 дек.</span></div>}\nfooter={<div className="gm__actions">…</div>}`}
              tokens={["--ob-text-muted", "--ob-text-decor"]}
            >
              <ModalExample label="Без подвала" content="certificate" footer="none" />
              <ModalExample label="С мета" content="certificate" footer="meta" />
              <ModalExample label="С кнопками" content="form" footer="buttons" />
            </Demo>
          </DocSection>
          <DocSection id="playground" title="Песочница" about="Собери любое окно.">
            <div className="doc-play">
              <form
                className="kit__controls admin"
                onSubmit={(e) => e.preventDefault()}
              >
                <label>
                  Заголовок
                  <input value={title} onChange={(e) => setTitle(e.target.value)} />
                </label>
                <Choice
                  label="Иконка"
                  value={icon}
                  options={["type", "download", "trash", "none"]}
                  onChange={setIcon}
                />
                <Choice
                  label="Содержимое"
                  value={content}
                  options={["certificate", "form", "message"]}
                  onChange={setContent}
                />
                {content === "certificate" && (
                  <Choice
                    label="Шаблон"
                    value={design}
                    options={DESIGNS}
                    onChange={setDesign}
                  />
                )}
                <Choice
                  label="Подвал"
                  value={footer}
                  options={["none", "meta", "buttons"]}
                  onChange={setFooter}
                />
              </form>
              <Demo
                code={`<GlassModal\n  title="${title}"${icon !== "none" ? `\n  icon={GlassIcons.${icon}}` : ""}\n  closeLabel="Закрыть"\n  onClose={close}${footer !== "none" ? "\n  footer={…}" : ""}\n>\n  …\n</GlassModal>`}
                tokens={["--ob-bg-glass", "--ob-bg-surface"]}
              >
                <ModalExample
                  key={`${title}${icon}${content}${footer}${design}`}
                  label="Открыть окно"
                  content={content}
                  footer={footer}
                  icon={icon}
                  title={title}
                  design={design}
                />
              </Demo>
            </div>
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="props" title="Свойства">
            <PropsTable
              rows={[
                ["title", "ReactNode", "—", "Заголовок на рамке."],
                [
                  "icon",
                  "ReactNode",
                  "—",
                  "Иконка 16px слева от заголовка. Готовые — GlassIcons.",
                ],
                ["footer", "ReactNode", "—", "Подвал на рамке: мета или кнопки."],
                ["closeLabel", "string", "—", "Подпись крестика для скринридера."],
                [
                  "width",
                  "number",
                  "—",
                  "Ширина белой панели, px. Рамка растёт вокруг.",
                ],
                ["onClose", "() => void", "—", "Вызывается после анимации закрытия."],
                ["className", "string", "—", "Класс на <dialog>."],
                ["children", "ReactNode", "—", "Содержимое белой панели."],
              ]}
            />
          </DocSection>
          <DocSection id="behaviour" title="Поведение">
            <ul className="doc-list">
              <li>
                Открывается сразу при появлении в разметке — настоящий{" "}
                <code>&lt;dialog&gt;</code>, фокус внутри.
              </li>
              <li>Закрывают крестик, Esc и клик мимо окна.</li>
              <li>
                Появляется за 200 мс с лёгким увеличением, закрывается быстрее — за 150.
              </li>
              <li>Если в системе «меньше движения» — закрывается сразу.</li>
            </ul>
          </DocSection>
        </>
      }
    />
  );
}

/** «Песочница» shell: chips on top, live demo + code below (same as Button's) */
function Play({
  controls,
  code,
  tokens,
  white,
  wide,
  children,
}: {
  controls: ReactNode;
  code: string;
  tokens: string[];
  white?: boolean;
  /** Controls above the preview, the preview full width (tables) */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <DocSection
      id="play"
      title="Песочница"
      about="Переключай свойства — превью и код меняются сразу."
    >
      <div className={`doc-play${wide ? " doc-play--wide" : ""}`}>
        <form className="kit__controls admin" onSubmit={(e) => e.preventDefault()}>
          {controls}
        </form>
        <Demo white={white} code={code} tokens={tokens}>
          {children}
        </Demo>
      </div>
    </DocSection>
  );
}

const YES_NO = ["нет", "да"] as const;
type YesNo = (typeof YES_NO)[number];

function IconButtonPlay() {
  const [variant, setVariant] = useState<"tile" | "ghost" | "danger" | "primary">(
    "tile",
  );
  const [shape, setShape] = useState<"square" | "round">("square");
  const [size, setSize] = useState<"свой" | "s" | "m" | "l">("свой");
  const [dot, setDot] = useState<YesNo>("нет");
  const [disabled, setDisabled] = useState<YesNo>("нет");
  const icon =
    variant === "danger"
      ? "trash"
      : variant === "ghost"
        ? "close"
        : variant === "primary"
          ? "add"
          : "help";
  const props = [
    variant !== "tile" && `variant="${variant}"`,
    shape === "round" && `shape="round"`,
    size !== "свой" && `size="${size}"`,
    `label="Действие"`,
    dot === "да" && "dot",
    disabled === "да" && "disabled",
  ].filter(Boolean);
  return (
    <Play
      controls={
        <>
          <Choice
            label="Вид"
            value={variant}
            options={["tile", "ghost", "danger", "primary"]}
            onChange={setVariant}
          />
          <Choice
            label="Форма"
            value={shape}
            options={["square", "round"]}
            onChange={setShape}
          />
          <Choice
            label="Размер"
            value={size}
            options={["свой", "s", "m", "l"]}
            onChange={setSize}
          />
          <Choice label="Точка" value={dot} options={YES_NO} onChange={setDot} />
          <Choice
            label="Disabled"
            value={disabled}
            options={YES_NO}
            onChange={setDisabled}
          />
        </>
      }
      code={`<IconButton ${props.join(" ")}>\n  <Icon name="${icon}" size={20} />\n</IconButton>`}
      tokens={[
        "--ob-bg-surface",
        "--ob-shadow-md",
        "--ob-text-subtle",
        "--ob-bg-danger-soft",
      ]}
    >
      <IconButton
        variant={variant}
        shape={shape}
        size={size === "свой" ? undefined : size}
        label="Действие"
        dot={dot === "да"}
        disabled={disabled === "да"}
      >
        <Icon name={icon} size={20} />
      </IconButton>
    </Play>
  );
}

const TABLE_ROWS = [
  {
    name: "Отчёт за квартал",
    who: "Анна Белова",
    kind: "Документ",
    size: 128,
    date: "12.05.2026",
    code: "A-1042",
    note: "Черновик для обсуждения на встрече",
  },
  {
    name: "Фотографии с выезда",
    who: "Олег Карпов",
    kind: "Папка",
    size: 2048,
    date: "09.05.2026",
    code: "B-2210",
    note: "",
  },
  {
    name: "План на месяц",
    who: "Мария Лесная",
    kind: "Таблица",
    size: 36,
    date: "02.05.2026",
    code: "C-0007",
    note: "Обновлять каждую пятницу",
  },
];

function TablePlay() {
  const [actions, setActions] = useState<YesNo>("да");
  const [busy, setBusy] = useState<YesNo>("нет");
  const [empty, setEmpty] = useState<YesNo>("нет");
  const rows = empty === "да" ? [] : TABLE_ROWS;
  return (
    <Play
      wide
      controls={
        <>
          <Choice
            label="Действия"
            value={actions}
            options={YES_NO}
            onChange={setActions}
          />
          <Choice label="Загрузка" value={busy} options={YES_NO} onChange={setBusy} />
          <Choice label="Пусто" value={empty} options={YES_NO} onChange={setEmpty} />
        </>
      }
      code={`<Table label="Файлы"${busy === "да" ? " busy" : ""}${empty === "да" ? ' empty="Ничего не нашлось"' : ""}>
  <thead>
    <tr>
      <th>Название</th>
      <th>Автор</th>
      <th className="ob-table__num">Размер, КБ</th>
      <th className="ob-table__num">Изменён</th>${
        actions === "да"
          ? `
      <th className="ob-table__actions"><span className="visually-hidden">Действия</span></th>`
          : ""
      }
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="ob-table__primary">
        <TableTitle start={<Icon name="tasks" size={20} />} title="Отчёт за квартал" sub="Документ · A-1042" />
      </td>
      <td data-label="Автор">Анна Белова</td>
      <td className="ob-table__num" data-label="Размер, КБ">128</td>
      <td className="ob-table__num ob-table__muted" data-label="Изменён">12.05.2026</td>${
        actions === "да"
          ? `
      <td className="ob-table__actions">
        <Button variant="tertiary" size="s">Открыть</Button>
      </td>`
          : ""
      }
    </tr>
  </tbody>
</Table>`}
      tokens={[
        "--ob-bg-surface",
        "--ob-bg-muted",
        "--ob-bg-subtle",
        "--ob-text",
        "--ob-text-muted",
        "--ob-radius-3xl",
        "--ob-radius-lg",
      ]}
    >
      <div className="table-story">
        <Table
          label="Файлы"
          busy={busy === "да"}
          empty={rows.length ? undefined : "Ничего не нашлось"}
        >
          <thead>
            <tr>
              <th>Название</th>
              <th>Автор</th>
              <th className="ob-table__num">Размер, КБ</th>
              <th>Код</th>
              <th>Заметка</th>
              <th className="ob-table__num">Изменён</th>
              {actions === "да" && (
                <th className="ob-table__actions">
                  <span className="visually-hidden">Действия</span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.code}>
                <td className="ob-table__primary">
                  <TableTitle
                    start={<Icon name="tasks" size={20} />}
                    title={r.name}
                    sub={`${r.kind} · ${r.code}`}
                  />
                </td>
                <td data-label="Автор">{r.who}</td>
                <td className="ob-table__num" data-label="Размер, КБ">
                  {r.size}
                </td>
                <td className="ob-table__mono" data-label="Код">
                  {r.code}
                </td>
                <td
                  className="ob-table__clip"
                  data-label="Заметка"
                  title={r.note || undefined}
                >
                  {r.note}
                </td>
                <td className="ob-table__num ob-table__muted" data-label="Изменён">
                  {r.date}
                </td>
                {actions === "да" && (
                  <td className="ob-table__actions">
                    <IconButton
                      variant="danger"
                      label={`Удалить: ${r.name}`}
                      title="Удалить"
                    >
                      <Icon name="trash" size={20} />
                    </IconButton>
                    <Button variant="tertiary" size="s">
                      Открыть
                    </Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </Play>
  );
}

function TableStory() {
  return (
    <DocPage
      name="Table"
      status="v0.1 · черновик"
      lead={
        <>
          Таблица из статистики один в один: белая карточка, серая шапка со скруглением,
          строка подсвечивается под мышью, числа справа ровными цифрами, кнопки
          закреплены у правого края. На телефоне каждая строка становится карточкой
          «подпись … значение».
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["cells", "Виды ячеек"],
        ["phone", "На телефоне"],
        ["when", "Когда что брать"],
      ]}
      apiToc={[
        ["props", "Table"],
        ["title-props", "TableTitle"],
        ["a11y", "Доступность"],
      ]}
      also={[
        ["list", "List · ListItem"],
        ["button", "Button"],
      ]}
      examples={
        <>
          <TablePlay />
          <DocSection
            id="cells"
            title="Виды ячеек"
            about="Внутри обычная разметка table / thead / tbody. Вид ячейки задаёт класс."
          >
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Класс</th>
                  <th>Для чего</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    [
                      "ob-table__primary",
                      "Название строки (TableTitle). На телефоне — заголовок карточки",
                    ],
                    [
                      "ob-table__num",
                      "Числа и даты: по правому краю, цифры одной ширины",
                    ],
                    ["ob-table__mono", "Коды: цифры одной ширины, чуть разрежены"],
                    ["ob-table__muted", "Второстепенное значение серым"],
                    [
                      "ob-table__clip",
                      "Длинный текст обрезается «…», полный — в title",
                    ],
                    [
                      "ob-table__actions",
                      "Кнопки: закреплены справа при прокрутке вбок",
                    ],
                  ] as const
                ).map(([c, d]) => (
                  <tr key={c}>
                    <td>
                      <code>{c}</code>
                    </td>
                    <td>{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DocSection>
          <DocSection
            id="phone"
            title="На телефоне"
            about="До 600px шапка прячется, строка становится белой карточкой на сером фоне страницы. Сверху — название (ob-table__primary) и кнопки, ниже строки «подпись … значение»: подпись берётся из data-label ячейки. Пустые ячейки на карточке не показываются. Проверить: сузь окно."
          >
            <span />
          </DocSection>
          <DocSection
            id="when"
            title="Когда что брать"
            about="Таблица — когда значения сравнивают по столбцам и колонок больше двух-трёх. Перечень, где у строки название и пара подробностей, — это List · ListItem."
          >
            <span />
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="props" title="Table">
            <PropsTable
              rows={[
                ["label", "string", "—", "Название таблицы для скринридера"],
                ["busy", "boolean", "false", "Загрузка: строки бледнеют, aria-busy"],
                ["empty", "ReactNode", "—", "Текст под шапкой, когда строк нет"],
                ["children", "thead + tbody", "—", "Обычная разметка таблицы"],
              ]}
            />
          </DocSection>
          <DocSection id="title-props" title="TableTitle">
            <PropsTable
              rows={[
                ["title", "ReactNode", "—", "Название, жирное"],
                ["sub", "ReactNode", "—", "Серая вторая строка"],
                ["start", "ReactNode", "—", "Иконка или аватар слева"],
              ]}
            />
          </DocSection>
          <DocSection
            id="a11y"
            title="Доступность"
            about="Это настоящая таблица: скринридер читает заголовки столбцов. У колонки с кнопками пустой заголовок — подпиши его visually-hidden. У кнопок в строке — label с названием строки («Удалить: Отчёт за квартал»)."
          >
            <span />
          </DocSection>
        </>
      }
    />
  );
}

const STATUS_WORDS = {
  success: "Готово",
  warning: "Ждёт",
  danger: "Просрочено",
  info: "Запланировано",
  muted: "На паузе",
} as const;

function TimeDemo() {
  const [time, setTime] = useState("09:30");
  const [step, setStep] = useState<"15" | "30" | "60">("30");
  return (
    <Demo
      code={`<TimeField label="Время" value={time} onChange={setTime} step={${step}} />`}
      tokens={["--ob-bg-surface", "--ob-bg-muted", "--ob-shadow-lg"]}
      white
    >
      <div className="date-story time-demo">
        <Choice
          label="Шаг, мин"
          value={step}
          options={["15", "30", "60"]}
          onChange={setStep}
        />
        <TimeField
          label="Время"
          value={time}
          onChange={setTime}
          step={Number(step)}
          hint={time ? `Значение: "${time}"` : "Без времени"}
        />
      </div>
    </Demo>
  );
}

function QuickAddDemo() {
  const [project, setProject] = useState("a");
  const [text, setText] = useState("");
  return (
    <Demo
      code={`<Field
  label="Новая задача"
  placeholder="Что сделать?"
  start={<Icon name="add" size={20} />}
  end={
    <>
      <Select label="Проект" options={projects} value={project} onChange={…} />
      <Button size="s">Добавить</Button>
    </>
  }
/>
<Field label="Длительность" type="number" end="мин" />`}
      tokens={["--ob-border", "--ob-focus-ring", "--ob-bg-muted"]}
      white
    >
      <div className="date-story">
        <Field
          label="Новая задача"
          placeholder="Что сделать?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          start={<Icon name="add" size={20} />}
          end={
            <>
              <Select
                label="Проект"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                options={[
                  { value: "a", label: "Первый" },
                  { value: "b", label: "Второй" },
                ]}
              />
              <Button size="s" disabled={!text.trim()} onClick={() => setText("")}>
                Добавить
              </Button>
            </>
          }
        />
        <Field label="Длительность" type="number" defaultValue={45} end="мин" />
      </div>
    </Demo>
  );
}

const TOOLBAR_STATUSES = [
  { value: "", label: "Все статусы" },
  { value: "work", label: "В работе" },
  { value: "pause", label: "На паузе" },
  { value: "done", label: "Готово" },
];

function ToolbarDemo({
  size,
  surface,
}: {
  size: ToolbarSize;
  surface: "page" | "white";
}) {
  const [filter, setFilter] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  return (
    <Toolbar
      title="Проекты"
      count={6}
      size={size}
      surface={surface}
      action={
        <Button variant="tertiary" icon={<Icon name="add" size={16} />}>
          Проект
        </Button>
      }
    >
      <Select
        label="Статус проектов"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        options={TOOLBAR_STATUSES}
      />
      <ObSegmented
        label="Вид"
        iconOnly
        value={view}
        onChange={setView}
        options={[
          {
            value: "grid",
            label: "Карточки",
            icon: <Icon name="viewGrid" size={20} />,
          },
          { value: "list", label: "Список", icon: <Icon name="viewList" size={16} /> },
        ]}
      />
    </Toolbar>
  );
}

function ToolbarStory() {
  const [size, setSize] = useState<ToolbarSize>("m");
  return (
    <DocPage
      name="Toolbar"
      status="v0.2 · черновик"
      lead={
        <>
          Шапка над списком: заголовок, счётчик, главное действие и справа фильтры с
          видом. Toolbar сам ставит компонентам внутри один размер и правильный вид для
          фона — собрать ряд неправильно не получится.
        </>
      }
      examplesToc={[
        ["page", "На сером фоне"],
        ["white", "В белом контейнере"],
        ["rules", "Что Toolbar делает сам"],
      ]}
      apiToc={[["toolbar-props", "Toolbar"]]}
      also={[
        ["button", "Button"],
        ["segmented", "Segmented"],
        ["field", "Select"],
      ]}
      examples={
        <>
          <DocSection
            id="page"
            title="На сером фоне"
            about="Список на странице. Действие — плоская tertiary, фильтр — Select inline (выглядит как кнопка), вид — Segmented floating с тенью. Весь ряд одной высоты."
          >
            <Choice
              label="Размер ряда"
              value={size}
              options={["s", "m", "l"] as const}
              onChange={setSize}
            />
            <Demo
              code={`<Toolbar title="Проекты" count={6} size="${size}"
  action={<Button variant="tertiary" icon={<Icon name="add" size={16} />}>Проект</Button>}>
  <Select label="Статус проектов" value={filter} onChange={…} options={statuses} />
  <Segmented label="Вид" iconOnly value={view} onChange={setView}
    options={[{ value: "grid", label: "Карточки", icon: <Icon name="viewGrid" size={20} /> }, …]} />
</Toolbar>`}
              tokens={["--ob-size-m", "--ob-shadow-floating", "--ob-font-size-xl"]}
            >
              <div className="toolbar-story">
                <ToolbarDemo size={size} surface="page" />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="white"
            title="В белом контейнере"
            about='Над таблицей в белой панели — surface="white": плоские кнопки и фильтр становятся серыми, Segmented — обычный.'
          >
            <Demo
              white
              code={`<Toolbar title="Проекты" count={6} surface="white" action={…}>…</Toolbar>`}
              tokens={["--ob-bg-muted", "--ob-bg-muted-hover"]}
            >
              <div className="toolbar-story">
                <ToolbarDemo size="m" surface="white" />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="rules"
            title="Что Toolbar делает сам"
            about="Свои size и variant у компонентов внутри можно не писать."
          >
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Внутри Toolbar</th>
                  <th>На сером (page)</th>
                  <th>В белом (white)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Button, IconButton</td>
                  <td>размер ряда; primary / secondary — предупреждение в консоли</td>
                  <td>размер ряда; tertiary серая</td>
                </tr>
                <tr>
                  <td>Select</td>
                  <td>inline: белая кнопка со стрелкой</td>
                  <td>inline: серая кнопка со стрелкой</td>
                </tr>
                <tr>
                  <td>Segmented</td>
                  <td>floating, с тенью</td>
                  <td>default, серая дорожка</td>
                </tr>
              </tbody>
            </table>
          </DocSection>
        </>
      }
      api={
        <DocSection id="toolbar-props" title="Toolbar">
          <PropsTable
            rows={[
              ["title", "ReactNode", "—", "Заголовок списка (h2)"],
              ["count", "number", "—", "Сколько элементов, рядом с заголовком"],
              [
                "action",
                "ReactNode",
                "—",
                "Главное действие сразу после заголовка, tertiary",
              ],
              ["children", "ReactNode", "—", "Справа: Select, Segmented, IconButton"],
              ["size", '"s" | "m" | "l"', '"m"', "Одна высота на весь ряд"],
              [
                "surface",
                '"page" | "white"',
                '"page"',
                "Серый фон страницы или белый контейнер",
              ],
              ["level", "2 | 3", "2", "Уровень заголовка"],
            ]}
          />
        </DocSection>
      }
    />
  );
}

function CardStory() {
  const [done, setDone] = useState(7);
  const [opened, setOpened] = useState("—");
  return (
    <DocPage
      name="Card · EmptyState · Progress"
      status="v0.1 · черновик"
      lead={
        <>
          Карточка держит одну вещь: проект, группу, настройку. Пустое состояние
          говорит, что здесь будет и как начать. Прогресс — сколько сделано.
        </>
      }
      examplesToc={[
        ["card", "Card"],
        ["card-action", "Карточка-ссылка"],
        ["empty", "EmptyState"],
        ["progress", "Progress"],
        ["when", "Когда что брать"],
      ]}
      apiToc={[
        ["card-props", "Card"],
        ["empty-props", "EmptyState"],
        ["progress-props", "Progress"],
      ]}
      also={[
        ["list", "List · ListItem"],
        ["badge", "Badge"],
      ]}
      examples={
        <>
          <DocSection
            id="card"
            title="Card"
            about="Белая на сером фоне страницы (surface) или серая на белой панели (muted). Отступ m — 16, в списках карточек; l — 24, одна карточка на странице. Голова — название, серая строка, справа Badge или кнопка."
          >
            <Demo
              code={`<Card title="Первый проект" meta="12 задач · до 30 мая" end={<Badge variant="success">В работе</Badge>}>
  <Progress value={7} max={12} label="Задачи" />
</Card>`}
              tokens={["--ob-bg-surface", "--ob-radius-2xl", "--ob-space-4"]}
            >
              <div className="card-story">
                <Card
                  title="Первый проект"
                  meta="12 задач · до 30 мая"
                  end={<Badge variant="success">В работе</Badge>}
                >
                  <Progress value={done} max={12} label="Задачи" />
                </Card>
                <Card
                  title="Второй проект"
                  meta="Без срока"
                  end={<Badge variant="muted">На паузе</Badge>}
                >
                  <Progress value={2} max={9} label="Задачи" />
                </Card>
              </div>
            </Demo>
            <div className="date-story">
              <Choice
                label="Сделано в первом"
                value={String(done)}
                options={["0", "3", "7", "12"]}
                onChange={(v) => setDone(Number(v))}
              />
            </div>
          </DocSection>
          <DocSection
            id="card-action"
            title="Карточка-ссылка"
            about="С onClick или href нажимается вся карточка; кнопки внутри работают сами по себе. Наведение — лёгкая тень, нажатие — чуть сжимается."
          >
            <Demo
              code={`<Card title="Третий проект" meta="Открыть" onClick={open} end={<IconButton …/>} />`}
              tokens={["--ob-shadow-sm", "--ob-focus-ring"]}
            >
              <div className="card-story">
                <Card
                  title="Третий проект"
                  meta={`Открыто: ${opened}`}
                  onClick={() => setOpened("карточка")}
                  end={
                    <Tooltip content="Удалить">
                      <IconButton
                        variant="danger"
                        label="Удалить проект"
                        onClick={() => setOpened("кнопка удаления")}
                      >
                        <Icon name="trash" size={20} />
                      </IconButton>
                    </Tooltip>
                  }
                />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="empty"
            title="EmptyState"
            about="Что здесь будет + как начать. s — внутри списка или карточки, m — вся страница или панель. Одна кнопка, не больше."
          >
            <Demo
              code={`<EmptyState icon={<Icon name="tasks" size={20} />} title="Задач нет"
  text="Добавьте первую — она появится здесь." action={<Button size="m">Добавить</Button>} />`}
              tokens={["--ob-bg-muted", "--ob-text-muted", "--ob-space-16"]}
              white
            >
              <div className="card-story">
                <EmptyState
                  icon={<Icon name="tasks" size={20} />}
                  title="Задач нет"
                  text="Добавьте первую — она появится здесь."
                  action={
                    <Button size="m" variant="secondary">
                      Добавить
                    </Button>
                  }
                />
                <Card tone="muted" title="Маленькое">
                  <EmptyState size="s" title="Пусто" text="Здесь пока ничего нет." />
                </Card>
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="progress"
            title="Progress"
            about="m — полоса 8 с подписью и «7 из 12» (при max = 100 — проценты). s — тонкая полоса 4 без текста, в углу карточки. Зелёная и когда полная: готово — хорошая новость."
          >
            <Demo
              code={`<Progress value={7} max={12} label="Задачи" />
<Progress value={58} label="Загрузка" />
<Progress size="s" value={3} max={4} />`}
              tokens={["--ob-bg-accent", "--ob-bg-muted"]}
              white
            >
              <div className="date-story">
                <Progress value={7} max={12} label="Задачи" />
                <Progress value={58} label="Загрузка" />
                <Progress size="s" value={3} max={4} label="Короткая" />
              </div>
            </Demo>
          </DocSection>
          <DocSection
            id="when"
            title="Когда что брать"
            about="Перечень однотипных строк — List. Одна вещь с несколькими частями (голова, прогресс, кнопки) — Card. Карточки в ряд или сеткой — Card. Нет данных — EmptyState вместо пустоты; загрузка — не EmptyState."
          >
            <span />
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="card-props" title="Card">
            <PropsTable
              rows={[
                ["title", "ReactNode", "—", "Название, 16 / 600"],
                ["meta", "ReactNode", "—", "Серая строка под названием"],
                ["end", "ReactNode", "—", "Справа от названия: Badge, IconButton"],
                ["padding", '"m" | "l"', "m", "16 или 24"],
                [
                  "tone",
                  '"surface" | "muted"',
                  "surface",
                  "Белая на сером / серая на белом",
                ],
                [
                  "onClick / href",
                  "() => void / string",
                  "—",
                  "Вся карточка нажимается",
                ],
                ["linkAs", "ElementType", "a", "Компонент ссылки (next/link)"],
                ["children", "ReactNode", "—", "Тело карточки"],
              ]}
            />
          </DocSection>
          <DocSection id="empty-props" title="EmptyState">
            <PropsTable
              rows={[
                ["title", "ReactNode", "—", "Что здесь будет"],
                ["text", "ReactNode", "—", "Одна строка: почему пусто или что делать"],
                ["icon", "ReactNode", "—", "Иконка 20 в сером круге"],
                ["action", "ReactNode", "—", "Одна кнопка"],
                ["size", '"s" | "m"', "m", "В списке / на всю страницу"],
              ]}
            />
          </DocSection>
          <DocSection id="progress-props" title="Progress">
            <PropsTable
              rows={[
                ["value", "number", "—", "Сколько сделано"],
                ["max", "number", "100", "Из скольких"],
                ["label", "ReactNode", "—", "Подпись слева; имя для скринридера"],
                ["valueText", "ReactNode", "«7 из 12» / «58%»", "Справа над полосой"],
                ["size", '"s" | "m"', "m", "Тонкая без текста / с подписью"],
              ]}
            />
          </DocSection>
        </>
      }
    />
  );
}

function ToastDemo() {
  const toast = useToast();
  const [count, setCount] = useState(3);
  return (
    <div className="date-story">
      <p className="icons-story__muted">Осталось задач: {count}</p>
      <div className="kit-row">
        <Button
          variant="secondary"
          size="m"
          disabled={!count}
          onClick={() => {
            setCount((c) => c - 1);
            toast({
              text: "Задача удалена",
              action: { label: "Отменить", onClick: () => setCount((c) => c + 1) },
            });
          }}
        >
          Удалить задачу
        </Button>
        <Button
          variant="tertiary"
          size="m"
          onClick={() => toast({ text: "Сохранено" })}
        >
          Сохранить
        </Button>
      </div>
    </div>
  );
}

function FeedbackStory() {
  return (
    <ToastProvider>
      <DocPage
        name="Tooltip · Toast"
        status="v0.1 · черновик"
        lead={
          <>
            Подсказка объясняет кнопку без подписи. Тост сообщает результат действия,
            которое человек только что сделал, и даёт его отменить.
          </>
        }
        examplesToc={[
          ["tooltip", "Tooltip"],
          ["toast", "Toast"],
          ["when", "Когда что брать"],
        ]}
        apiToc={[
          ["tooltip-props", "Tooltip"],
          ["toast-props", "Toast"],
        ]}
        also={[
          ["iconbutton", "IconButton"],
          ["overlays", "ConfirmDialog"],
        ]}
        examples={
          <>
            <DocSection
              id="tooltip"
              title="Tooltip"
              about="Мышь — через 0.5 с, следующая подсказка рядом — сразу. Клавиатура — сразу при фокусе. Esc прячет. На телефоне подсказок нет: важное пиши на экране. Не для ошибок и правил — только короткое название действия."
            >
              <Demo
                code={`<Tooltip content="Удалить">
  <IconButton variant="danger" label="Удалить"><Icon name="trash" size={20} /></IconButton>
</Tooltip>`}
                tokens={["--ob-bg-selected", "--ob-text-on-accent", "--ob-radius-sm"]}
                white
              >
                <div className="kit-row">
                  <Tooltip content="Изменить">
                    <IconButton variant="ghost" label="Изменить">
                      <Icon name="edit" size={20} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip content="Скачать">
                    <IconButton variant="ghost" label="Скачать">
                      <Icon name="download" size={20} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip content="Удалить" placement="bottom">
                    <IconButton variant="danger" label="Удалить">
                      <Icon name="trash" size={20} />
                    </IconButton>
                  </Tooltip>
                </div>
              </Demo>
            </DocSection>
            <DocSection
              id="toast"
              title="Toast"
              about="Тёмная плашка внизу по центру. Уходит через 5 с (с действием — через 8), наведение или фокус её держат. Не больше трёх сразу. Для ошибок, которые надо исправить, — не тост: ошибка рядом с полем или ConfirmDialog."
            >
              <Demo
                code={`// один раз вокруг приложения
<ToastProvider>…</ToastProvider>

const toast = useToast();
toast({ text: "Задача удалена", action: { label: "Отменить", onClick: undo } });`}
                tokens={[
                  "--ob-bg-selected",
                  "--ob-text-accent-on-dark",
                  "--ob-z-toast",
                ]}
                white
              >
                <ToastDemo />
              </Demo>
            </DocSection>
            <DocSection
              id="when"
              title="Когда что брать"
              about="Кнопка без подписи → Tooltip. Сделал и можно отменить → Toast с «Отменить». Нельзя отменить и опасно → ConfirmDialog до действия. Ошибка в данных → error у поля. Сообщение, которое нужно прочитать, — текст на экране, не Tooltip."
            >
              <span />
            </DocSection>
          </>
        }
        api={
          <>
            <DocSection id="tooltip-props" title="Tooltip">
              <PropsTable
                rows={[
                  ["content", "ReactNode", "—", "Одна короткая строка"],
                  ["placement", '"top" | "bottom"', "top", "Над или под элементом"],
                  ["children", "ReactElement", "—", "Один фокусируемый элемент"],
                ]}
              />
            </DocSection>
            <DocSection id="toast-props" title="Toast">
              <PropsTable
                rows={[
                  ["text", "ReactNode", "—", "Что произошло, коротко"],
                  [
                    "action",
                    "{ label, onClick }",
                    "—",
                    "Одно действие: «Отменить», «Открыть»",
                  ],
                  ["duration", "number", "5000 / 8000", "Сколько висит, мс"],
                ]}
              />
            </DocSection>
          </>
        }
      />
    </ToastProvider>
  );
}

const LIST_TOKENS = [
  "--ob-text",
  "--ob-text-muted",
  "--ob-bg-muted",
  "--ob-bg-muted-hover",
  "--ob-border-subtle",
  "--ob-focus-ring",
  "--ob-radius-md",
];

function ListPlay() {
  const [start, setStart] = useState<"нет" | "чекбокс" | "аватар" | "иконка">(
    "чекбокс",
  );
  const [meta, setMeta] = useState<YesNo>("да");
  const [end, setEnd] = useState<"нет" | "значок" | "стрелка" | "кнопка">("стрелка");
  const [click, setClick] = useState<YesNo>("да");
  const [divided, setDivided] = useState<YesNo>("нет");
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [opened, setOpened] = useState<number | null>(null);
  const rows = [
    ["Первый пункт", "Подробности · сегодня"],
    [
      "Второй пункт с длинным названием, которое переносится на новую строку",
      "Вторая строка обрезается многоточием, если она не помещается в ширину",
    ],
    ["Третий пункт", "Подробности · 12 мая"],
  ];
  const startCode =
    start === "чекбокс"
      ? `\n  start={<Checkbox aria-label="Готово" checked={done} onChange={toggle} />}\n  done={done}`
      : start === "аватар"
        ? `\n  start={<Avatar name="Имя Фамилия" size={32} />}\n  startAlign="center"`
        : start === "иконка"
          ? `\n  start={<Icon name="calendar" size={20} />}`
          : "";
  const endCode =
    end === "значок"
      ? `\n  end={<Badge variant="neutral">3</Badge>}\n  endAlign="title"`
      : end === "стрелка"
        ? `\n  end={<Icon name="chevronRight" />}`
        : end === "кнопка"
          ? `\n  end={<IconButton variant="ghost" size="s" label="Удалить"><Icon name="trash" size={20} /></IconButton>}`
          : "";
  return (
    <Play
      white
      controls={
        <>
          <Choice
            label="Слева"
            value={start}
            options={["нет", "чекбокс", "аватар", "иконка"]}
            onChange={setStart}
          />
          <Choice
            label="Вторая строка"
            value={meta}
            options={YES_NO}
            onChange={setMeta}
          />
          <Choice
            label="Справа"
            value={end}
            options={["нет", "значок", "стрелка", "кнопка"]}
            onChange={setEnd}
          />
          <Choice
            label="Клик по строке"
            value={click}
            options={YES_NO}
            onChange={setClick}
          />
          <Choice
            label="Разделители"
            value={divided}
            options={YES_NO}
            onChange={setDivided}
          />
        </>
      }
      code={`<List label="Список"${divided === "да" ? " divided" : ""}>\n<ListItem${startCode}\n  title="Первый пункт"${meta === "да" ? `\n  meta="Подробности · сегодня"` : ""}${endCode}${click === "да" ? "\n  onClick={open}" : ""}\n/>\n</List>`}
      tokens={LIST_TOKENS}
    >
      <div className="list-story">
        <List label="Пример списка" divided={divided === "да"}>
          {rows.map(([title, sub], i) => (
            <ListItem
              key={i}
              title={title}
              meta={meta === "да" ? sub : undefined}
              current={click === "да" && opened === i}
              done={start === "чекбокс" && !!checked[i]}
              startAlign={start === "аватар" ? "center" : "title"}
              endAlign={end === "значок" ? "title" : "center"}
              onClick={click === "да" ? () => setOpened(i) : undefined}
              start={
                start === "чекбокс" ? (
                  <Checkbox
                    aria-label={`Готово: ${title}`}
                    checked={!!checked[i]}
                    onChange={(e) => setChecked({ ...checked, [i]: e.target.checked })}
                  />
                ) : start === "аватар" ? (
                  <Avatar
                    name={["Анна Белова", "Олег Карпов", "Мария Лесная"][i]}
                    size={32}
                  />
                ) : start === "иконка" ? (
                  <Icon name="calendar" size={20} />
                ) : undefined
              }
              end={
                end === "значок" ? (
                  <Badge variant="neutral">{[3, 12, 1][i]}</Badge>
                ) : end === "стрелка" ? (
                  <Icon name="chevronRight" />
                ) : end === "кнопка" ? (
                  <IconButton variant="ghost" size="s" label={`Удалить: ${title}`}>
                    <Icon name="trash" size={20} />
                  </IconButton>
                ) : undefined
              }
            />
          ))}
        </List>
      </div>
    </Play>
  );
}

function ListTreeDemo() {
  const [done, setDone] = useState<Record<string, boolean>>({ b1: true });
  const row = (id: string, title: string) => (
    <ListItem
      key={id}
      start={
        <Checkbox
          aria-label="Готово"
          checked={!!done[id]}
          onChange={() => setDone((d) => ({ ...d, [id]: !d[id] }))}
        />
      }
      title={title}
      done={!!done[id]}
    />
  );
  const count = (ids: string[]) =>
    `${ids.filter((id) => done[id]).length} из ${ids.length}`;
  return (
    <div className="list-demo">
      <List tree label="Задачи">
        <ListItem
          start={<Checkbox aria-label="Готово" />}
          title="Первая задача"
          meta={count(["b1", "b2", "b3"])}
        >
          {row("b1", "Шаг один")}
          {row("b2", "Шаг два")}
          <ListItem
            start={<Checkbox aria-label="Готово" />}
            title="Шаг три"
            meta={count(["c1", "c2"])}
            defaultExpanded={false}
          >
            {row("c1", "Часть А")}
            {row("c2", "Часть Б")}
          </ListItem>
        </ListItem>
        {row("a2", "Вторая задача")}
        {row("a3", "Третья задача")}
      </List>
    </div>
  );
}

function ListStory() {
  return (
    <DocPage
      name="List · ListItem"
      status="v0.1 · черновик"
      lead={
        <>
          Строка списка: слева чекбокс, аватар или иконка, по центру название и серая
          вторая строка, справа значение, значок, стрелка или кнопка. Вся строка
          нажимается, а чекбокс и кнопка в ней работают сами по себе.
        </>
      }
      examplesToc={[
        ["play", "Песочница"],
        ["tree", "Подзадачи"],
        ["anatomy", "Из чего состоит"],
        ["when", "Когда что брать"],
      ]}
      apiToc={[
        ["props", "ListItem"],
        ["list-props", "List"],
        ["a11y", "Доступность"],
      ]}
      also={[
        ["checkbox", "Checkbox"],
        ["overlays", "Menu"],
      ]}
      examples={
        <>
          <ListPlay />
          <DocSection
            id="tree"
            title="Подзадачи"
            about="Вложи ListItem в ListItem — у строки появится стрелка, она сворачивает подзадачи. Подзадачи начинаются под названием родителя. У List ставь tree: строки без подзадач оставят место под стрелку, и названия встанут в одну линию."
          >
            <ListTreeDemo />
          </DocSection>
          <DocSection
            id="anatomy"
            title="Из чего состоит"
            about="Строка от 44px: её удобно нажать пальцем. Название 14 / 600 переносится, вторая строка 13 серая — в одну строку с многоточием. Наведение и нажатие — серый фон, открытая строка (current) — серый фон постоянно."
          >
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Часть</th>
                  <th>Что класть</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>start</code>
                  </td>
                  <td>Checkbox, Avatar 32, иконка 20</td>
                </tr>
                <tr>
                  <td>
                    <code>title</code> + <code>meta</code>
                  </td>
                  <td>Название; подробности через «·»: где, когда, сколько</td>
                </tr>
                <tr>
                  <td>
                    <code>end</code>
                  </td>
                  <td>
                    Время или число, Badge, стрелка (ведёт дальше), IconButton ghost S
                    (одно действие)
                  </td>
                </tr>
              </tbody>
            </table>
          </DocSection>
          <DocSection
            id="when"
            title="Когда что брать"
            about="Похожие строки есть в трёх компонентах — их легко перепутать."
          >
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Нужно</th>
                  <th>Бери</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Перечень на странице: задачи, люди, файлы</td>
                  <td>
                    <code>List</code> + <code>ListItem</code>
                  </td>
                </tr>
                <tr>
                  <td>Действия во всплывающем меню под кнопкой</td>
                  <td>
                    <code>Menu</code> + <code>MenuItem</code>
                  </td>
                </tr>
                <tr>
                  <td>Много колонок, сортировка, сравнение по столбцам</td>
                  <td>Таблица</td>
                </tr>
              </tbody>
            </table>
          </DocSection>
        </>
      }
      api={
        <>
          <DocSection id="props" title="ListItem">
            <PropsTable
              rows={[
                ["children", "ListItem", "—", "Подзадачи: у строки появится стрелка"],
                [
                  "expanded / defaultExpanded",
                  "boolean",
                  "— / true",
                  "Подзадачи открыты; без expanded строка помнит сама",
                ],
                ["onExpandedChange", "(open) => void", "—", "Стрелку нажали"],
                [
                  "toggleLabel",
                  "string",
                  "Подзадачи",
                  "Имя стрелки для экранного диктора",
                ],
                ["title", "ReactNode", "—", "Название, жирное, переносится"],
                ["meta", "ReactNode", "—", "Серая вторая строка, обрезается …"],
                ["start", "ReactNode", "—", "Слева: Checkbox, Avatar, иконка"],
                [
                  "end",
                  "ReactNode",
                  "—",
                  "Справа: значение, Badge, стрелка, IconButton",
                ],
                [
                  "startAlign",
                  '"title" | "center"',
                  "title",
                  "title — напротив первой строки названия (чекбокс, иконка); center — по середине строки (аватар)",
                ],
                [
                  "endAlign",
                  '"title" | "center"',
                  "center",
                  "center — по середине (стрелка, кнопка); title — напротив названия (время, число)",
                ],
                ["onClick", "() => void", "—", "Вся строка — кнопка"],
                ["href", "string", "—", "Вся строка — ссылка"],
                ["linkAs", "ElementType", "a", "Компонент ссылки, например next/link"],
                [
                  "current",
                  "boolean",
                  "false",
                  "Открытая / выбранная строка (aria-current)",
                ],
                [
                  "done",
                  "boolean",
                  "false",
                  "Выполнено: название зачёркнуто и серое, строка по-прежнему нажимается",
                ],
                ["disabled", "boolean", "false", "Серый текст, не нажимается"],
              ]}
            />
          </DocSection>
          <DocSection id="list-props" title="List">
            <PropsTable
              rows={[
                ["label", "string", "—", "Название списка для скринридера"],
                ["divided", "boolean", "false", "Линии между строками, углы прямые"],
              ]}
            />
          </DocSection>
          <DocSection
            id="a11y"
            title="Доступность"
            about="List — это ul, строка — li. Нажимается само название (button или a), растянутое на всю строку, поэтому Tab попадает на строку один раз, а чекбокс и кнопка справа — отдельные остановки. Фокус — зелёная рамка по краю строки. У чекбокса без подписи обязателен aria-label с названием строки."
          >
            <span />
          </DocSection>
        </>
      }
    />
  );
}

function BadgePlay() {
  const [variant, setVariant] = useState<(typeof BADGE_VARIANTS)[number]>("accent");
  const [text, setText] = useState("Новое");
  return (
    <Play
      controls={
        <>
          <label>
            Текст
            <input value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <Choice
            label="Вид"
            value={variant}
            options={BADGE_VARIANTS}
            onChange={setVariant}
          />
        </>
      }
      code={`<Badge variant="${variant}">${text}</Badge>`}
      tokens={["--ob-bg-accent", "--ob-bg-muted-hover", "--ob-bg-selected"]}
    >
      <Badge variant={variant}>{text}</Badge>
    </Play>
  );
}

function CheckboxPlay() {
  const [checked, setChecked] = useState(true);
  const [label, setLabel] = useState<"есть" | "нет">("есть");
  const [sub, setSub] = useState<YesNo>("нет");
  const [disabled, setDisabled] = useState<YesNo>("нет");
  const props = [
    label === "есть" ? `label="Элемент 1"` : `aria-label="Элемент 1"`,
    sub === "да" && "sub={12}",
    checked && "checked",
    disabled === "да" && "disabled",
  ].filter(Boolean);
  return (
    <Play
      white
      controls={
        <>
          <Choice
            label="Подпись"
            value={label}
            options={["есть", "нет"]}
            onChange={setLabel}
          />
          <Choice label="Число" value={sub} options={YES_NO} onChange={setSub} />
          <Choice
            label="Disabled"
            value={disabled}
            options={YES_NO}
            onChange={setDisabled}
          />
        </>
      }
      code={`<Checkbox ${props.join(" ")} />`}
      tokens={["--ob-border", "--ob-bg-subtle", "--ob-bg-accent-soft"]}
    >
      <div className="doc-w360">
        <Checkbox
          label={label === "есть" ? "Элемент 1" : undefined}
          aria-label={label === "есть" ? undefined : "Элемент 1"}
          sub={sub === "да" ? 12 : undefined}
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          disabled={disabled === "да"}
        />
      </div>
    </Play>
  );
}

function SegmentedPlay() {
  const [value, setValue] = useState("a");
  const [variant, setVariant] = useState<"default" | "floating">("default");
  const [size, setSize] = useState<"s" | "m" | "l">("m");
  const [count, setCount] = useState<"2" | "3">("3");
  const [wide, setWide] = useState<YesNo>("нет");
  const [icons, setIcons] = useState<YesNo>("нет");
  const all = [
    { value: "a", label: "Список", icon: <Icon name="viewList" size={20} /> },
    { value: "b", label: "Сетка", icon: <Icon name="viewGrid" size={20} /> },
    { value: "c", label: "Календарь", icon: <Icon name="calendar" size={20} /> },
  ];
  const options = all
    .slice(0, Number(count))
    .map((o) => (icons === "да" ? o : { value: o.value, label: o.label }));
  const v = options.some((o) => o.value === value) ? value : "a";
  const props = [
    variant !== "default" && `variant="${variant}"`,
    size !== "m" && `size="${size}"`,
    wide === "да" && "wide",
  ].filter(Boolean);
  return (
    <Play
      white
      controls={
        <>
          <Choice
            label="Вид"
            value={variant}
            options={["default", "floating"]}
            onChange={setVariant}
          />
          <Choice
            label="Размер"
            value={size}
            options={["s", "m", "l"]}
            onChange={setSize}
          />
          <Choice
            label="Вариантов"
            value={count}
            options={["2", "3"]}
            onChange={setCount}
          />
          <Choice label="Иконки" value={icons} options={YES_NO} onChange={setIcons} />
          <Choice
            label="На всю ширину"
            value={wide}
            options={YES_NO}
            onChange={setWide}
          />
        </>
      }
      code={`<Segmented${props.length ? ` ${props.join(" ")}` : ""}\n  label="Вид"\n  value={value}\n  onChange={setValue}\n  options={[${options.map((o) => `{ value: "${o.value}", label: "${o.label}"${"icon" in o ? ", icon: …" : ""} }`).join(", ")}]}\n/>`}
      tokens={["--ob-bg-muted", "--ob-bg-surface", "--ob-shadow-sm"]}
    >
      <div className={wide === "да" ? "doc-w360" : undefined}>
        <ObSegmented
          label="Вид"
          value={v}
          onChange={setValue}
          options={options}
          variant={variant}
          size={size}
          wide={wide === "да"}
        />
      </div>
    </Play>
  );
}

function TabsPlay() {
  const [value, setValue] = useState("a");
  const [icons, setIcons] = useState<YesNo>("да");
  const [wide, setWide] = useState<YesNo>("да");
  const options = [
    { value: "a", label: "Первая", icon: <Icon name="tasks" size={20} /> },
    { value: "b", label: "Вторая", icon: <Icon name="time" size={20} /> },
  ].map((o) => (icons === "да" ? o : { value: o.value, label: o.label }));
  return (
    <Play
      white
      controls={
        <>
          <Choice label="Иконки" value={icons} options={YES_NO} onChange={setIcons} />
          <Choice
            label="На всю ширину"
            value={wide}
            options={YES_NO}
            onChange={setWide}
          />
        </>
      }
      code={`<Tabs${wide === "да" ? " wide" : ""} label="Разделы" value={tab} onChange={setTab}\n  options={[{ value: "a", label: "Первая"${icons === "да" ? ", icon: …" : ""} }, …]} />`}
      tokens={["--ob-text-muted", "--ob-text", "--ob-bg-accent"]}
    >
      <div className="doc-w360">
        <Tabs
          label="Разделы"
          value={value}
          onChange={setValue}
          options={options}
          wide={wide === "да"}
        />
      </div>
    </Play>
  );
}

function FieldPlay() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"обычное" | "подсказка" | "ошибка">("обычное");
  const [optional, setOptional] = useState<YesNo>("нет");
  const [disabled, setDisabled] = useState<YesNo>("нет");
  const props = [
    `label="Название"`,
    optional === "да" && `optional="необязательно"`,
    state === "подсказка" && `hint="До 40 символов"`,
    state === "ошибка" && `error="Заполни поле"`,
    disabled === "да" && "disabled",
  ].filter(Boolean);
  return (
    <Play
      controls={
        <>
          <Choice
            label="Состояние"
            value={state}
            options={["обычное", "подсказка", "ошибка"]}
            onChange={setState}
          />
          <Choice
            label="Необязательное"
            value={optional}
            options={YES_NO}
            onChange={setOptional}
          />
          <Choice
            label="Disabled"
            value={disabled}
            options={YES_NO}
            onChange={setDisabled}
          />
        </>
      }
      code={`<Field ${props.join(" ")} />`}
      tokens={["--ob-bg-surface", "--ob-border", "--ob-text-danger", "--ob-focus-ring"]}
    >
      <div className="doc-w360">
        <Field
          label="Название"
          placeholder="Текст"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          optional={optional === "да" ? "необязательно" : undefined}
          hint={state === "подсказка" ? "До 40 символов" : undefined}
          error={state === "ошибка" ? "Заполни поле" : undefined}
          disabled={disabled === "да"}
        />
      </div>
    </Play>
  );
}

function SearchPlay() {
  const [value, setValue] = useState("");
  const [variant, setVariant] = useState<"plain" | "subtle">("plain");
  const [size, setSize] = useState<"m" | "l">("m");
  const props = [
    variant !== "plain" && `variant="${variant}"`,
    size !== "m" && `size="${size}"`,
    `placeholder="Поиск"`,
  ].filter(Boolean);
  return (
    <Play
      white={variant === "subtle"}
      controls={
        <>
          <Choice
            label="Вид"
            value={variant}
            options={["plain", "subtle"]}
            onChange={setVariant}
          />
          <Choice label="Размер" value={size} options={["m", "l"]} onChange={setSize} />
        </>
      }
      code={`<Search ${props.join(" ")} value={q} onChange={…} onClear={() => setQ("")} />`}
      tokens={["--ob-bg-surface", "--ob-bg-subtle", "--ob-border", "--ob-text-muted"]}
    >
      <div className="doc-w360">
        <Search
          variant={variant}
          size={size}
          placeholder="Поиск"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onClear={() => setValue("")}
        />
      </div>
    </Play>
  );
}

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="kit__choice">
      <span className="kit__choice-label">{label}</span>
      {options.length > 4 ? (
        // too many for one row of a Segmented in a 300px column: wrapping buttons
        <div role="radiogroup" aria-label={label} className="kit__chipset">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={o === value}
              onClick={() => onChange(o)}
            >
              {o}
            </button>
          ))}
        </div>
      ) : (
        <Chips
          label={label}
          value={value}
          options={options.map((o) => [o, o])}
          onChange={onChange}
        />
      )}
    </div>
  );
}
