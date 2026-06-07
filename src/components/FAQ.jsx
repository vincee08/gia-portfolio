import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import SectionReveal from './SectionReveal';

const faqs = [
  {
    question: "What is your main focus in system development?",
    answer: "I focus on System Mockup Design (UI/UX prototyping), Technical Project Documentation, and Data Analysis. As a BSIT student, I bridge the gap between the initial concept and active software development by delivering high-fidelity interactive Figma wireframes, logical data flowcharts, and structured SRS specifications."
  },
  {
    question: "What tools and standards do you use for UI/UX mockups?",
    answer: "I primarily use Figma for wireframing and prototyping. I apply color psychology, structured grid layout rules, and clear typography choices (like Outfit and Space Grotesk) to ensure dashboards and mobile screens are highly readable, responsive, and intuitive."
  },
  {
    question: "How does your data analysis background translate to system mockups?",
    answer: "Data analysis allows me to build designs grounded in functional logic. I structure database attributes, map entity relationships, and design custom dashboard mockups that display key parameters (such as pH levels in AquaCare or irrigation valve flags in SIS) in clear, actionable graphs."
  },
  {
    question: "What does your work as a technical documentarian cover?",
    answer: "I compile detailed Software Requirement Specifications (SRS), system logic diagrams, database schemas, and step-by-step user guides. This ensures that clients, developers, and testers are completely aligned on the system requirements and flows."
  },
  {
    question: "How do your design mockups help software developers?",
    answer: "By delivering pixel-perfect Figma artboards complete with exact dimension specs, design palettes, font files, and logical flow charts, developers receive a clear blueprint to build from, which eliminates guesswork and accelerates coding."
  }
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border-b border-zinc-200 dark:border-zinc-800 text-left">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left hover:text-primary-500 transition-colors font-tech font-bold text-zinc-950 dark:text-zinc-50"
      >
        <span className="text-base md:text-lg pr-8">{question}</span>
        {isOpen ? (
          <Minus className="text-primary-500 flex-shrink-0" size={18} />
        ) : (
          <Plus className="text-zinc-400 flex-shrink-0" size={18} />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-muted leading-relaxed text-sm md:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section id="faq" className="section-padding bg-zinc-50 dark:bg-zinc-900/10 canvas-dot-grid">
      <div className="max-w-3xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="inline-flex p-3 rounded-2xl bg-primary-100 dark:bg-primary-950/30 text-primary-600 mb-4 border border-primary-250/20">
              <HelpCircle size={24} />
            </div>
            <h2 className="heading-lg font-display">Common Questions</h2>
            <p className="text-muted">
              Frequently asked questions about my mockup design process, database structures, and documentation systems.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="designer-glass rounded-3xl p-6 md:p-8 shadow-sm">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
