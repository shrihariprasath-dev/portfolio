import { Trophy, Award, Star } from "lucide-react";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";

const educationData = [
  {
    period: "Oct 2025 – Dec 2026",
    degree: "PG Diploma in Electric Vehicles (PGDEV)",
    institution: "Centre for Automotive Research and Tribology (CART), IIT Delhi",
    detail: "Two semesters of EV design, with project work in machine learning",
  },
  {
    period: "Jan 2016 – Mar 2021",
    degree: "M.S. by Research, Information & Communication Engineering",
    institution: "Anna University, Chennai",
  },
  {
    period: "2010 – 2013",
    degree: "B.E., Electronics & Communication Engineering",
    institution: "KPR Institute of Engineering & Technology, Coimbatore",
  },
];

const awardsData = [
  { icon: Trophy, title: "ZF Star Awards", detail: "Q3 2023 and Q4 2024" },
  { icon: Award, title: "ZF Excellence Awards", detail: "Q4 2022, Q1 2023 and Q3 2024" },
  { icon: Star, title: "UST Global Star Award", detail: "2021" },
];

export default function Education() {
  return (
    <Section id="education" tone="mist">
      <SectionHeading title="Education and awards" />
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <ol className="divide-y divide-navy-200 border-y border-navy-200">
          {educationData.map((edu) => (
            <li key={edu.degree} className="py-7">
              <h3 className="font-display text-2xl font-bold leading-tight text-navy-900">{edu.degree}</h3>
              <p className="mt-2 text-lg text-slate-700">{edu.institution}</p>
              {edu.detail && <p className="mt-1 text-slate-600">{edu.detail}</p>}
              <p className="mt-2 font-semibold text-navy-500">{edu.period}</p>
            </li>
          ))}
        </ol>

        <ul id="recognition" className="space-y-4">
          {awardsData.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="flex items-center gap-5 rounded-3xl bg-navy-900 p-6 text-white">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-accent text-navy-950">
                <Icon size={28} />
              </span>
              <span>
                <span className="font-display block text-xl font-bold">{title}</span>
                <span className="mt-1 block text-navy-100">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
