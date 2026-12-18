"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu } from "lucide";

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

const weddingDate = new Date("2027-05-01T13:00:00+08:00").getTime();

const eventDetails = [
  { label: "Date & time", detail: "February 14, 2027 · 1:00 PM" },
  { label: "Venue", detail: "The Garden, Cebu City" },
  { label: "Dress code", detail: "Sage green, beige formal" },
];


const programDetails = [
  {
    label: "The Program",
    detail: [
      {
        time: "1:00 PM",
        title: "Guest Arrival",
        description: "Welcome and registration of guests.",
      },
      {
        time: "1:30 PM",
        title: "Wedding Processional & Ceremony",
        description: "Entrance of the entourage, exchange of vows, and wedding traditions.",
      },
      {
        time: "3:00 PM",
        title: "Photo Session",
        description: "Signing of marriage documents and photographs with family and entourage.",
      },
      {
        time: "4:30 PM",
        title: "Reception",
        description: "Entrance of the newlyweds, opening remarks, and prayer.",
      },
      {
        time: "5:00 PM",
        title: "Dinner",
        description: "Dinner, heartfelt messages, and well wishes.",
      },
      {
        time: "6:15 PM",
        title: "Wedding Traditions",
        description: "Cake cutting, first dance, games, and special performances.",
      },
      {
        time: "7:30 PM",
        title: "Closing Ceremony",
        description: "Thank-you message, music, dancing, and celebration.",
      },
    ],
  },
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

  const hasWeddingPassed = now !== null && now >= weddingDate;
  const timeDifference = Math.abs(weddingDate - (now ?? weddingDate));
  const countdown = [
    { label: "Days", value: Math.floor(timeDifference / 86_400_000) },
    { label: "Hours", value: Math.floor((timeDifference / 3_600_000) % 24) },
    { label: "Minutes", value: Math.floor((timeDifference / 60_000) % 60) },
    { label: "Seconds", value: Math.floor((timeDifference / 1000) % 60) },
  ];

  return (
    <section aria-label="Countdown to the wedding" className="relative overflow-hidden px-6 py-14 md:py-20 select-none">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={rise} className="mx-auto max-w-4xl text-center">
        <p className="eyebrow">{hasWeddingPassed ? "Every moment since" : "The days are dancing by"}</p>
        <h2 className="mt-3 font-serif text-3xl text-[#c26e4c] md:text-4xl">{hasWeddingPassed ? "Since we said ‘I do’" : "Until we celebrate together"}</h2>
        <div className="mx-auto mt-9 grid max-w-2xl grid-cols-4 divide-x divide-[#c9cabb]">
          {countdown.map((item) => (
            <div key={item.label} className="px-2">
              <motion.p key={item.value} initial={{ opacity: 0.55, y: 5 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-3xl tabular-nums text-sage sm:text-4xl md:text-5xl">
                {String(item.value).padStart(2, "0")}
              </motion.p>
              <p className="mt-2 text-[9px] uppercase tracking-[.2em] text-[#71695b]">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-clip bg-ivory select-none">
      {/* NAVIGATION MENU */}
      <header className="sticky top-0 z-50 w-full bg-ivory backdrop-blur-sm">
        <div className="relative mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6 md:flex-nowrap md:px-12 md:py-6">
        <a href="#top" className="font-serif text-xl tracking-wide text-[#344638]">
          J <span className="text-terracotta">&</span> N
        </a>

        <div className="ml-auto flex items-center gap-3 md:hidden">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-sage/40 text-[#344638] transition hover:bg-sage hover:text-ivory"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span className="sr-only">{mobileMenuOpen ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-5 w-5">
              <img
                src="/menu.svg"
                alt=""
                className={`absolute inset-0 h-5 w-5 transition-all duration-200 ${mobileMenuOpen ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
              />
              <img
                src="/x.svg"
                alt=""
                className={`absolute inset-0 h-5 w-5 transition-all duration-200 ${mobileMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"}`}
              />
            </span>
          </button>
        </div>

        {/* NAVIGATIONS */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 text-[10px] uppercase tracking-[.18em] text-[#46513f] md:flex lg:gap-9 lg:tracking-[.22em]">
          <a className="hover:text-terracotta" href="#story">Our story</a>
          <a className="hover:text-terracotta" href="#event-details">Event Details</a>
          <a className="hover:text-terracotta" href="#program">Program</a>
          <a className="hover:text-terracotta" href="#entourage">Entourage</a>
          <a className="hover:text-terracotta" href="#faq">FAQ</a>
          <a className="hover:text-terracotta" href="#rsvp">RSVP</a>
        </nav>

        <a
          href="#rsvp"
          className="hidden rounded-full border border-sage/40 px-4 py-2 text-[10px] uppercase tracking-[.17em] text-[#344638] transition hover:bg-sage hover:text-ivory md:inline-flex"
        >
          Save your seat
        </a>

        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!mobileMenuOpen} className="absolute inset-x-4 top-full mt-2 grid gap-1 rounded-sm border border-[#d8d5c8] bg-ivory p-3 shadow-lg md:hidden">
            {[
              ["Our story", "#story"],
              ["Event Details", "#event-details"],
              ["Program", "#program"],
              ["Entourage", "#entourage"],
              ["FAQ", "#faq"],
              ["RSVP", "#rsvp"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-xs uppercase tracking-[.16em] text-[#344638] transition hover:bg-[#f0eee4] hover:text-terracotta">
                {label}
              </a>
            ))}
            <a href="#rsvp" onClick={() => setMobileMenuOpen(false)} className="mt-1 rounded-full bg-sage px-4 py-3 text-center text-[10px] uppercase tracking-[.17em] text-ivory transition hover:bg-[#52684d]">
              Save your seat
            </a>
        </nav>
        </div>
      </header>
      
      {/* Top Section */}
      <section
        id="top"
        className="relative mx-3 min-h-[min(640px,calc(100svh-120px))] overflow-hidden rounded-[3px] bg-ivory sm:mx-6 sm:min-h-[620px] md:mx-8 md:min-h-[700px]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(31,48,36,.66), rgba(31,48,36,.05)), url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85')",
          }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b2b20]/50 via-transparent to-[#1b2b20]/15" />

        <div className="relative mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-between gap-12 px-6 py-8 text-ivory sm:px-10 sm:py-10 md:min-h-[700px] md:px-20 md:py-14">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[9px] uppercase tracking-[.2em] sm:text-[10px] sm:tracking-[.3em]"
          >
            A garden celebration · Cebu City, Philippines
          </motion.p>

          <div className="max-w-3xl pb-8">
            <motion.p
              variants={rise}
              initial="hidden"
              animate="visible"
              className="mb-4 font-serif text-lg italic text-ivory"
            >
              The beginning of our forever
            </motion.p>
            <motion.h1
              variants={rise}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.12 }}
              className="font-serif text-[clamp(3rem,13vw,4.5rem)] leading-[.95] tracking-[-.04em] sm:text-7xl md:text-8xl"
            >
              Jessrhyl <span className="font-light italic text-ivory">&</span>
              <br /> Nerie
            </motion.h1>
            <motion.div
              variants={rise}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.24 }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-8 sm:gap-5"
            >
              <p className="text-[11px] uppercase tracking-[.24em]">May 01, 2027</p>
              <span className="h-px w-10 bg-ivory/70" />
              <p className="text-[11px] uppercase tracking-[.24em]">You’re invited</p>
            </motion.div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <p className="max-w-[220px] font-serif text-xs italic leading-relaxed text-white/80 sm:text-sm">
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
      <section id="story" className="px-7 py-10 md:px-12 md:py-15">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="eyebrow">A little love story</p>
            <h2 className="mt-3 font-serif text-2xl text-[#344638] md:text-3xl">Our story, <em className="font-normal text-terracotta">in bloom.</em></h2>
            <p className="mx-auto mt-4 max-w-xl font-serif text-base italic leading-7 text-[#747464]">Four little chapters that brought us to this day.</p>
          </div>
          <div className="relative mx-auto max-w-4xl">
            <div aria-hidden="true" className="absolute bottom-0 left-[10px] top-0 border-l border-[#b8c5b1] md:left-1/2" />
            <div className="space-y-3 md:space-y-5">
              {[
                { title: "How we met", description: "A chance meeting turned into an easy conversation, then the start of something neither of us wanted to end.", image: "photo-1522673607200-164d1b6ce486", alt: "A couple sharing a joyful moment" },
                { title: "The beginning", description: "First dates, favorite little rituals, and laughter made the beginning feel like finding our favorite place.", image: "photo-1516589178581-6cd7833ae3b2", alt: "A couple walking together outdoors" },
                { title: "Growing together", description: "Through every season, we learned to cheer each other on and make a home in all the ordinary moments.", image: "photo-1523438885200-e635ba2c371e", alt: "A couple celebrating together" },
                { title: "The proposal", description: "One heartfelt question, one happy yes, and a promise to keep choosing each other for all the days ahead.", image: "photo-1532712938310-34cb3982ef74", alt: "A romantic celebration with flowers" },
              ].map((chapter, index) => (
                <div key={chapter.title} className={`relative grid grid-cols-[22px_minmax(0,1fr)] items-center gap-4 md:grid-cols-[1fr_64px_1fr] md:gap-6 ${index % 2 === 1 ? "md:-mt-36" : ""}`}>
                  <span aria-hidden="true" className="absolute left-[4px] top-7 z-10 h-3 w-3 rounded-full border-[3px] border-ivory bg-terracotta shadow-[0_0_0_1px_#9aaa8c] md:left-1/2 md:-translate-x-1/2" />
                  <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={rise} className={`col-start-2 min-w-0 md:row-start-1 ${index % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-3 md:text-left"}`}>
                    <img src={`https://images.unsplash.com/${chapter.image}?auto=format&fit=crop&w=900&q=80`} alt={chapter.alt} className={`aspect-[16/10] w-full max-w-[250px] object-cover ${index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"}`} />
                    <div className="pt-3">
                      <p className="text-[9px] uppercase tracking-[.2em] text-terracotta">Chapter 0{index + 1}</p>
                      <h3 className="mt-1 font-serif text-xl text-[#344638]">{chapter.title}</h3>
                      <p className={`mt-2 max-w-[390px] text-sm leading-6 text-[#696b60] ${index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"}`}>{chapter.description}</p>
                    </div>
                  </motion.article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Event Details */}
      <section id="event-details" className="relative overflow-hidden bg-[#f0eee4] px-7 py-10 md:px-12 md:py-15">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 bottom-0 font-serif text-[200px] leading-none text-[#dfe0d1]/60">✳</div>
        <div className="relative mx-auto max-w-5xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={rise}>
            <p className="eyebrow">A day to remember</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#344638] md:text-4xl">Meet us <em className="font-normal text-terracotta">in the garden.</em></h2>
            <p className="mx-auto mt-4 max-w-lg font-serif text-md italic leading-7 text-[#747464]">We can’t wait to celebrate with you at The Garden, Cebu City.</p>
          </motion.div>

          <div className="mt-8 grid border-y border-[#c9cabb] sm:mt-12 sm:grid-cols-3">
            {eventDetails.map((item, index) => (
              <motion.div key={item.label} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} variants={rise} className={`px-5 py-7 md:py-9 ${index > 0 ? "border-t border-[#d7d4c7] sm:border-l sm:border-t-0" : ""}`}>
                <span className="font-serif text-sm italic text-terracotta">0{index + 1}</span>
                <p className="mt-2 text-[9px] uppercase tracking-[.22em] text-[#797969]">{item.label}</p>
                <p className="mx-auto mt-2 max-w-[220px] font-serif text-lg leading-snug text-[#344638]">{item.detail}</p>
              </motion.div>
            ))}
          </div>

          <a href="https://maps.google.com/?q=The+Garden+Cebu+City" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 border-b border-terracotta pb-1.5 text-[10px] uppercase tracking-[.18em] text-sage transition hover:text-terracotta">Find the venue <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      
      {/* Wedding Program */}
      <section id="program" className="relative overflow-hidden bg-[#eeebdf] px-7 py-10 md:px-12 md:py-15">
        <div aria-hidden="true" className="pointer-events-none absolute -left-14 top-24 font-serif text-[220px] leading-none text-[#dfe0d1]/60">✳</div>
        <div className="relative mx-auto max-w-5xl">
          <div className="mx-auto grid w-full max-w-2xl grid-cols-1">
            {programDetails.map((section, sectionIndex) => (
              <div key={section.label} className="mx-auto w-full max-w-xl">
                <div className="mb-6 flex flex-col items-center border-b border-[#c9cabb] pb-4 text-center">
                 <h3 className="mt-1 font-serif text-2xl text-[#344638]">{section.label}</h3>
                </div>
                <div className="ml-1 border-l border-[#c9cabb]">
                  {section.detail.map((item, index) => (
                    <motion.div key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={rise} className="relative grid grid-cols-[68px_1fr] gap-4 py-3.5 pl-5 sm:grid-cols-[76px_1fr] sm:gap-5 sm:pl-6">
                      <span aria-hidden="true" className="absolute -left-[5px] top-[19px] h-[9px] w-[9px] rounded-full border-2 border-[#eeebdf] bg-terracotta" />
                      <time className="pt-0.5 font-serif text-sm italic tabular-nums text-terracotta">{item.time}</time>
                      <div><h4 className="font-serif text-lg leading-tight text-[#344638]">{item.title}</h4><p className="mt-1 text-[13px] leading-5 text-[#696b60]">{item.description}</p></div>
                      {index === section.detail.length - 1 && <span className="absolute -bottom-1 -left-[4px] h-2 w-2 rounded-full bg-[#c9cabb]" />}
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="entourage" className="relative overflow-hidden bg-ivory px-7 py-10 md:px-12 md:py-15">
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 top-8 font-serif text-[190px] leading-none text-[#dfe3d6]/70">❧</div>
        <div className="relative mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p className="eyebrow">Our dearest friends</p>
            <h2 className="mt-3 font-serif text-2xl text-[#344638] md:text-3xl">The Entourage</h2>
            <p className="mx-auto mt-4 max-w-lg font-serif text-sm italic text-[#747464]">With grateful hearts, we celebrate with the ones who have been part of our story.</p>
          </div>
          <div className="grid gap-x-16 gap-y-12 sm:grid-cols-2 md:gap-x-24">
            <div className="border-t border-[#c9cabb] pt-5 text-center">
              <p className="text-[10px] uppercase tracking-[.22em] text-terracotta">Maid of Honor</p>
              <p className="mt-3 font-serif text-md text-[#52684d]">Sophia Martinez</p>
            </div>
            <div className="border-t border-[#c9cabb] pt-5 text-center">
              <p className="text-[10px] uppercase tracking-[.22em] text-terracotta">Best Man</p>
              <p className="mt-3 font-serif text-md text-[#52684d]">Alexander Reyes</p>
            </div>
            <div className="border-t border-[#c9cabb] pt-5 text-center">
              <p className="text-[10px] uppercase tracking-[.22em] text-terracotta">Bridesmaids</p>
              <div className="mt-4 space-y-2 font-serif text-sm text-[#52684d]">
                <p>Isabella Cruz</p><p>Olivia Santos</p><p>Gabriella Flores</p><p>Amelia Garcia</p>
              </div>
            </div>
            <div className="border-t border-[#c9cabb] pt-5 text-center">
              <p className="text-[10px] uppercase tracking-[.22em] text-terracotta">Groomsmen</p>
              <div className="mt-4 space-y-2 font-serif text-sm text-[#52684d]">
                <p>Sebastian Rivera</p><p>Daniel Mendoza</p><p>Nathaniel Torres</p><p>Ethan Castillo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#e9e5d8] px-7 py-10 md:px-12 md:py-15">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="eyebrow">A few little details</p>
            <h2 className="mt-4 font-serif text-4xl text-[#344638]">Good to know</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {faqs.map((item, index) => (
              <motion.article key={item.question} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={rise} className="bg-beige p-7 md:p-8">
                <span className="font-serif text-sm italic text-terracotta">0{index + 1} /</span>
                <h3 className="mt-5 font-serif text-xl leading-tight text-[#344638]">{item.question}</h3>
                <p className="mt-4 text-sm leading-7 text-[#696b60]">{item.answer}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="rsvp" className="relative px-6 py-10 md:px-12 md:py-15">
        <div className="pointer-events-none absolute left-[8%] top-10 hidden font-serif text-7xl italic text-[#dcd8c9] md:block">✳</div>
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Kindly reply by May 20</p>
          <h2 className="mt-4 font-serif text-3xl text-[#344638] sm:text-4xl md:text-5xl">Will you join us?</h2>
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
                <span className="font-serif text-2xl italic text-[#52684d]">Your reply is in bloom. Thank you!</span>
                <p className="mt-3 text-sm text-[#747464]">We can’t wait to celebrate with you.</p>
                <button
                  className="mt-5 text-xs uppercase tracking-[.16em] text-terracotta underline underline-offset-4"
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
                <button type="submit" className="mt-2 bg-sage px-7 py-4 text-[10px] uppercase tracking-[.22em] text-ivory transition hover:bg-[#52684d]">
                  Send your RSVP <span aria-hidden="true"> ↗</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="mt-10 font-serif text-lg italic text-terracotta">With all our love, Jessrhyl & Nerie</p>
        </div>
      </section>

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#d8d5c8] px-7 py-7 text-[9px] uppercase tracking-[.2em] text-[#757769] sm:flex-row md:px-12">
        <span>Jessrhyl & Nerie · 14 February 2027</span>
        <span>Made with love, for our favorite people</span>
        <a href="#top" className="hover:text-terracotta">Back to top ↑</a>
      </footer>
    </main>
  );
}
