import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";

const EMAIL = "shrihariprasath.bs@gmail.com";

// FormSubmit forwards each submission to EMAIL, with no keys or account. It only
// delivers after the owner clicks the activation link that FormSubmit emails on
// the first submission from the site.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

const contactItems = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 97904 11700", href: "https://wa.me/919790411700", external: true },
  { icon: Phone, label: "Phone", value: "+82 010 7214 9924", href: "tel:+821072149924" },
  { icon: MapPin, label: "Location", value: "Seoul, South Korea" },
];

const inputClass =
  "w-full rounded-xl border border-navy-100 bg-navy-50/50 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 transition";

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    const data = new FormData(form);

    setStatus({ loading: true, success: null, error: null });
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("user_name"),
          email: data.get("user_email"),
          message: data.get("message"),
          _replyto: data.get("user_email"),
          _subject: `Portfolio enquiry from ${data.get("user_name")}`,
          _template: "table",
          _honey: data.get("_honey"),
        }),
      });
      const result = await response.json();
      // FormSubmit reports failures (such as a form that isn't activated yet)
      // in the body, with success as the string "true" or "false".
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || `FormSubmit returned ${response.status}`);
      }
      setStatus({ loading: false, success: "Thank you. Your message has been sent.", error: null });
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus({
        loading: false,
        success: null,
        error: `Sorry, the message could not be sent. Please email ${EMAIL} directly.`,
      });
    }
  };

  return (
    <Section id="contact" tone="deep">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            dark
            title="Professional enquiries"
            intro="Enquiries are welcome about automotive embedded software, AUTOSAR platforms, software-defined vehicles and electric vehicle programs."
          />
          <dl className="divide-y divide-white/15 border-y border-white/15">
            {contactItems.map(({ icon: Icon, label, value, href, external }) => (
              <div key={label} className="flex items-center gap-5 py-5">
                <Icon size={22} className="shrink-0 text-accent-light" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-sm text-navy-200">{label}</dt>
                  <dd className="text-lg font-semibold text-white [overflow-wrap:anywhere]">
                    {href ? (
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="transition-colors hover:text-accent-light"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="self-start space-y-5 rounded-3xl bg-white p-6 text-navy-900 md:p-10"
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
            <textarea id="message" name="message" rows="5" required placeholder="Your message" className={`${inputClass} resize-none`} />
          </div>

          {/* Honeypot: hidden from people, filled in by spam bots. */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <button
            type="submit"
            disabled={status.loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 py-3.5 font-semibold text-white hover:bg-navy-700 transition-colors disabled:opacity-60"
          >
            <Send size={16} /> {status.loading ? "Sending..." : "Send message"}
          </button>

          {status.success && <p role="status" className="text-sm font-medium text-emerald-700">{status.success}</p>}
          {status.error && <p role="alert" className="text-sm font-medium text-red-600">{status.error}</p>}
        </form>
      </div>
    </Section>
  );
}
