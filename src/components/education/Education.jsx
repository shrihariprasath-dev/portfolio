import { motion } from "framer-motion";
import { GraduationCap, Trophy, Award, Star } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const educationData = [
  {
    period: "Oct 2025 – Nov 2026",
    degree: "PG Diploma in Electric Vehicles (PGDEV)",
    institution: "Centre for Automotive Research and Tribology (CART), IIT Delhi",
    detail: "Project work in machine learning",
  },
  {
    period: "Jan 2016 – Mar 2021",
    degree: "M.S. by Research, Information & Communication Engineering",
    institution: "Anna University, Chennai",
  },
  {
    period: "2010 – 2013",
    degree: "B.E., Electrical, Electronics & Communications Engineering",
    institution: "KPR Institute of Engineering & Technology, Coimbatore",
  },
];

const awardsData = [
  { icon: Trophy, title: "ZF Star Awards", detail: "Q3 2023 and Q4 2024", issuer: "ZF" },
  { icon: Award, title: "ZF Excellence Awards", detail: "Q4 2022, Q1 2023 and Q3 2024", issuer: "ZF" },
  { icon: Star, title: "UST Global Star Award", detail: "2021", issuer: "UST Global" },
];

export default function Education() {
  return (
    <section id="education" className="relative bg-navy-50 text-navy-900 py-24 md:py-32">
      <div className="absolute inset-0 bg-grid-light" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-16">
        <div>
          <SectionHeading eyebrow="Education" title="Academic background" />
          <div className="space-y-4">
            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex gap-4 rounded-2xl border border-navy-100 bg-white p-5 md:p-6 shadow-sm"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">{edu.period}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy-900">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-slate-600">{edu.institution}</p>
                  {edu.detail && <p className="mt-2 text-sm font-medium text-navy-700">{edu.detail}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="recognition">
          <SectionHeading eyebrow="Recognition" title="Awards" />
          <div className="space-y-4">
            {awardsData.map(({ icon: Icon, title, detail, issuer }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex gap-4 rounded-2xl bg-navy-900 p-5 md:p-6 text-white shadow-lg shadow-navy-900/10"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-navy-900">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">{issuer}</p>
                  <h3 className="mt-1 font-display text-lg font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-navy-200">{detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
