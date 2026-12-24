import { useState } from "react";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import EvCar from "./EvCar";

// Subjects of the PG Diploma. The texts say what each subject covers in a car;
// they are not claims of industry work, and the diploma project stays out of here.
const subjects = [
  { id: "vehicle", title: "Engineering of electric vehicles", text: "The complete vehicle, and how its systems work together." },
  { id: "battery", title: "Batteries for EVs", text: "The battery pack in the floor, which stores the energy that drives the car." },
  { id: "motor", title: "Motor design for EVs", text: "The traction motor, which turns electrical energy into motion at the wheels." },
  { id: "inverter", title: "Power electronics and inverter design", text: "The inverter, which converts the battery's direct current into alternating current for the motor." },
  { id: "charging", title: "Charging infrastructure design", text: "The charging station and its link to the car, including V2X communication." },
  { id: "storage", title: "Energy storage systems", text: "Three ways to store and supply energy: battery, power capacitor and fuel cell." },
  { id: "monitoring", title: "Automotive noise and condition monitoring", text: "Monitoring systems with applications of AI and machine learning in EVs." },
];

export default function EvDesign() {
  const [chosen, setChosen] = useState("vehicle");
  const { title, text } = subjects.find((s) => s.id === chosen);

  return (
    <Section id="ev" tone="blue">
      <SectionHeading
        dark
        title="Electric vehicle design"
        intro="I studied EV design over two semesters in my PG Diploma at CART, IIT Delhi. Choose a subject to see where it sits in the car."
      />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-14">
        <div>
          <EvCar subject={chosen} />
          <div className="mt-5 min-h-28 md:mt-8" aria-live="polite">
            <p className="font-display text-xl font-bold md:text-2xl">{title}</p>
            <p className="mt-1 text-lg leading-7 text-white">{text}</p>
          </div>
        </div>
        <div role="group" aria-label="EV design subjects" className="divide-y divide-white/25 border-y border-white/25">
          {subjects.map(({ id, title: name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === chosen}
              onClick={() => setChosen(id)}
              className={`block w-full py-3.5 text-left text-lg font-semibold leading-snug transition-[background-color,color,padding] md:py-4 ${
                id === chosen ? "bg-white px-5 text-navy-900" : "px-0 text-white hover:bg-white/10 hover:px-5"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}
