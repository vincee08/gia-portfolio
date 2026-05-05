import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import SectionReveal from './SectionReveal';

const faqs = [
  {
    question: "What kind of systems do you specialize in?",
    answer: "I specialize in building real-world systems that solve practical problems. This includes IoT monitoring systems like AquaCare, educational platforms like Kwentong Interaktibo, and business automation tools like POS and facial recognition attendance systems."
  },
  {
    question: "What is your approach to solving real-world problems?",
    answer: "My approach starts with understanding the specific pain points of the end-user. I then design a system that not only solves the problem but is also scalable, efficient, and user-friendly. I bridge the gap between complex technology and practical application."
  },
  {
    question: "Do you handle both hardware and software integration?",
    answer: "Yes! I have experience in IoT (Internet of Things) where I integrate hardware sensors with web-based dashboards for real-time monitoring and control, as seen in my AquaCare project."
  },
  {
    question: "Are your systems mobile-responsive?",
    answer: "Absolutely. Every web-based system I build is designed to be fully responsive, ensuring a seamless experience across desktops, tablets, and smartphones."
  },
  {
    question: "How do you ensure the security of the systems you build?",
    answer: "I follow industry best practices for security, including secure database management, encrypted communications, and robust authentication methods, such as facial recognition or secure login systems."
  }
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border-b border-slate-200 dark:border-slate-800">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left hover:text-primary-500 transition-colors"
      >
        <span className="text-lg font-semibold dark:text-white pr-8">{question}</span>
        {isOpen ? (
          <Minus className="text-primary-500 flex-shrink-0" size={20} />
        ) : (
          <Plus className="text-slate-400 flex-shrink-0" size={20} />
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
            <p className="pb-6 text-muted leading-relaxed">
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
    <section id="faq" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-3xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="inline-flex p-3 rounded-2xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 mb-4">
              <HelpCircle size={24} />
            </div>
            <h2 className="heading-lg">Common Questions</h2>
            <p className="text-muted">
              Frequently asked questions about my development process and expertise.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="glass rounded-3xl p-6 md:p-8 shadow-xl">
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
