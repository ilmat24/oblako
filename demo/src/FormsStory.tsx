import {
  Checkbox,
  Field,
  Fields,
  Icon,
  ICON_NAMES,
  Segmented,
  Select,
  Textarea,
} from "oblako";
import { useState } from "react";

import { MotionCompare } from "./MotionCompare";

/** Kit page: form controls added for other products, and every icon at both sizes. */
export function FormsStory() {
  const [project, setProject] = useState("");
  const [status, setStatus] = useState("draft");
  const [note, setNote] = useState("");
  const [view, setView] = useState("list");
  const [done, setDone] = useState(false);
  return (
    <div className="icons-story">
      <header className="kit__head">
        <h1>Формы и иконки для других продуктов</h1>
        <p>
          Добавлены для других продуктов. Существующие страницы их пока не используют,
          так что их вид не меняется.
        </p>
      </header>

      <MotionCompare />

      <h2>Select и Textarea</h2>
      <p className="icons-story__muted">
        Та же рамка, что у Field: подпись, поле 48, подсказка или ошибка. Select —
        нативный список (на телефоне свой выбор); для 2–5 коротких вариантов на виду —
        Segmented. Textarea растягивается вниз, с maxLength показывает счётчик.
      </p>
      <div className="forms-story__form">
        <Fields>
          <Field label="Название" placeholder="Например, «Элемент 1»" />
          <Fields row>
            <Select
              label="Категория"
              placeholder="Не выбрана"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              options={[
                { value: "a", label: "Категория A" },
                { value: "b", label: "Категория B" },
              ]}
            />
            <Select
              label="Состояние"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              error={status === "error" ? "Так нельзя: пример ошибки" : undefined}
              options={[
                { value: "draft", label: "Черновик" },
                { value: "active", label: "Активно" },
                { value: "error", label: "С ошибкой" },
              ]}
            />
          </Fields>
          <Textarea
            label="Описание"
            placeholder="Несколько строк текста"
            maxLength={160}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </Fields>
      </div>

      <h2>Segmented S</h2>
      <p className="icons-story__muted">
        32 высотой, текст 13 — для плотных панелей (вид «список / сетка» над
        содержимым).
      </p>
      <div className="overlays-story__row">
        <Segmented
          size="s"
          label="Вид"
          value={view}
          onChange={setView}
          options={[
            { value: "list", label: "Список", icon: <Icon name="viewList" /> },
            { value: "grid", label: "Сетка", icon: <Icon name="viewGrid" /> },
            { value: "table", label: "Таблица", icon: <Icon name="menu" /> },
          ]}
        />
        <Segmented
          label="Вид"
          value={view}
          onChange={setView}
          options={[
            { value: "list", label: "Список" },
            { value: "grid", label: "Сетка" },
            { value: "table", label: "Таблица" },
          ]}
        />
      </div>

      <h2>Checkbox без подписи</h2>
      <p className="icons-story__muted">
        Только квадрат 18 (с зоной нажатия 32) — в строке списка, где подпись уже рядом.
        Обязателен aria-label.
      </p>
      <div className="overlays-story__row">
        <Checkbox
          aria-label="Отметить «Элемент 1»"
          checked={done}
          onChange={() => setDone(!done)}
        />
        <span>Элемент 1</span>
      </div>

      <h2>Все иконки</h2>
      <p className="icons-story__muted">
        16 и 20, линия 1.5. Имена по смыслу: <code>{`<Icon name="add" />`}</code>.
      </p>
      <div className="forms-story__icons">
        {ICON_NAMES.map((n) => (
          <div key={n} className="forms-story__icon">
            <span>
              <Icon name={n} />
              <Icon name={n} size={20} />
            </span>
            <code>{n}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
