"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Como posso reservar?",
    answer:
      "Você pode reservar clicando no botão 'Reserve uma mesa' no topo do nosso site.",
  },
  {
    question: "Há pratos veganos?",
    answer: "Sim, temos várias opções veganas deliciosas.",
  },
  {
    question: "Há lugares para sentar ao ar livre?",
    answer:
      "Sim, nosso terraço ensolarado e nosso aconchegante jardim oferecem assentos para cerca de 100 pessoas. Ideal para refeições relaxantes e deliciosas!",
  },
  {
    question: "Como posso pagar?",
    answer:
      "Totalmente flexível: PIX, dinheiro, cartão de débito ou cartão de crédito – sem problemas.",
  },
  {
    question: "Cães são permitidos?",
    answer:
      "Sim. Eles são sempre bem-vindos! Temos sempre uma tigela de água esperando.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="max-w-7xl mx-auto py-20 px-4">
      {/* Title */}
      <h2 className="text-[45px] font-serif font-bold mb-8 text-center">
        FAQ - Perguntas Frequentes
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="border rounded-lg">
              {/* Question: a real button so it works with keyboard and screen readers */}
              <h3>
                <button
                  type="button"
                  id={`faq-question-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left text-[17px] font-sans p-4 rounded-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500"
                >
                  {faq.question}
                </button>
              </h3>

              {/* Answer */}
              {isOpen && (
                <p
                  id={`faq-answer-${index}`}
                  className="text-[14px] px-4 pb-4 text-gray-700 font-sans"
                >
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
