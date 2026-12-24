import { useState } from "react";
import { Plus } from "lucide-react";
import { aids } from "../content";
import { WhatsAppLink } from "./WhatsApp";
const questions = [
  [
    "How do I book a consultation?",
    "Choose Book a Free Hearing Consultation, enter your name and phone number, and select a branch. Send the prepared message in WhatsApp. The clinic will confirm your appointment time.",
  ],
  [
    "Where are your clinics?",
    "Visit us in Unit 4, Madhusudan Nagar, Bhubaneswar or at Dhala Market Complex on College Road in Nimapada. Select your branch under Our Clinics for directions.",
  ],
  [
    "Can I try a hearing aid before buying it?",
    "Yes. Ask for a free trial when you book so the team can discuss available devices with you.",
  ],
  [
    "Which hearing aids are available?",
    "Explore our six hearing aid styles — " +
      aids.map((a) => a[1] + " (" + a[0] + ")").join(", ") +
      ".",
  ],
  [
    "Can I arrange a home visit?",
    "Select a home visit in the contact form and include your city. The clinic will confirm availability for your area on WhatsApp.",
  ],
];
export function FAQ() {
  const [active, toggle] = useState<number | null>(0);
  return (
    <section id="faq" className="wrap">
      <div>
        <label>Common questions</label>
        <h2>
          Frequently Asked <em>Questions</em>
        </h2>
        <div className="ask">
          <WhatsAppLink />
          Ask us on WhatsApp
        </div>
      </div>
      <div>
        {questions.map(([q, a], i) => (
          <article key={q} className={active === i ? "expanded" : ""}>
            <h3>
              <button
                aria-expanded={active === i}
                aria-controls={"answer-" + i}
                onClick={() => toggle(active === i ? null : i)}
              >
                {q}
                <Plus />
              </button>
            </h3>
            <div
              className="answer"
              id={"answer-" + i}
              aria-hidden={active !== i}
            >
              <div>
                <p>{a}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
