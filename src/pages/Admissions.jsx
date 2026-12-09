import { useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/pages.css";

const PHONE = /^01[0-9]{9}$/;

export default function Admissions() {
  const { t, isAr } = useLang();
  const a = t.admissions;
  const v = t.visit;
  usePageTitle(t.meta.title + " · " + a.eyebrow);

  const [form, setForm] = useState({ name: "", phone: "", child: "", stage: "", date: "", time: "", note: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function set(k, val) {
    setForm((f) => ({ ...f, [k]: val }));
    setErrors((e) => ({ ...e, [k]: null }));
  }

  function validate() {
    const next = {};
    if (form.name.trim().length < 3) next.name = v.form.required;
    if (!PHONE.test(form.phone.replace(/\s|-/g, ""))) next.phone = v.form.invalidPhone;
    if (!form.stage) next.stage = v.form.required;
    if (!form.time) next.time = v.form.required;
    if (!form.date) {
      next.date = v.form.required;
    } else {
      const d = new Date(form.date + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const day = d.getDay();
      if (Number.isNaN(d.getTime()) || d <= today || day === 5) {
        next.date = v.form.invalidDate;
      }
    }
    return next;
  }

  function submit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  const message = encodeURIComponent(
    `${v.form.whatsappIntro}\n${v.form.name}: ${form.name}\n${v.form.phone}: ${form.phone}\n${v.form.stage}: ${form.stage}\n${v.form.date}: ${form.date}\n${v.form.time}: ${form.time}${form.child ? "\n" + v.form.child + ": " + form.child : ""}${form.note ? "\n" + v.form.note + ": " + form.note : ""}`
  );

  return (
    <>
      <section className="pagehead">
        <div className="container pagehead__inner">
          <span className="eyebrow">{a.eyebrow}</span>
          <h1>{a.title}</h1>
          <p>{a.subtitle}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <ol className="steps">
            {a.steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 60} className="steps__item">
                <span className="steps__n" aria-hidden="true">{st.n}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </Reveal>
            ))}
          </ol>

          <div className="docbox">
            <h2>{a.docsTitle}</h2>
            <ul>
              {a.docs.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <p className="docbox__note">{a.feeNote}</p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container visitbox">
          <div className="visitbox__intro">
            <span className="eyebrow">{v.eyebrow}</span>
            <h2>{v.title}</h2>
            <p>{v.subtitle}</p>
            <h3>{v.asideTitle}</h3>
            <ul className="visitbox__aside">
              {v.aside.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <p className="visitbox__note">{v.asideNote}</p>
            <a href={t.site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              {t.common.whatsapp}
            </a>
          </div>

          <div className="visitbox__form">
            {sent ? (
              <div className="success" role="status">
                <h3>{v.success.title}</h3>
                <p>
                  {v.success.text
                    .replace("{phone}", form.phone)
                    .replace("{date}", form.date)
                    .replace("{time}", form.time)}
                </p>
                <div className="success__actions">
                  <a className="btn btn--primary" href={t.site.whatsapp + "?text=" + message} target="_blank" rel="noopener noreferrer">
                    {v.success.whatsapp}
                  </a>
                  <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>
                    {v.success.again}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="name">{v.form.name}</label>
                  <input id="name" value={form.name} placeholder={v.form.namePlaceholder}
                    onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} />
                  {errors.name && <small className="field__error">{errors.name}</small>}
                </div>

                <div className="field">
                  <label htmlFor="phone">{v.form.phone}</label>
                  <input id="phone" value={form.phone} placeholder={v.form.phonePlaceholder} dir="ltr" inputMode="tel"
                    onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} />
                  {errors.phone && <small className="field__error">{errors.phone}</small>}
                </div>

                <div className="field">
                  <label htmlFor="child">{v.form.child}</label>
                  <input id="child" value={form.child} placeholder={v.form.childPlaceholder}
                    onChange={(e) => set("child", e.target.value)} />
                </div>

                <div className="field">
                  <label htmlFor="stage">{v.form.stage}</label>
                  <select id="stage" value={form.stage} onChange={(e) => set("stage", e.target.value)} aria-invalid={!!errors.stage}>
                    <option value="">{v.form.stagePlaceholder}</option>
                    {t.stages.items.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                  {errors.stage && <small className="field__error">{errors.stage}</small>}
                </div>

                <div className="field">
                  <label htmlFor="date">{v.form.date}</label>
                  <input id="date" type="date" value={form.date} dir="ltr"
                    onChange={(e) => set("date", e.target.value)} aria-invalid={!!errors.date} />
                  {errors.date && <small className="field__error">{errors.date}</small>}
                </div>

                <div className="field">
                  <label htmlFor="time">{v.form.time}</label>
                  <select id="time" value={form.time} onChange={(e) => set("time", e.target.value)} aria-invalid={!!errors.time}>
                    <option value="">{v.form.timePlaceholder}</option>
                    {v.form.slots.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.time && <small className="field__error">{errors.time}</small>}
                </div>

                <div className="field field--wide">
                  <label htmlFor="note">{v.form.note}</label>
                  <textarea id="note" rows={3} value={form.note} placeholder={v.form.notePlaceholder}
                    onChange={(e) => set("note", e.target.value)} />
                </div>

                <button type="submit" className="btn btn--primary btn--block">{v.form.submit}</button>
                <p className="formnote">{isAr ? "الطلب بيتبعت على واتساب، مفيش دفع أونلاين." : "The request goes out on WhatsApp. No payment online."}</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
