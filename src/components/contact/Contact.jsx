import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const EMAIL = "shrihariprasath.bs@gmail.com";

// EmailJS keys come from Vite env vars (see .env.example). When they are not
// set, the form falls back to opening the visitor's mail client.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const emailJsConfigured = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);

const contactItems = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 97904 11700", href: "https://wa.me/919790411700", external: true },
  { icon: Phone, label: "Phone", value: "+82 010 7214 9924", href: "tel:+821072149924" },
  { icon: MapPin, label: "Location", value: "Seoul, South Korea" },
];

const inputClass =
  "w-full rounded-xl border border-navy-100 bg-navy-50/50 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 transition";

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const sendEmail = (e) => {
    e.preventDefault();
    const form = formRef.current;

    if (!emailJsConfigured) {
      const data = new FormData(form);
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("user_name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("user_name")} <${data.get("user_email")}>`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus({ loading: true, success: null, error: null });
    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, { publicKey: EMAILJS_PUBLIC_KEY })
      .then(() => {
        setStatus({ loading: false, success: "Thanks, your message has been sent.", error: null });
        form.reset();
      })
      .catch((err) => {
        console.error(err);
        setStatus({
          loading: false,
          success: null,
          error: `Sorry, the message could not be sent. Please email ${EMAIL} directly.`,
        });
      });
  };

  return (
    <section id="contact" className="bg-white text-navy-900 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-14">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build reliable vehicle software"
            intro="Open to conversations about automotive embedded software, AUTOSAR platforms, SDV and EV programs."
          />
          <div className="space-y-3">
            {contactItems.map(({ icon: Icon, label, value, href, external }) => (
              <div key={label} className="flex items-center gap-4 rounded-2xl border border-navy-100 p-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="font-semibold text-navy-900 hover:text-accent break-all transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold text-navy-900">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.form
          ref={formRef}
          onSubmit={sendEmail}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="self-start space-y-5 rounded-3xl bg-white p-6 md:p-8 border border-navy-100 shadow-2xl shadow-navy-900/10"
        >
          <div>
            <label htmlFor="user_name" className="mb-2 block text-sm font-semibold text-navy-800">Name</label>
            <input id="user_name" type="text" name="user_name" required placeholder="Your name" className={inputClass} />
          </div>
          <div>
            <label htmlFor="user_email" className="mb-2 block text-sm font-semibold text-navy-800">Email</label>
            <input id="user_email" type="email" name="user_email" required placeholder="you@company.com" className={inputClass} />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-navy-800">Message</label>
            <textarea id="message" name="message" rows="5" required placeholder="How can I help?" className={`${inputClass} resize-none`} />
          </div>

          <button
            type="submit"
            disabled={status.loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 py-3.5 font-semibold text-white hover:bg-navy-700 transition-colors disabled:opacity-60"
          >
            <Send size={16} /> {status.loading ? "Sending..." : "Send message"}
          </button>

          {status.success && <p className="text-sm font-medium text-emerald-600">{status.success}</p>}
          {status.error && <p className="text-sm font-medium text-red-600">{status.error}</p>}
        </motion.form>
      </div>
    </section>
  );
}
