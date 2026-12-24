import { CalendarPlus, Ear, Headphones, ShieldCheck } from "lucide-react";
export function HowWeWork({
  open,
}: {
  open: (title?: string, subject?: string) => void;
}) {
  return (
    <section id="work" className="center">
      <div className="wrap">
        <h2>How We Work</h2>
        <p>Your journey to better hearing with expert care at every step</p>
        <div className="grid">
          {[CalendarPlus, Ear, Headphones, ShieldCheck].map((Icon, i) => (
            <button
              key={i}
              onClick={() =>
                open(
                  undefined,
                  ["Appointment", "Evaluation", "Trial", "Fitting"][i],
                )
              }
            >
              <span className="orb">
                <Icon />
                <b>{i + 1}</b>
              </span>
              <div className="step">
                <Icon />
                <h3>
                  {
                    [
                      "Book Your Appointment",
                      "Advanced Hearing Evaluation",
                      "Experience a Free Trial",
                      "Buy if You Are Satisfied",
                    ][i]
                  }
                </h3>
                <p>
                  {
                    [
                      "Schedule a visit at your nearest Sound Spectrum clinic and take the first step toward better hearing.",
                      "Our audiologists assess your hearing and explain your test results.",
                      "Try hearing aids in everyday situations before deciding.",
                      "Choose the device that fits your needs and get help with fitting and follow-up care.",
                    ][i]
                  }
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
