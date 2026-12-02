import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, Send, Copy, Check, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { profile } from "../data/portfolio.js";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) err.message = "Please write at least 10 characters.";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (!FORMSPREE_ID) {
      // Form not connected yet: open the visitor's email app with the message filled in.
      const body = encodeURIComponent(`${form.message}\n\n- ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry from " + form.name)}&body=${body}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked; the address is still visible to copy by hand */
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Let's work together" text="I'm open to full-time Full Stack Developer (AI Engineer) roles. Send a message and I'll get back to you." />
        <div className="contact">
          <Reveal className="contact__info">
            <div className="card contact__card">
              <span className="contact__icon"><Mail size={20} /></span>
              <div className="contact__body">
                <span className="contact__label">Email</span>
                <a href={`mailto:${profile.email}`} className="contact__value">{profile.email}</a>
              </div>
              <button className="icon-btn" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            <a className="card contact__card contact__card--link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="contact__icon"><Linkedin size={20} /></span>
              <div className="contact__body"><span className="contact__label">LinkedIn</span><span className="contact__value">Saba Yasmeen Kamdod</span></div>
            </a>
            <a className="card contact__card contact__card--link" href={profile.github} target="_blank" rel="noreferrer">
              <span className="contact__icon"><Github size={20} /></span>
              <div className="contact__body"><span className="contact__label">GitHub</span><span className="contact__value">sabaykamdod07</span></div>
            </a>
            <div className="card contact__card">
              <span className="contact__icon"><MapPin size={20} /></span>
              <div className="contact__body"><span className="contact__label">Location</span><span className="contact__value">{profile.location}</span></div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="card contact__form-wrap">
            <form className="form" onSubmit={submit} noValidate>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" value={form.name} onChange={update} placeholder="e.g. Priya Sharma" autoComplete="name" aria-invalid={!!errors.name} />
                  {errors.name && <span className="field__error">{errors.name}</span>}
                </div>
                <div className="field">
                  <label htmlFor="email">Your email</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={update} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} />
                  {errors.email && <span className="field__error">{errors.email}</span>}
                </div>
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} value={form.message} onChange={update} placeholder="Tell me about the role or project…" aria-invalid={!!errors.message} />
                {errors.message && <span className="field__error">{errors.message}</span>}
              </div>
              <button className="btn btn--primary btn--lg form__submit" type="submit" disabled={status === "sending"}>
                {status === "sending" ? <><Loader2 size={18} className="spin" /> Sending…</> : <><Send size={18} /> Send message</>}
              </button>
              <AnimatePresence>
                {status === "sent" && (
                  <motion.p className="form__msg form__msg--ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <CheckCircle2 size={17} /> Message sent. Thank you, I'll reply soon.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p className="form__msg form__msg--err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <AlertCircle size={17} /> The message didn't send. Please try again, or email {profile.email} directly.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
