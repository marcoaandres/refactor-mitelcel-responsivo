'use client';

import { useState } from "react";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

export const Accordion = ({ title, children }: AccordionProps) => {
  const [open, setOpen] = useState(false);
  return (
    <section className="Accordion" data-open={open} data-filled="">
      <button
        className={`AccordionModalButton AccordionModalButton__accordion Accordion__Button ${open ? 'Accordion__Button--open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        type="button"
        aria-expanded={open}
      >
        <div className="AccordionModalButton__content">
          <p className="AccordionModalButton__title">{title}</p>
        </div>
      </button>
      <div
        className={`AccordionModalButton-tabContent Accordion__Content ${
          open ? "" : "Accordion__Content--hidden"
        }`}
      >
        {children}
      </div>
    </section>
  );
};
