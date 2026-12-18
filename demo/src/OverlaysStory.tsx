import {
  Avatar,
  Button,
  Checkbox,
  ConfirmDialog,
  ConfirmDialogHint,
  ConfirmDialogSubject,
  Icon,
  IconButton,
  Menu,
  MenuHeader,
  MenuItem,
  MenuSeparator,
  Popover,
} from "oblako";
import { useState } from "react";

/** Kit page: Popover, Menu, Avatar and ConfirmDialog — taken from the site 1:1. */
export function OverlaysStory() {
  const [lang, setLang] = useState("a");
  const [asking, setAsking] = useState(false);
  const [failNext, setFailNext] = useState(false);
  const [log, setLog] = useState("—");
  return (
    <div className="icons-story">
      <header className="kit__head">
        <h1>Меню, поповер, аватар, подтверждение</h1>
        <p>
          Взяты из готового продукта один в один, поэтому выглядят и ведут себя
          проверенно. Пример содержимого условный.
        </p>
      </header>

      <h2>Menu</h2>
      <p className="icons-story__muted">
        Список действий под кнопкой. ↑ ↓ Home End — по пунктам, Esc — закрыть, выбор
        закрывает меню. Ведущая иконка 20 серая, у выбранного варианта — галочка.
      </p>
      <div className="overlays-story__row">
        <Menu
          label="Аккаунт"
          align="start"
          width={288}
          trigger={(p) => (
            <IconButton {...p} label="Аккаунт" className="overlays-story__avatar-btn">
              <Avatar name="Имя Фамилия" />
            </IconButton>
          )}
        >
          <MenuHeader>
            <div className="overlays-story__who">
              <Avatar name="Имя Фамилия" />
              <div>
                <div className="ob-text-card-title">Имя Фамилия</div>
                <div className="ob-text-caption icons-story__muted">Роль</div>
              </div>
            </div>
          </MenuHeader>
          <MenuSeparator />
          <MenuItem
            icon={<Icon name="viewList" size={20} />}
            onSelect={() => setLog("Открыть")}
          >
            Открыть
          </MenuItem>
          <MenuItem
            icon={<Icon name="edit" size={20} />}
            onSelect={() => setLog("Изменить")}
          >
            Изменить
          </MenuItem>
          <MenuSeparator />
          {[
            ["a", "Вариант A"],
            ["b", "Вариант B"],
          ].map(([v, name]) => (
            <MenuItem key={v} checked={lang === v} onSelect={() => setLang(v)}>
              {name}
            </MenuItem>
          ))}
          <MenuSeparator />
          <MenuItem
            danger
            icon={<Icon name="trash" size={20} />}
            onSelect={() => setLog("Удалить")}
          >
            Удалить
          </MenuItem>
        </Menu>
        <span className="icons-story__muted">Выбрано: {log}</span>
      </div>

      <h2>Popover</h2>
      <p className="icons-story__muted">
        Белая панель под кнопкой для быстрых правок: фильтр, выбор, мини-форма. Клик
        мимо или Esc закрывает. Ширина по содержимому, 240–320.
      </p>
      <div className="overlays-story__row">
        <Popover
          label="Фильтр"
          trigger={(p) => (
            <Button {...p} size="m" variant="secondary" icon={<Icon name="filter" />}>
              Фильтр
            </Button>
          )}
        >
          {(close) => (
            <div className="overlays-story__pop">
              <Checkbox label="Вариант 1" />
              <Checkbox label="Вариант 2" />
              <Checkbox label="Вариант 3" />
              <Button size="s" variant="tertiary" onClick={close}>
                Готово
              </Button>
            </div>
          )}
        </Popover>
      </div>

      <h2>Avatar</h2>
      <p className="icons-story__muted">
        Подложка (картинка или инициалы) сразу, фото проявляется поверх после загрузки;
        сломанное фото — остаётся подложка. Размеры 40 (шапка, меню) и 32 (списки).
      </p>
      <div className="overlays-story__row">
        <Avatar name="Имя Фамилия" />
        <Avatar name="Имя Фамилия" />
        <Avatar name="Имя Фамилия" size={32} />
        <Avatar name="Без фото" src="https://invalid.example/broken.png" />
      </div>

      <h2>ConfirmDialog</h2>
      <p className="icons-story__muted">
        Перед тем, что нельзя отменить. Фокус сначала на «Отмена» (Enter по привычке не
        удалит), Esc и клик мимо — тоже отмена. Пока идёт запрос — окно занято; ошибка
        показывается внутри, окно не закрывается.
      </p>
      <div className="overlays-story__row">
        <Button size="m" variant="danger" onClick={() => setAsking(true)}>
          Удалить элемент
        </Button>
        <label className="icons-story__muted">
          <input
            type="checkbox"
            checked={failNext}
            onChange={(e) => setFailNext(e.target.checked)}
          />{" "}
          с ошибкой
        </label>
      </div>
      {asking && (
        <ConfirmDialog
          title="Удалить элемент?"
          confirmLabel="Удалить"
          cancelLabel="Отмена"
          error="Не получилось удалить. Попробуйте ещё раз."
          onConfirm={() =>
            new Promise<void>((ok, fail) =>
              setTimeout(() => (failNext ? fail(new Error("demo")) : ok()), 700),
            )
          }
          onClose={() => setAsking(false)}
        >
          <ConfirmDialogSubject sub="Категория A · изменён вчера">
            Элемент 1
          </ConfirmDialogSubject>
          <ConfirmDialogHint>
            Элемент пропадёт отовсюду. Это нельзя отменить.
          </ConfirmDialogHint>
        </ConfirmDialog>
      )}
    </div>
  );
}
