import { CLOSE_ICON, GlassIcons, Icon, LOUPE } from "oblako";
import type { ReactNode } from "react";

import { CheckIcon, Chevron } from "./site";
import { EditorIcon, TrashIcon } from "./site";
import { StatsIcon } from "./site";
import { ChevronIcon as NewsChevron, QuestionIcon } from "./site";

type Row = { name: string; where: string; size: 16 | 20; icon: ReactNode };

/** Every single-colour icon on the host site. Colour illustrations
 *  (megaphone, hand, Slack, cap and gift, release art) are pictures, not icons: not here. */
const ROWS: Row[] = [
  {
    name: "Помощь",
    where: "Шапка: плитка «?» (L 48)",
    size: 20,
    icon: <QuestionIcon />,
  },
  {
    name: "Статистика",
    where: "Меню аватарки на телефоне",
    size: 20,
    icon: <StatsIcon />,
  },
  {
    name: "К конструктору",
    where: "Меню аватарки на телефоне (статистика)",
    size: 20,
    icon: <EditorIcon />,
  },
  {
    name: "Дальше",
    where: "Меню аватарки: строка «Язык»",
    size: 16,
    icon: <Chevron dir="right" />,
  },
  {
    name: "Назад",
    where: "Меню аватарки: список языков",
    size: 16,
    icon: <Chevron dir="left" />,
  },
  {
    name: "Выбрано",
    where: "Меню аватарки: текущий язык",
    size: 16,
    icon: <CheckIcon />,
  },
  {
    name: "Раскрыть",
    where: "Помощь → «Что нового»: старый релиз",
    size: 16,
    icon: <NewsChevron />,
  },
  {
    name: "Фильтры",
    where: "Статистика на телефоне: кнопка рядом с поиском",
    size: 20,
    icon: <Icon name="filter" size={20} />,
  },
  {
    name: "Фильтр колонки",
    where: "Статистика: шапка таблицы",
    size: 16,
    icon: <Icon name="chevronDown" />,
  },
  { name: "Поиск", where: "Все поля поиска: 16 в M, 20 в L", size: 16, icon: LOUPE },
  {
    name: "Удалить",
    where: "Статистика: кнопка в строке",
    size: 16,
    icon: <TrashIcon />,
  },
  { name: "Закрыть", where: "Окно: крестик", size: 16, icon: CLOSE_ICON },
  {
    name: "Скачать",
    where: "Окно скачивания: заголовок",
    size: 16,
    icon: GlassIcons.download,
  },
  {
    name: "Удаление",
    where: "Окно удаления: заголовок",
    size: 16,
    icon: GlassIcons.trash,
  },
];

/** Kit page: all our single-colour icons and the rule they follow. */
export function IconsStory() {
  return (
    <div className="icons-story">
      <header className="kit__head">
        <h1>Иконки</h1>
        <p>
          Рисунки — <b>Phosphor Regular</b> (phosphoricons.com), в нашем стиле: линия на
          экране всегда <b>1.5px</b>, как палочка у букв Nunito Sans 600 рядом. Цвет —{" "}
          <code>currentColor</code>. Цветные иллюстрации (мегафон, рука, Slack, кепка и
          подарок, картинки релизов) — не иконки, у них свои правила.
        </p>
        <ul className="doc-list">
          <li>
            <b>Размеры:</b> 16 — внутри кнопок S/M, в меню, у стрелок, в заголовках
            окон; 20 — в плитках L 48 и у пунктов меню с иконкой. Других нет.
          </li>
          <li>
            <b>Бюджет деталей:</b> в 16 — не больше 3 элементов и 4 линий поперёк, в 20
            — не больше 5 линий. Просвет между линиями на экране — от 1.5px. Сложные
            рисунки (документ, медаль, карточка с аватаром) — только от 24. Поэтому
            корзина своя.
          </li>
          <li>
            <b>Тест «полсекунды»:</b> в настоящем размере, рядом с текстом и на своём
            фоне иконка читается сразу. Нет — берём рисунок проще, а не крупнее.
          </li>
          <li>
            <b>Один рисунок на смысл</b> во всех размерах и местах: «удалить» — всегда
            одна корзина.
          </li>
          <li>
            <b>Выравнивание по заглавным буквам:</b> Nunito сидит высоко, строку «иконка
            + текст» проверяем глазом; висит ниже — поднять на 1px.
          </li>
          <li>
            <b>Цвет:</b> ведущая иконка в меню — серая, подпись — цвета текста; галочка
            выбора — цвета текста; иконка-кнопка без подписи — цвета кнопки.
          </li>
          <li>
            <b>Своя картинка важнее иконки:</b> у типа сертификата есть шапочка и
            подарок — их и показываем (например, в заголовке окна просмотра),
            line-иконку не придумываем.
          </li>
          <li>
            <b>Оптический вес:</b> в одном меню или ряду иконки одинаково «тёмные» (±25%
            площади). Размер — только через <code>size</code>, не через CSS.
          </li>
        </ul>
        <p>
          Брать только из кита: <code>{`<Icon name="help" size={20} />`}</code>, имена —
          в <code>ICON_NAMES</code>. Phosphor напрямую не импортируем. Нужной нет —
          найти на phosphoricons.com и добавить одну строку в{" "}
          <code>oblako/icons.tsx</code>.
        </p>
      </header>
      <table className="icons-story__table">
        <thead>
          <tr>
            <th>Иконка</th>
            <th>Где</th>
            <th>Вид</th>
            <th>Размер</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.name}>
              <td className="icons-story__name">{r.name}</td>
              <td className="icons-story__muted">{r.where}</td>
              <td>
                <span className="icons-story__tile">{r.icon}</span>
              </td>
              <td className="icons-story__muted">{r.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
