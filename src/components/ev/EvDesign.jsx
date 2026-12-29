import { useState } from "react";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import EvDiagram from "./EvDiagram";
import { BLOCKS, MODES, SIDE_VIEW, TOP_VIEW } from "./evSystem";

export default function EvDesign() {
  const [mode, setMode] = useState(MODES[0]);
  const [picked, setPicked] = useState(null); // block chosen on the drawing

  const caption = picked ? { title: BLOCKS[picked].name, text: BLOCKS[picked].text } : { title: mode.label, text: mode.text };
  const drawing = { mode, picked, onPick: (id) => setPicked(id === picked ? null : id) };

  return (
    <Section id="ev" tone="blue">
      <SectionHeading
        dark
        title="Electric vehicle design"
        intro="This design work was pursued out of personal interest, separate from the role at ZF, through a postgraduate course at CART, IIT Delhi, a renowned Indian research centre for electric vehicle technology that supports leading EV OEMs in the country."
      />

      <div role="group" aria-label="Operating mode" className="flex flex-wrap gap-2 md:gap-3">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m === mode}
            onClick={() => {
              setMode(m);
              setPicked(null);
            }}
            className={`rounded-full border px-4 py-2.5 font-semibold transition-colors md:px-6 ${
              m === mode ? "border-white bg-white text-navy-900" : "border-white/50 text-white hover:bg-white/10"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-28 max-w-3xl md:min-h-20" aria-live="polite">
        <p className="font-display text-xl font-bold md:text-2xl">{caption.title}</p>
        <p className="mt-1 text-lg leading-7 text-white">{caption.text}</p>
      </div>

      <EvDiagram view={SIDE_VIEW} {...drawing} className="mt-6 hidden md:block" />
      <EvDiagram view={TOP_VIEW} {...drawing} className="mx-auto mt-6 max-w-md md:hidden" />

      <p className="mt-6 text-navy-100">
        Choose a mode to see the power flow, or a block to see what it does. This is a general EV layout, not a specific vehicle.
      </p>
    </Section>
  );
}
