import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Reveal from "../common/Reveal";
import { DownloadIcon, GlobeIcon, MailIcon, PhoneIcon } from "../common/Icons";
import { SITE } from "../../data/site";
import "./contact.scss";

const spinnerVariants = {
  animate: {
    rotate: 360,
    transition: { repeat: Infinity, ease: "linear" as const, duration: 1 },
  },
};

const info = [
  { Icon: MailIcon, label: "Mail", value: "alessandrocavaliere41@gmail.com", href: "mailto:alessandrocavaliere41@gmail.com" },
  { Icon: GlobeIcon, label: "Languages", value: "English, Italian" },
  { Icon: PhoneIcon, label: "Phone", value: "+39 3200786868", href: "tel:+393200786868" },
];

/**
 *  Contact.tsx -> contact details + the email form (EmailJS).
 */
const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState(false);
  const [errorDetail, setErrorDetail] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const lastSent = useRef(0);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    setErrorDetail("");

    // Anti-spam 1: honeypot. Real users never see/fill this field, bots usually do.
    // We pretend everything went fine so the bot does not adapt.
    const honeypot = formRef.current?.elements.namedItem("website") as HTMLInputElement | null;
    if (honeypot?.value) {
      setSuccess(true);
      return;
    }
    // Anti-spam 2: client-side cooldown (also limits accidental double submits)
    if (Date.now() - lastSent.current < 30_000) {
      setError(true);
      return;
    }
    lastSent.current = Date.now();

    setSuccess(false);
    setLoading(true);

    if (formRef.current) {
      emailjs.sendForm("service_mqxpvwp", "template_dvdnb6e", formRef.current, "kvwGAuuFXVQkYjl2z").then(
        () => {
          setSuccess(true);
          setLoading(false);
          formRef.current?.reset();
          setTimeout(() => setSuccess(false), 4000);
        },
        (err: { status?: number; text?: string }) => {
          // Shown to the visitor and logged, so a problem on the EmailJS side
          // (expired Gmail authorization, quota, blocked domain...) is easy to spot.
          console.error("EmailJS error", err);
          setErrorDetail(err?.status ? `${err.status}${err.text ? `: ${err.text}` : ""}` : "");
          setError(true);
          setLoading(false);
        }
      );
    }
  };

  return (
    <div className="section contact">
      <div className="section__inner contact__inner">
        <Reveal className="contact__info">
          <p className="eyebrow">Get in touch</p>
          <h2 className="section-title">
            Contact <span className="gradient-text">Me!</span>
          </h2>
          <ul className="contact__list">
            {info.map(({ Icon, label, value, href }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
              >
                <span className="contact__icon">
                  <Icon />
                </span>
                <div>
                  <h3>{label}</h3>
                  {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                </div>
              </motion.li>
            ))}
          </ul>
          <a className="btn btn--primary" href={SITE.cvUrl} download={SITE.cvFileName}>
            <DownloadIcon /> Download CV
          </a>
        </Reveal>

        <Reveal className="contact__form-wrap" delay={0.15}>
          <form ref={formRef} onSubmit={sendEmail} className="contact__form">
            <div className="contact__hp" aria-hidden="true">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label>
              <span className="visually-hidden">Name</span>
              <input type="text" required maxLength={100} placeholder="Name" name="name" autoComplete="name" />
            </label>
            <label>
              <span className="visually-hidden">Email</span>
              <input type="email" required maxLength={150} placeholder="Email" name="reply_to" autoComplete="email" />
            </label>
            <input
              type="hidden"
              name="time"
              value={new Date().toLocaleString("it-IT", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            />
            <label>
              <span className="visually-hidden">Message</span>
              <textarea rows={6} maxLength={3000} placeholder="Message" name="message" required />
            </label>

            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? (
                <motion.div className="spinner" variants={spinnerVariants} animate="animate" />
              ) : (
                "Submit"
              )}
            </button>

            <div aria-live="polite" className="contact__status">
              {error && (
                <p className="is-error">
                  Error! Please try again, or write me at{" "}
                  <a href="mailto:alessandrocavaliere41@gmail.com">alessandrocavaliere41@gmail.com</a>.
                  {errorDetail && <small> ({errorDetail})</small>}
                </p>
              )}
              {success && <p className="is-success">Success! Message sent.</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </div>
  );
};

export default Contact;
