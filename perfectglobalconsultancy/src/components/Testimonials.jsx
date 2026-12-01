
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Amit Sharma",
    role: "Startup Founder",
    initials: "AS",
    color: "#269B50",
    text: "The team made our business registration process much easier. Their guidance was clear, communication was smooth, and everything was explained properly.",
  },
  {
    name: "Priya Mehta",
    role: "Entrepreneur",
    initials: "PM",
    color: "#258BC7",
    text: "I was looking for help with business licensing and GST registration. The team understood my requirements and guided me through the process.",
  },
  {
    name: "Rahul Verma",
    role: "Business Owner",
    initials: "RV",
    color: "#B28A48",
    text: "A convenient experience from start to finish. I appreciated having someone explain the requirements and help me understand the next steps.",
  },
  {
    name: "Neha Gupta",
    role: "Founder",
    initials: "NG",
    color: "#9165B5",
    text: "Their team helped me understand the registrations needed for my business. The communication was helpful and the experience was comfortable.",
  },
  {
    name: "Karan Malhotra",
    role: "Managing Director",
    initials: "KM",
    color: "#D17C55",
    text: "Having business services and digital solutions available through one consultancy made things easier for our team. A helpful experience overall.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setActive((v) => (v + 1) % testimonials.length);
  const previous = () =>
    setActive((v) => (v - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((v) => (v + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-label="Client testimonials"
      className="overflow-hidden bg-[#F6FAF7] py-16 lg:py-20"
    >

      <div className="mx-auto max-w-6xl px-5">

        <header className="mb-9 text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#269B50]">
            Client Testimonials
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#192B23] sm:text-5xl">
            Don't Just Take{" "}
            <span className="font-serif font-normal italic text-[#269B50]">
              Our Word.
            </span>
          </h2>
        </header>

        <div
          className="relative mx-auto h-[410px] max-w-[950px] sm:h-[390px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >

          {testimonials.map((item, index) => {
            const offset =
              (index - active + testimonials.length + 2) %
                testimonials.length - 2;

            const distance = Math.abs(offset);
            const isCenter = offset === 0;

            return (
              <article
                key={item.name}
                role="button"
                tabIndex={0}
                aria-current={isCenter ? "true" : undefined}
                aria-label={`Testimonial ${index + 1} of ${testimonials.length}: ${item.name}`}
                onClick={() => setActive(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(index);
                  }
                }}
                className="testimonial-card absolute left-1/2 top-1/2 flex cursor-pointer flex-col justify-between rounded-2xl border border-[#192B23]/10 bg-white p-6 shadow-[0_15px_45px_rgba(25,43,35,0.10)] sm:p-8"
                style={{
                  zIndex: 10 - distance,
                  opacity: distance === 0 ? 1 : distance === 1 ? 0.7 : 0.3,
                  transform: `
                    translate(-50%, -50%)
                    translateX(${offset * 48}%)
                    scale(${distance === 0 ? 1 : distance === 1 ? 0.84 : 0.7})
                    rotateY(${offset * -8}deg)
                  `,
                  filter: distance === 2 ? "blur(1px)" : "none",
                }}
              >

                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <Quote size={28} className="text-[#269B50]" />

                    <span className="text-xs font-semibold text-[#192B23]/30">
                      {String(index + 1).padStart(2, "0")} / 05
                    </span>
                  </div>

                  <div className="mb-5 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="#E6AD43"
                        stroke="#E6AD43"
                      />
                    ))}
                  </div>

                  <p className="text-base font-medium leading-7 text-[#192B23] sm:text-lg sm:leading-8">
                    "{item.text}"
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-3 border-t border-[#192B23]/10 pt-5">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.initials}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#192B23]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#192B23]/50">
                      {item.role}
                    </p>
                  </div>
                </div>

              </article>
            );
          })}

          {/* Side navigation */}
          <button
            type="button"
            onClick={previous}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#269B50]/25 bg-white text-[#192B23] shadow-md transition hover:bg-[#269B50] hover:text-white sm:left-2 sm:h-12 sm:w-12"
          >
            <ArrowLeft size={19} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#269B50]/25 bg-white text-[#192B23] shadow-md transition hover:bg-[#269B50] hover:text-white sm:right-2 sm:h-12 sm:w-12"
          >
            <ArrowRight size={19} />
          </button>

        </div>

      </div>

      <style>{`
        .testimonial-card {
          width: min(480px, 68vw);
          min-height: 285px;
          transition:
            transform 900ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 800ms ease,
            filter 800ms ease;
          transform-style: preserve-3d;
        }

        @media(max-width: 640px) {
          .testimonial-card {
            width: 76vw;
            min-height: 300px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .testimonial-card {
            transition: none;
          }
        }
      `}</style>

    </section>
  );
}
