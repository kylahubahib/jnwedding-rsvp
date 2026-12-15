"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const scheduleItems = [
  {
    n: "01",
    title: "The ceremony",
    time: "3:30 in the afternoon",
    text: "Join us as we say ‘I do’ beneath the old trees.",
  },
  {
    n: "02",
    title: "The gathering",
    time: "Cocktails at 5 o’clock",
    text: "Wander the garden, find a little something to sip, and say hello.",
  },
  {
    n: "03",
    title: "The feast",
    time: "Dinner & dancing · 6:30 PM",
    text: "A long table, good food, happy tears, and dancing under the stars.",
  },
];

const weddingDate = new Date("2027-06-20T15:30:00+08:00").getTime();

const venueDetails = [
  { label: "The ceremony", detail: "3:30 PM · Please arrive by 3:00 PM" },
  { label: "The celebration", detail: "The Glasshouse Garden, Cebu City" },
  { label: "Getting here", detail: "A Del Rosario Street · Parking is available on site" },
];

const faqs = [
  { question: "Can I bring a plus one?", answer: "We have reserved seats for the guests named on your invitation. Please include your guest when you RSVP." },
  { question: "Are children invited?", answer: "We love your little ones, but this celebration will be an adults-only evening. Thank you for understanding." },
  { question: "Do you have a gift registry?", answer: "Your presence is the greatest gift. If you wish, a small contribution to our future together would mean so much." },
];

function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const remaining = Math.max(0, weddingDate - (now ?? weddingDate));
  const countdown = [
    { label: "Days", value: Math.floor(remaining / 86_400_000) },
    { label: "Hours", value: Math.floor((remaining / 3_600_000) % 24) },
    { label: "Minutes", value: Math.floor((remaining / 60_000) % 60) },
    { label: "Seconds", value: Math.floor((remaining / 1000) % 60) },
  ];

  return (
    <section aria-label="Countdown to the wedding" className="relative overflow-hidden bg-[#f4f0e6] px-6 py-14 md:py-20">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={rise} className="mx-auto max-w-4xl text-center">
        <p className="eyebrow">The days are dancing by</p>
        <h2 className="mt-3 font-serif text-3xl text-[#344638] md:text-4xl">Until we celebrate together</h2>
        <div className="mx-auto mt-9 grid max-w-2xl grid-cols-4 divide-x divide-[#c9cabb]">
          {countdown.map((item) => (
            <div key={item.label} className="px-2">
              <motion.p key={item.value} initial={{ opacity: 0.55, y: 5 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-4xl tabular-nums text-[#59664f] sm:text-5xl md:text-6xl">
                {String(item.value).padStart(2, "0")}
              </motion.p>
              <p className="mt-2 text-[9px] uppercase tracking-[.2em] text-[#8c806d]">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12">
        <a href="#top" className="font-serif text-xl tracking-wide text-[#344638]">
          J <span className="text-[#b76d52]">&</span> N
        </a>

        <nav className="hidden items-center gap-9 text-[10px] uppercase tracking-[.22em] text-[#586253] sm:flex">
          <a className="hover:text-[#b76d52]" href="#story">Our story</a>
          <a className="hover:text-[#b76d52]" href="#details">The day</a>
          <a className="hover:text-[#b76d52]" href="#venue">Venue</a>
          <a className="hover:text-[#b76d52]" href="#faq">FAQ</a>
          <a className="hover:text-[#b76d52]" href="#rsvp">RSVP</a>
        </nav>

        <a
          href="#rsvp"
          className="rounded-full border border-[#68745e]/40 px-4 py-2 text-[10px] uppercase tracking-[.17em] text-[#46513f] transition hover:bg-[#59664f] hover:text-[#fbf8ef]"
        >
          Save your seat
        </a>
      </header>

      <section
        id="top"
        className="relative mx-4 min-h-[620px] overflow-hidden rounded-[3px] bg-[#344638] sm:mx-8 md:min-h-[700px]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(31,48,36,.66), rgba(31,48,36,.05)), url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b2b20]/50 via-transparent to-[#1b2b20]/15" />

        <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col justify-between px-7 py-10 text-[#fbf8ef] sm:px-14 md:min-h-[700px] md:px-20 md:py-14">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase tracking-[.3em]"
          >
            A garden celebration · Cebu City, Philippines
          </motion.p>

          <div className="max-w-3xl pb-8">
            <motion.p
              variants={rise}
              initial="hidden"
              animate="visible"
              className="mb-4 font-serif text-lg italic text-[#e8d8be]"
            >
              The beginning of our forever
            </motion.p>
            <motion.h1
              variants={rise}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.12 }}
              className="font-serif text-6xl leading-[.9] tracking-[-.045em] sm:text-8xl md:text-[112px]"
            >
              Jessrhyl <span className="font-light italic text-[#e8d8be]">&</span>
              <br /> Nerie
            </motion.h1>
            <motion.div
              variants={rise}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <p className="text-[11px] uppercase tracking-[.24em]">June 20, 2027</p>
              <span className="h-px w-10 bg-[#e8d8be]/70" />
              <p className="text-[11px] uppercase tracking-[.24em]">You’re invited</p>
            </motion.div>
          </div>

          <div className="flex items-end justify-between">
            <p className="max-w-[220px] font-serif text-sm italic leading-relaxed text-white/80">
              A little love letter to the people who make life bloom.
            </p>
            <a
              href="#story"
              aria-label="Scroll to our story"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/50 text-xl transition hover:bg-white hover:text-[#344638]"
            >
              ↓
            </a>
          </div>
        </div>

        <span className="pointer-events-none absolute -right-10 top-24 hidden rotate-90 font-serif text-[10px] uppercase tracking-[.32em] text-white/70 md:block">
          With love, Jessrhyl & Nerie
        </span>
      </section>

      <Countdown />

      {/* Our Story */}
      <section
        id="story"
        className="mx-auto grid max-w-6xl gap-12 px-7 py-24 md:grid-cols-[.8fr_1.2fr] md:gap-24 md:px-12 md:py-32"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={rise}
        >
          <p className="eyebrow">A note from us</p>
          <h2 className="mt-5 max-w-sm font-serif text-5xl leading-[1.04] text-[#344638] md:text-6xl">
            Our next chapter, <em className="font-normal text-[#b76d52]">in bloom.</em>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={rise}
          className="self-end"
        >
          <p className="max-w-xl font-serif text-xl leading-[1.75] text-[#5c6254]">
            Somehow, all our favorite little moments led us here. We can’t wait to gather under the garden lights, share a meal, and celebrate the start of a life we get to grow together.
          </p>
          <p className="mt-7 font-serif text-2xl italic text-[#9a6d55]">We saved you a place.</p>
        </motion.div>
      </section>

      <section id="venue" className="relative px-7 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[.9fr_1.1fr] md:gap-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={rise}>
            <p className="eyebrow">A place for our favorite people</p>
            <h2 className="mt-5 max-w-md font-serif text-5xl leading-[1.04] text-[#344638] md:text-6xl">Meet us <em className="font-normal text-[#b76d52]">in the garden.</em></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#696b60]">We’ll be waiting at the Glasshouse Garden for a sunlit ceremony and a candlelit evening. Come ready to relax, celebrate, and stay awhile.</p>
            <a href="https://maps.google.com/?q=18+Sampaguita+Lane+Quezon+City" target="_blank" rel="noreferrer" className="mt-7 inline-flex border-b border-[#9a6d55] pb-2 text-[10px] uppercase tracking-[.18em] text-[#59664f] transition hover:text-[#b76d52]">Open in maps <span className="ml-3">↗</span></a>
          </motion.div>
          <div className="border-y border-[#d7d4c7]">
            {venueDetails.map((item, index) => (
              <motion.div key={item.label} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={rise} className="grid gap-2 border-b border-[#d7d4c7] py-6 last:border-0 sm:grid-cols-[.7fr_1.3fr] sm:items-center">
                <span className="font-serif text-2xl italic text-[#9a6d55]">0{index + 1} / {item.label}</span>
                <span className="text-sm leading-6 text-[#696b60]">{item.detail}</span>
              </motion.div>
            ))}
            <div className="grid gap-2 py-6 sm:grid-cols-[.7fr_1.3fr] sm:items-center">
              <span className="font-serif text-2xl italic text-[#9a6d55]">A little note</span>
              <span className="text-sm leading-6 text-[#696b60]">Garden party attire · Think soft colors and shoes you can wander in.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#e9e5d8] px-7 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="eyebrow">A few little details</p>
            <h2 className="mt-4 font-serif text-5xl text-[#344638]">Good to know</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {faqs.map((item, index) => (
              <motion.article key={item.question} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={rise} className="bg-[#f4f0e6] p-7 md:p-8">
                <span className="font-serif text-sm italic text-[#ad755a]">0{index + 1} /</span>
                <h3 className="mt-5 font-serif text-2xl leading-tight text-[#344638]">{item.question}</h3>
                <p className="mt-4 text-sm leading-7 text-[#696b60]">{item.answer}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="details" className="bg-[#e9e5d8] px-7 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="eyebrow">The wedding journal · entry no. 01</p>
            <h2 className="mt-4 font-serif text-5xl text-[#344638]">A day in the garden</h2>
          </div>

          <div className="grid gap-px bg-[#c4c5b4] md:grid-cols-3">
            {scheduleItems.map((item) => (
              <motion.article
                key={item.n}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={rise}
                className="bg-[#f4f0e6] p-8 md:p-10"
              >
                <span className="font-serif text-sm italic text-[#ad755a]">{item.n} /</span>
                <h3 className="mt-7 font-serif text-3xl text-[#344638]">{item.title}</h3>
                <p className="mt-3 text-[10px] uppercase tracking-[.17em] text-[#7a795f]">{item.time}</p>
                <p className="mt-5 max-w-xs text-sm leading-7 text-[#696b60]">{item.text}</p>
              </motion.article>
            ))}
          </div>

          <p className="mt-6 text-center text-xs tracking-wide text-[#747464]">
            The Glasshouse Garden · 18 Sampaguita Lane, Quezon City
          </p>
        </div>
      </section>

      <section id="rsvp" className="relative px-6 py-24 md:px-12 md:py-32">
        <div className="pointer-events-none absolute left-[8%] top-10 hidden font-serif text-7xl italic text-[#dcd8c9] md:block">✳</div>
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Kindly reply by May 20</p>
          <h2 className="mt-4 font-serif text-5xl text-[#344638] md:text-6xl">Will you join us?</h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#6e7063]">
            Let us know if we’ll be saving you a seat at the garden table.
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-10 border-y border-[#aeb3a0] py-8"
              >
                <span className="font-serif text-3xl italic text-[#53634d]">Your reply is in bloom. Thank you!</span>
                <p className="mt-3 text-sm text-[#747464]">We can’t wait to celebrate with you.</p>
                <button
                  className="mt-5 text-xs uppercase tracking-[.16em] text-[#9a6d55] underline underline-offset-4"
                  onClick={() => setSubmitted(false)}
                >
                  Edit your reply
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubmitted(true);
                }}
                className="mx-auto mt-10 grid max-w-lg gap-5 text-left"
              >
                <label className="field-label">
                  Your name
                  <input required name="name" autoComplete="name" placeholder="First and last name" className="field-input" />
                </label>
                <label className="field-label">
                  Email address
                  <input required name="email" type="email" autoComplete="email" placeholder="you@example.com" className="field-input" />
                </label>
                <label className="field-label">
                  Your reply
                  <select required name="attendance" defaultValue="" className="field-input">
                    <option value="" disabled>Choose one</option>
                    <option value="joyfully-accept">Joyfully accepts</option>
                    <option value="regretfully-decline">Regretfully declines</option>
                  </select>
                </label>
                <label className="field-label">
                  A note for the couple <span className="font-normal normal-case tracking-normal text-[#8d8d7e]">(optional)</span>
                  <textarea name="note" rows={3} placeholder="Dietary notes, song requests, or a little love…" className="field-input resize-y" />
                </label>
                <button type="submit" className="mt-2 bg-[#59664f] px-7 py-4 text-[10px] uppercase tracking-[.22em] text-[#fbf8ef] transition hover:bg-[#3f4d3c]">
                  Send your RSVP <span aria-hidden="true"> ↗</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="mt-10 font-serif text-lg italic text-[#a67a5f]">With all our love, Jessrhyl & Nerie</p>
        </div>
      </section>

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#d8d5c8] px-7 py-7 text-[9px] uppercase tracking-[.2em] text-[#757769] sm:flex-row md:px-12">
        <span>Jessrhyl & Nerie · 20 June 2027</span>
        <span>Made with love, for our favorite people</span>
        <a href="#top" className="hover:text-[#b76d52]">Back to top ↑</a>
      </footer>
    </main>
  );
}
