import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/siteData';
import { buttonStyles } from './ui/buttonStyles';
import Eyebrow from './ui/Eyebrow';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] items-start gap-10 sm:w-[min(1240px,calc(100%-3rem))] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Eyebrow>Common Questions</Eyebrow>
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Before you start your project
          </h2>
          <p className="mb-7 leading-relaxed text-slate-600">
            Straight answers on combining studies, regulatory approvals and preparing a site brief.
          </p>
          <a
            href="mailto:geomarteysconsult@gmail.com?subject=Project%20Enquiry%20-%20Geomatey%27s%20Consults"
            className={buttonStyles('outline')}
          >
            Email a Question
          </a>
        </div>

        <div className="grid gap-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div
                key={faq.question}
                className={`rounded-3xl border px-6 transition ${
                  isOpen ? 'border-brandblue-600/30 bg-white shadow-soft' : 'border-navy-900/10 bg-white/70'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-heading text-base font-bold text-navy-900 sm:text-[1.03rem]"
                  >
                    {faq.question}
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                        isOpen
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-slate-300 bg-white text-brandblue-700'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} role="region" className="pb-5 text-sm leading-[1.75] text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
