import { Button, Checkbox, Icon, Segmented } from "oblako";
import { useState } from "react";

const OPTIONS = [
  { value: "a", label: "Список", icon: <Icon name="viewList" size={20} /> },
  { value: "b", label: "Сетка", icon: <Icon name="viewGrid" size={20} /> },
];

/** Kit decision: the segmented pill's curve — ease-out (now) vs ease-in-out (Emil's rule for movement). */
export function MotionCompare() {
  const [v, setV] = useState("a");
  const [slow, setSlow] = useState(false);
  const flip = () => setV((x) => (x === "a" ? "b" : "a"));
  return (
    <section className={`motion-cmp${slow ? " motion-cmp--slow" : ""}`}>
      <h2>Кривая движения: ease-out (выбрано) и ease-in-out</h2>
      <p className="icons-story__muted">
        Оба переключаются одной кнопкой. Сверху — как сейчас на сайте (
        <code>ease-out</code>: рывок с места, долгий доезд). Снизу —{" "}
        <code>ease-in-out</code>: мягко трогается, разгоняется и мягко встаёт. Время то
        же, 180 мс.
      </p>
      <div className="motion-cmp__ctrl">
        <Button size="m" onClick={flip}>
          Переключить оба
        </Button>
        <Checkbox label="Замедлить ×5" checked={slow} onChange={() => setSlow(!slow)} />
      </div>
      <div className="motion-cmp__row">
        <span className="motion-cmp__tag">До · ease-out</span>
        <Segmented
          variant="floating"
          label="До"
          value={v}
          onChange={setV}
          options={OPTIONS}
        />
      </div>
      <div className="motion-cmp__row motion-cmp--inout">
        <span className="motion-cmp__tag">После · ease-in-out</span>
        <Segmented
          variant="floating"
          label="После"
          value={v}
          onChange={setV}
          options={OPTIONS}
        />
      </div>
    </section>
  );
}
