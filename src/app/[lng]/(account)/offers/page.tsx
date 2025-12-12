"use client";
import { useState, useMemo } from "react";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

/* ---------- Types ---------- */
type Module = { title: string; desc: string; level: string; progress: number };
type AnswerRow = { q: string; topic: string; status: "ok" | "wrong" };
type Recommendation = string;

type Course = {
  id: string;
  title: string;
  badge: string;
  resultPercent: number;
  passPercent: number;
  formedConcepts: string;
  completedAt: string; // ISO date string
  modules: Module[];
  answers: AnswerRow[];
  recommendations: Recommendation[];
};


const courses: Course[] = [
  {
    id: "basics",
    title: "МІНІ-КУРС: ОСНОВИ БІЗНЕСУ",
    badge: "✅ Тест пройдено — 100%",
    resultPercent: 100,
    passPercent: 70,
    formedConcepts: "Дохід / Витрати / Прибуток, Попит/Пропозиція",
    completedAt: "2025-12-07T10:00:00Z",
    modules: [
      { title: "Урок 1. Що таке бізнес і як він працює", desc: "Прибуток, дохід, витрати, попит і пропозиція, види бізнесу.", level: "Відмінно", progress: 100 },
    ],
    answers: [
      { q: "Головна мета бізнесу", topic: "Цінність + Прибуток", status: "ok" },
      { q: "Що таке прибуток", topic: "Фінанси", status: "ok" },
      { q: "Що таке витрати", topic: "Фінанси", status: "ok" },
      { q: "Попит > Пропозиція — ціна", topic: "Ринок", status: "ok" },
      { q: "Види бізнесу (приклад)", topic: "Класифікація", status: "ok" },
      { q: "Базові поняття ідеї/ЦА/переваги", topic: "Ідея", status: "ok" },
      { q: "Що таке бізнес-модель", topic: "Модель", status: "ok" },
    ],
    recommendations: [
      "Бізнес-планування для початківців — P&L, точка беззбитковості, cash-flow.",
      "Маркетинг і клієнтоорієнтованість — сегментація, позиціювання, перевірка попиту.",
      "Управління фінансами малого бізнесу — облік витрат, ціноутворення, маржинальність.",
      "Продажі та комунікація — скрипти, робота із запереченнями, ретеншн і LTV."
    ]
  },
  {
    id: "marketing",
    title: "МІНІ-КУРС: ОСНОВИ МАРКЕТИНГУ",
    badge: "✅ Тест пройдено — 92%",
    resultPercent: 92,
    passPercent: 70,
    formedConcepts: "Сегментація, позиціювання, 4P/7P, воронка",
    completedAt: "2025-11-25T15:30:00Z",
    modules: [
      { title: "Урок 1. Ринок і ЦА", desc: "Сегменти, портрет клієнта, JTBD.", level: "Відмінно", progress: 95 },
      { title: "Урок 2. Продукт і цінність", desc: "Ціннісна пропозиція, УТП.", level: "Дуже добре", progress: 90 },
      { title: "Урок 3. Канали та вимірювання", desc: "4P/7P, воронка, метрики.", level: "Добре", progress: 85 },
    ],
    answers: [
      { q: "Що таке сегментація", topic: "Маркетинг", status: "ok" },
      { q: "Позиціювання бренду", topic: "Стратегія", status: "ok" },
      { q: "Що таке CAC", topic: "Метрики", status: "ok" },
      { q: "Що таке LTV", topic: "Метрики", status: "ok" },
      { q: "Канали просування", topic: "Комунікації", status: "ok" },
    ],
    recommendations: [
      "Практикум з дослідження аудиторії — 5 інтерв’ю + карта інсайтів.",
      "Контент-маркетинг та SMM — медіаплан, контент-матриця.",
      "Performance-маркетинг — воронка, трекінг, дашборд у Looker/GA4."
    ]
  }
];

/* ---------- Utils ---------- */
const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString("uk-UA", { year: "numeric", month: "2-digit", day: "2-digit" });

/* ---------- Results Section ---------- */
const CourseResultsSection = ({ course }: { course: Course }) => {
  return (
      <section className="course-results" lang="uk" aria-labelledby="cr-title">
        <div className="cr-card" style={{ padding: "25px" }} role="region" aria-label="Результати тестування">
          <div className="cr-head">
            <span className="cr-badge" aria-label="Курс пройдено">{course.badge}</span>
            <h2 id="cr-title" className="cr-title">{course.title} — аналітика результатів</h2>
            <p className="cr-sub">
              Пройдено: <strong>{fmtDate(course.completedAt)}</strong>. Узагальнена оцінка знань, рівень засвоєння матеріалу та рекомендації щодо наступних кроків.
            </p>
          </div>

          <div className="cr-grid">
            <div className="cr-left" aria-label="Показники та рівень засвоєння">
              <section className="cr-score" aria-labelledby="score-title">
                <h3 id="score-title" style={{ margin: 0, fontSize: 18 }}>Загальна оцінка знань</h3>

                <div className="stat">
                  <div>
                    <div className="muted">Результат тестування</div>
                    <strong>{course.resultPercent}%</strong>
                    <div className="progress" aria-hidden="true">
                      <span style={{ ["--w" as any]: `${course.resultPercent}%` }} />
                    </div>
                  </div>
                  <div className="ok" aria-label="Статус: успішно">Успішно</div>
                </div>

                <div className="stat">
                  <div>
                    <div className="muted">Прохідний бал</div>
                    <strong>{course.passPercent}%</strong>
                    <div className="progress" aria-hidden="true">
                      <span style={{ ["--w" as any]: `${course.passPercent}%` }} />
                    </div>
                  </div>
                  <div className="muted">Порог досягнуто</div>
                </div>

                <div className="stat">
                  <div>
                    <div className="muted">Сформованість понять</div>
                    <strong>{course.formedConcepts}</strong>
                  </div>
                  <div className="ok">✓</div>
                </div>
              </section>

              <section className="cr-modules" aria-labelledby="modules-title">
                <h3 id="modules-title" style={{ margin: 0, fontSize: 18 }}>Рівень засвоєння по модулях</h3>
                {course.modules.map((m, i) => (
                    <div className="module" style={{ padding: "25px" }} key={i}>
                      <h4>{m.title}</h4>
                      <p className="muted">{m.desc}</p>
                      <span className="pill">Рівень: {m.level}</span>
                      <div className="progress" aria-hidden="true">
                        <span style={{ ["--w" as any]: `${m.progress}%` }} />
                      </div>
                    </div>
                ))}
              </section>
            </div>

            <div className="cr-right" aria-label="Деталі та рекомендації">
              <section aria-labelledby="table-title">
                <h3 id="table-title" style={{ margin: "0 0 8px", padding: "25px", fontSize: 18 }}>Підсумок відповідей</h3>
                <table className="table" role="table" aria-describedby="table-title">
                  <thead>
                  <tr><th>Питання</th><th>Тема</th><th>Статус</th></tr>
                  </thead>
                  <tbody>
                  {course.answers.map((r, i) => (
                      <tr style={{ padding: "25px" }} key={i}>
                        <td>{r.q}</td>
                        <td>{r.topic}</td>
                        <td style={{ padding: "25px" }} className={r.status === "ok" ? "ok" : ""}>
                          {r.status === "ok" ? "Правильно" : "Помилка"}
                        </td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </section>

              <section style={{ padding: "25px" }} className="cr-reco" aria-labelledby="reco-title">
                <h3 id="reco-title" style={{ margin: 0, padding: "25px", fontSize: 18 }}>Рекомендації та наступні курси</h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
                  {course.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                </ul>
                <p className="muted" style={{ margin: "6px 0 0" }}>
                  Порада: оберіть один напрям і закріпіть знання міні-проєктом (MVP + 5 інтерв’ю з ЦА).
                </p>
              </section>
            </div>
          </div>

          <div className="cr-actions w-full" style={{ padding: "25px", width: "100%", display: "flex", alignItems: "center", gap: 8 }}>
            <button className="btn ghost" type="button" aria-label="Зберегти як PDF" onClick={() => window.print()}>
              Друк / PDF
            </button>
          </div>
        </div>
      </section>
  );
};

/* ---------- Page ---------- */
const Page = () => {
  const { t } = useTranslationWrapper();
  const [selectedId, setSelectedId] = useState<string>(courses[0].id);
  const selectedCourse = useMemo(() => courses.find((c) => c.id === selectedId)!, [selectedId]);

  return (
      <div>
        <h2>{t("account.personal_offers")}</h2>

        {/* ===== Карточки курсів (вибір) ===== */}
        <div className="course-cards" role="tablist" aria-label="Пройдені курси">
          {courses.map((c) => {
            const active = c.id === selectedId;
            return (
                <button
                    key={c.id}
                    role="tab"
                    aria-selected={active}
                    aria-current={active ? "true" : undefined}
                    className={`course-card ${active ? "active" : ""}`}
                    onClick={() => setSelectedId(c.id)}
                    title={`Пройдено: ${fmtDate(c.completedAt)}`}
                >
                  {/* Бейдж активної картки */}
                  {active && <span className="selected-chip" aria-hidden="true">Обрано</span>}

                  <div className="card-title">{c.title}</div>
                  <div className="card-badge">{c.badge}</div>
                  <div className="card-date">Пройдено: {fmtDate(c.completedAt)}</div>
                  <div className="card-progress">
                    <span style={{ ["--w" as any]: `${c.resultPercent}%` }} />
                  </div>
                </button>
            );
          })}
        </div>

        {/* ===== Секція результатів для обраного курсу ===== */}
        <CourseResultsSection course={selectedCourse} />

        {/* ---------- Styles (styled-jsx) ---------- */}
        <style jsx>{`
          :root {
            --bg: #ffffff;
            --card: #f8fafc;
            --text: #0f172a;
            --muted: #475569;
            --brand: #2563eb;
            --ok: #16a34a;
            --warn: #f59e0b;
            --shadow: 0 6px 24px rgba(2, 6, 23, .08);
            --radius: 16px;
          }

          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #0b1220;
              --card: #0f172a;
              --text: #e5e7eb;
              --muted: #94a3b8;
              --shadow: 0 6px 24px rgba(0, 0, 0, .45);
            }
          }

          /* ===== Cards (top) ===== */
          .course-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 16px;
            margin: 8px 0 20px;
          }

          .course-card {
            position: relative;
            text-align: left;
            border-radius: 14px;
            padding: 16px 16px 18px 18px;
            border: 1.5px solid color-mix(in oklab, var(--text) 18%, transparent);
            background: color-mix(in oklab, var(--card) 88%, transparent);
            box-shadow: 0 3px 14px rgba(2, 6, 23, .06);
            cursor: pointer;
            overflow: hidden;
            transition: transform .15s ease, box-shadow .2s ease, border-color .2s ease, background .2s ease;
          }

          .course-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 28px rgba(2, 6, 23, .12);
          }

          .course-card.active {
            border-color: color-mix(in oklab, var(--brand) 85%, transparent);
            border-width: 3px;
            background: rgba(183, 183, 183, 0.38);
            transform: translateY(-2px) scale(1.015);
            box-shadow: 0 12px 36px color-mix(in oklab, var(--brand) 30%, transparent),
            0 0 0 4px color-mix(in oklab, var(--brand) 16%, transparent);
          }

          .course-card.active::before {
            content: "";
            position: absolute;
            inset-block: 0;
            inset-inline-start: 0;
            width: 8px;
            border-radius: 8px 0 0 8px;
            background: linear-gradient(180deg, var(--brand), color-mix(in oklab, var(--brand) 35%, var(--ok)));
            box-shadow: 0 0 0 1px color-mix(in oklab, var(--brand) 50%, transparent) inset;
          }

          .selected-chip {
            position: absolute;
            top: 10px;
            right: 10px;
            font-size: 12px;
            font-weight: 700;
            padding: 6px 10px;
            border-radius: 999px;
            color: #fff;
            background: var(--brand);
            box-shadow: 0 6px 16px color-mix(in oklab, var(--brand) 40%, transparent);
          }

          .course-card:focus-visible {
            outline: 3px solid var(--brand);
            outline-offset: 3px;
          }

          .card-title {
            font-weight: 800;
            line-height: 1.2;
            margin-bottom: 6px;
          }

          .card-badge {
            font-size: 13px;
            opacity: .95;
            margin-bottom: 6px;
          }

          .card-date {
            font-size: 12px;
            opacity: .85;
            margin-bottom: 10px;
          }

          .card-progress {
            height: 8px;
            background: color-mix(in oklab, var(--text) 12%, transparent);
            border-radius: 999px;
            overflow: hidden;
          }

          .card-progress > span {
            display: block;
            height: 100%;
            width: var(--w, 0%);
            background: linear-gradient(90deg, var(--brand), color-mix(in oklab, var(--brand) 40%, var(--ok)));
          }

          /* ===== Results section ===== */
          .course-results {
            font-family: system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
            background: var(--bg);
            color: var(--text);
            padding: clamp(16px, 3vw, 32px);
            display: grid;
            place-items: center;
          }

          .cr-card {
            width: min(960px, 100%);
            background: var(--card);
            border-radius: var(--radius);
            box-shadow: var(--shadow);
            overflow: clip;
            border: 1px solid color-mix(in oklab, var(--text) 10%, transparent);
          }

          .cr-head {
            padding: clamp(16px, 2.5vw, 28px);
            background: linear-gradient(135deg, color-mix(in oklab, var(--brand) 18%, transparent), transparent);
            display: grid;
            gap: 8px;
          }

          .cr-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-weight: 600;
            color: var(--ok);
            background: color-mix(in oklab, var(--ok) 12%, transparent);
            border: 1px solid color-mix(in oklab, var(--ok) 30%, transparent);
            padding: 6px 10px;
            border-radius: 999px;
            width: fit-content;
          }

          .cr-title {
            font-size: clamp(18px, 2.4vw, 26px);
            margin: 0;
          }

          .cr-sub {
            color: var(--muted);
            margin: 0;
          }

          .cr-grid {
            display: grid;
            gap: 20px;
            grid-template-columns: 1.2fr .8fr;
            padding: clamp(16px, 2.8vw, 28px);
          }

          @media (max-width: 880px) {
            .cr-grid {
              grid-template-columns: 1fr;
            }
          }

          .cr-score {
            background: #fff2;
            border: 1px solid color-mix(in oklab, var(--brand) 25%, transparent);
            border-radius: 14px;
            padding: 16px;
            display: grid;
            gap: 12px;
          }

          .stat {
            display: grid;
            grid-template-columns: 1fr auto;
            align-items: center;
            gap: 12px;
            padding: 10px 0;
            border-bottom: 1px dashed color-mix(in oklab, var(--text) 15%, transparent);
          }

          .stat:last-child {
            border-bottom: 0;
          }

          .stat strong {
            font-size: clamp(18px, 2vw, 22px);
          }

          .progress {
            height: 10px;
            background: color-mix(in oklab, var(--text) 8%, transparent);
            border-radius: 999px;
            overflow: hidden;
            position: relative;
          }

          .progress > span {
            display: block;
            height: 100%;
            width: var(--w, 100%);
            background: linear-gradient(90deg, var(--brand), color-mix(in oklab, var(--brand) 40%, var(--ok)));
          }

          .cr-modules, .cr-reco {
            background: #fff1;
            border: 1px solid color-mix(in oklab, var(--text) 12%, transparent);
            border-radius: 14px;
            padding: 16px;
            display: grid;
            gap: 10px;
          }

          .module {
            display: grid;
            gap: 6px;
          }

          .module h4 {
            margin: 0;
            font-size: 16px;
          }

          .pill {
            font-size: 12px;
            font-weight: 600;
            letter-spacing: .2px;
            padding: 4px 8px;
            border-radius: 999px;
            width: fit-content;
            color: #0a0;
            background: color-mix(in oklab, var(--ok) 14%, transparent);
            border: 1px solid color-mix(in oklab, var(--ok) 28%, transparent);
          }

          .table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
            overflow: hidden;
            border-radius: 12px;
            border: 1px solid color-mix(in oklab, var(--text) 12%, transparent);
          }

          .table th, .table td {
            padding: 10px 12px;
            text-align: left;
            vertical-align: top;
            border-bottom: 1px solid color-mix(in oklab, var(--text) 8%, transparent);
          }

          .table th {
            background: color-mix(in oklab, var(--brand) 8%, transparent);
            font-weight: 700;
          }

          .ok {
            color: var(--ok);
            font-weight: 700;
          }

          .muted {
            color: var(--muted);
          }

          .cr-actions {
            display: flex;
            gap: 12px;
            justify-content: flex-end;
            padding: 16px 24px;
            border-top: 1px solid color-mix(in oklab, var(--text) 10%, transparent);
            background: color-mix(in oklab, var(--card) 80%, transparent);
          }

          .btn {
            appearance: none;
            border: 1px solid color-mix(in oklab, var(--brand) 30%, transparent);
            background: var(--brand);
            color: #fff;
            padding: 10px 14px;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
          }

          .btn.ghost {
            background: transparent;
            color: var(--text);
          }

          .btn:active {
            transform: translateY(1px);
          }

          @media print {
            .course-results {
              padding: 0;
              background: #fff;
            }

            .cr-actions {
              display: none;
            }

            .cr-card {
              box-shadow: none;
              border: none;
            }
          }
        `}</style>
      </div>
  );
};

export default Page;
