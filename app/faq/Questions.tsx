"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./questions.module.css";
const questions = [
  [
    "What types of hearing aids are available at Sound Spectrum?",
    "We offer behind-the-ear (BTE), receiver-in-canal (RIC/RITE), in-the-ear (ITE), in-the-canal (ITC), completely-in-canal (CIC) and invisible-in-canal (IIC) styles.",
  ],
  [
    "How much do hearing aids cost in India?",
    "Prices vary by model, features and whether you need one or two devices. Contact our team for current prices and ask what fitting, warranty and follow-up services are included.",
  ],
  [
    "How do I choose the right hearing aid?",
    "Bring your hearing test results if you have them. Tell us where listening is hardest, what you want to spend and how comfortable you are handling small controls. We can help you compare suitable options.",
  ],
  [
    "Do I need two hearing aids?",
    "That depends on the hearing in each ear. If both ears have hearing loss, two devices may help you tell where sounds come from. Your audiologist can explain your test results and options.",
  ],
  [
    "How does a hearing aid work?",
    "A microphone picks up sound. The device processes and amplifies it, then a small speaker delivers the sound into your ear.",
  ],
  [
    "How long do hearing aids last?",
    "The useful life varies with the model, daily use and maintenance. If the sound changes or the fit feels different, bring your device in so we can check whether it needs cleaning, adjustment or repair.",
  ],
  [
    "Can I try a hearing aid before buying it?",
    "Yes. Ask for a free hearing aid trial when booking at either branch. Our team will confirm which models are available to try.",
  ],
  [
    "Does Sound Spectrum offer after-sales support?",
    "Yes. We offer follow-up appointments for fitting adjustments, device care and servicing. Bring your hearing aids and any accessories you use with them.",
  ],
  [
    "What is a hearing aid and who needs one?",
    "A hearing aid is a small electronic device worn in or behind the ear. If you often miss parts of conversations or need people to repeat themselves, a hearing assessment can help determine whether one would help.",
  ],
];
export function Questions() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className={styles.list}>
      {questions.map(([question, answer], i) => (
        <article key={question}>
          <h2>
            <button
              aria-expanded={active === i}
              aria-controls={"faq-" + i}
              onClick={() => setActive(active === i ? null : i)}
            >
              {question}
              <ChevronDown />
            </button>
          </h2>
          <div aria-hidden={active !== i} id={"faq-" + i}>
            <div>
              <p>{answer}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
