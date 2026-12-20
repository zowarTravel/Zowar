import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// DRAFT: set the real publish date before merging.
const PUBLISHED_ISO = "2026-12-20";
const PUBLISHED = "20 December 2026";

export const metadata: Metadata = {
  title: "Downtown Amman (Al-Balad): A Local's Guide to the Old City",
  description:
    "How to spend a day in downtown Amman: the Roman Theatre and Citadel, the Grand Husseini Mosque, the souks, Hashem, Habiba knafeh, Jafra and Duke's Diwan, plus how to get there and when to go.",
  alternates: { canonical: "https://zowar.net/blog/downtown-amman-al-balad" },
  openGraph: {
    title: "Downtown Amman (Al-Balad): A Local's Guide to the Old City",
    description:
      "Roman ruins, souks, falafel at Hashem and knafeh at Habiba: how to spend a day in downtown Amman.",
    url: "https://zowar.net/blog/downtown-amman-al-balad",
    type: "article",
    images: [{ url: "/images/blog/downtown-amman-old-city.jpg", alt: "Evening crowds and market stalls in downtown Amman" }],
  },
  keywords: [
    "downtown Amman",
    "Al-Balad Amman",
    "Wust Al-Balad",
    "things to do in downtown Amman",
    "Roman Theatre Amman",
    "Amman souk",
    "Hashem restaurant",
    "Habiba knafeh",
    "Duke's Diwan",
    "Jafra cafe Amman",
  ],
};

const faqs: [string, string][] = [
  [
    "What is Al-Balad in Amman?",
    "Al-Balad (also called Wust Al-Balad, \"the middle of the town\") is downtown Amman: the old city centre in the valley between Amman's original hills. It is where the Roman Theatre, the Grand Husseini Mosque and the city's oldest souks are, and the Citadel sits on the hill above it.",
  ],
  [
    "Is downtown Amman safe?",
    "Yes. It is crowded, busy and noisy, but it is a normal part of daily life for Ammanis and very safe for visitors. Watch your phone and wallet in the busiest souks, as you would in any crowded market.",
  ],
  [
    "How much time do I need in downtown Amman?",
    "Half a day covers the Roman Theatre, the souks and lunch. A full day lets you add the Citadel, a long coffee at a rooftop café and knafeh in the evening.",
  ],
  [
    "Can I walk from Rainbow Street to downtown?",
    "Yes. It takes about 15 minutes downhill using the stairways off Rainbow Street and Jabal Amman. Walking back up is steep, so many people take a taxi or Careem up and walk down.",
  ],
  [
    "When is the best time to visit downtown Amman?",
    "Late morning to evening on any day except Friday morning, when many shops are closed until after midday prayers. Evenings are the liveliest, especially in summer and during Ramadan.",
  ],
  [
    "Can non-Muslims visit the Grand Husseini Mosque?",
    "Access for non-Muslims is limited and not guaranteed, and the mosque is closed to visitors during prayer times. The outside and the square in front are worth seeing either way. Dress modestly if you go in.",
  ],
];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Downtown Amman (Al-Balad): A Local's Guide to the Old City",
      description:
        "The Roman Theatre, the Citadel, the Grand Husseini Mosque, the souks, and where to eat in downtown Amman.",
      url: "https://zowar.net/blog/downtown-amman-al-balad",
      image: "https://zowar.net/images/blog/downtown-amman-old-city.jpg",
      datePublished: PUBLISHED_ISO,
      dateModified: PUBLISHED_ISO,
      author: {
        "@type": "Person",
        name: "Abdallah Al-Qudsi",
        description: "Founder of Zowar. Grew up in Jordan, with family across the country.",
        url: "https://zowar.net/about",
      },
      publisher: {
        "@type": "Organization",
        name: "Zowar",
        url: "https://zowar.net",
        logo: { "@type": "ImageObject", url: "https://zowar.net/logo.png" },
      },
      inLanguage: "en",
      about: [{ "@type": "Place", name: "Downtown Amman (Al-Balad)" }, { "@type": "City", name: "Amman" }],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const sights = [
  {
    name: "The Roman Theatre",
    detail:
      "Built in the 2nd century AD, when Amman was the Roman city of Philadelphia, and cut into the hillside to seat around 6,000 people. Climb to the top row for the view back across the valley to the Citadel. Two small folklore and popular traditions museums sit inside the theatre's wings. Covered by the Jordan Pass.",
  },
  {
    name: "The Hashemite Plaza",
    detail:
      "The open square in front of the theatre, where families sit in the evenings and children ride bikes. The small Odeon theatre sits on its eastern side.",
  },
  {
    name: "The Citadel (Jabal Al-Qal'a)",
    detail:
      "On the hill directly above downtown: the columns of the Temple of Hercules, the Umayyad Palace and the best views of the city. It is a steep climb, so take a taxi up (a few minutes) and walk down the stairways into the souks.",
  },
  {
    name: "The Grand Husseini Mosque",
    detail:
      "The centre of downtown, built in 1924 under King Abdullah I on the site of a much older mosque. Its pink and white stone and twin minarets are the landmark everyone gives directions from.",
  },
  {
    name: "The Roman Nymphaeum",
    detail:
      "The remains of a large Roman public fountain, a few minutes' walk from the mosque. Small, but easy to add.",
  },
];

const eats = [
  {
    name: "Hashem",
    what: "Falafel, hummus and ful",
    detail:
      "Serving since 1952 in an alley off King Faisal Street, and open 24 hours. No menu: sit down and plates of hummus, ful, falafel, bread, onions and mint arrive. One of the cheapest and best meals in the city.",
  },
  {
    name: "Habiba Sweets",
    what: "Knafeh",
    detail:
      "Serving knafeh since 1951. The famous counter is in a narrow alley off King Faisal Street: order a plate, get it hot and stringy from the tray, and eat it standing up. There is no better dessert downtown.",
  },
  {
    name: "Al Quds Restaurant",
    what: "Mansaf and home cooking",
    detail:
      "Looks like a sweet shop from the street, with a dining room at the back serving mansaf, maqluba and daily stews. An old downtown favourite for a proper lunch on a budget.",
  },
  {
    name: "Jafra",
    what: "Café, breakfast and mezze",
    detail:
      "A café and restaurant over several floors on Prince Mohammad Street, with old photos and lanterns on the walls and a terrace above the street. Good for labneh and bread, mint tea, and an evening of people-watching over the street.",
  },
  {
    name: "Souk Al-Sukkar and the juice stalls",
    what: "Snacks on the go",
    detail:
      "The sugar market beside the mosque is full of sweet shops, nuts and dried fruit. Fresh juice stalls are everywhere downtown: try a sugarcane or carrot-orange juice on the move.",
  },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-14 scroll-mt-20">
      <h2 className="text-2xl font-semibold text-neutral-950 text-balance">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-8 text-neutral-700">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3 text-base leading-7 text-neutral-700">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8694a]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Cards({ items }: { items: { name: string; what?: string; detail: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((s) => (
        <div key={s.name} className="rounded-2xl border border-black/8 bg-white p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold text-neutral-950">{s.name}</p>
            {s.what && <p className="text-sm font-semibold text-[#c8694a]">{s.what}</p>}
          </div>
          <p className="mt-2 text-sm leading-6 text-neutral-600">{s.detail}</p>
        </div>
      ))}
    </div>
  );
}

const toc = [
  ["short-answer", "The short answer"],
  ["what", "What is Al-Balad?"],
  ["sights", "The sights"],
  ["souks", "The souks"],
  ["eat", "Where to eat"],
  ["coffee", "Coffee and history: Duke's Diwan"],
  ["day", "A day in downtown Amman"],
  ["practical", "Getting there and practical tips"],
  ["faq", "FAQ"],
];

export default function DowntownAmman() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="min-h-screen bg-[#faf7f2] text-neutral-900">
        <div className="border-b border-black/8 bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-3xl items-center gap-4 px-6 py-4 text-sm">
            <Link href="/" className="text-neutral-500 hover:text-neutral-800 transition">Zowar</Link>
            <span className="text-neutral-300">/</span>
            <Link href="/blog" className="text-neutral-500 hover:text-neutral-800 transition">Journal</Link>
            <span className="text-neutral-300">/</span>
            <span className="text-neutral-700">Downtown Amman</span>
          </div>
        </div>

        <article className="mx-auto max-w-3xl px-6 py-14">
          <header className="mb-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c8694a] bg-[#fef3ee] px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#c8694a]">
              Neighbourhood Guide · Amman, Jordan
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              Downtown Amman (Al-Balad): A Local&apos;s Guide to the Old City
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-600">
              Rainbow Street and Weibdeh are where Amman sits and talks. Downtown is
              where it shops, prays, bargains and eats. It is loud, crowded and two
              thousand years old, and no trip to Amman is complete without it.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
              <span>By Abdallah Al-Qudsi</span>
              <span>·</span>
              <span>9 min read</span>
              <span>·</span>
              <time dateTime={PUBLISHED_ISO}>{PUBLISHED}</time>
            </div>
          </header>

          <figure className="mb-10">
            <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
              <Image
                src="/images/blog/downtown-amman-old-city.jpg"
                alt="Evening crowds and market stalls in downtown Amman below the hillside houses of Jabal Al-Qal'a"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">Downtown at dusk, with the houses of Jabal Al-Qal&apos;a climbing the hill behind</figcaption>
          </figure>

          <section id="short-answer" className="scroll-mt-20 rounded-3xl border border-black/8 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8694a]">The short answer</p>
            <p className="mt-3 text-base leading-8 text-neutral-700">
              <strong className="text-neutral-950">Give downtown at least half a day, and stay into the evening.</strong>{" "}
              Start at the Citadel and walk down, see the Roman Theatre, wander the
              souks around the Grand Husseini Mosque, eat falafel and hummus at Hashem
              and finish with knafeh at Habiba. Avoid Friday mornings, when much of it
              is closed, and wear comfortable shoes: every route in or out is a hill.
            </p>
          </section>

          <nav className="mt-8 rounded-2xl border border-black/8 bg-white p-5">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-600">In this guide</p>
            <ol className="space-y-1.5 text-sm">
              {toc.map(([id, label], i) => (
                <li key={id} className="flex items-center gap-2">
                  <span className="text-xs font-bold tabular-nums text-[#c8694a]/40">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${id}`} className="text-neutral-700 hover:text-[#c8694a] transition">{label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <Section id="what" title="What is Al-Balad?">
            <p>
              Ammanis call it <em>Al-Balad</em> or <em>Wust Al-Balad</em>, &ldquo;the
              middle of the town&rdquo;. It sits in the valley where Amman began: a
              Roman city called Philadelphia stood here, and when Amman was refounded
              in the late 19th century, the new town grew up in the same valley along
              the old stream. The hills around it, Jabal Amman, Jabal Al-Qal&apos;a and
              Jabal Al-Weibdeh, were the first neighbourhoods.
            </p>
            <p>
              Over the last century the city spread west, and the money, the malls
              and the new restaurants followed. Downtown stayed what it always was:
              the place where everyone in Amman comes to buy things, from spices and
              gold to phone cases and wedding dresses. It is the least polished part of
              the city, and the most alive.
            </p>
          </Section>

          <Section id="sights" title="The sights">
            <Cards items={sights} />
            <p>
              The Roman Theatre and the Citadel are both covered by the Jordan Pass.
              See{" "}
              <Link href="/blog/jordan-pass" className="text-[#c8694a] underline">whether the Jordan Pass is worth it</Link>{" "}
              for your trip.
            </p>
          </Section>

          <figure className="mt-10">
            <div className="relative h-60 w-full overflow-hidden rounded-3xl sm:h-72">
              <Image
                src="/images/blog/amman-view-from-ruins.jpg"
                alt="View over Amman from the Citadel ruins"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">The view from the Citadel, the best place to start a day downtown</figcaption>
          </figure>

          <Section id="souks" title="The souks">
            <p>
              Downtown is not one market but a tangle of them, mostly around the
              Grand Husseini Mosque and along King Faisal Street, King Talal Street
              and the lanes between them.
            </p>
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">Souk Al-Sukkar</strong> — the sugar
                  market beside the mosque, with sweets, nuts, dried fruit, coffee and spices.
                  Follow the smell of cardamom to the coffee roasters.
                </>,
                <>
                  <strong className="text-neutral-950">The gold souk</strong> — a row of
                  small jewellers off King Faisal Street, busiest before weddings and Eid.
                  Gold is sold by weight at the day&apos;s price.
                </>,
                <>
                  <strong className="text-neutral-950">The vegetable market</strong> — the
                  covered fruit and vegetable souk near King Talal Street. Noisy, colourful
                  and the best place to see everyday Amman shopping.
                </>,
                <>
                  <strong className="text-neutral-950">Clothes and everything else</strong>{" "}
                  — streets of fabric shops, second-hand clothes, kitchenware and keffiyehs.
                  Good for a red-and-white shmagh at a local price.
                </>,
              ]}
            />
            <p>
              Bargaining is normal for souvenirs, clothes and anything without a price
              on it. It is not expected for food, juice or groceries.
            </p>
          </Section>

          <Section id="eat" title="Where to eat">
            <p>
              Downtown is where you find the cheapest good food in Amman. These are the
              places locals send visitors:
            </p>
            <Cards items={eats} />
            <p>
              For more, see our guides to the{" "}
              <Link href="/blog/best-breakfast-amman" className="text-[#c8694a] underline">best breakfast in Amman</Link>{" "}
              and{" "}
              <Link href="/blog/best-dinner-amman" className="text-[#c8694a] underline">best dinner in Amman</Link>.
            </p>
          </Section>

          <figure className="mt-10">
            <div className="relative h-60 w-full overflow-hidden rounded-3xl sm:h-72">
              <Image
                src="/images/blog/knafeh-downtown-amman.jpg"
                alt="Knafeh served in downtown Amman"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">Knafeh, eaten standing up in the alley, is the only correct way to end a day downtown</figcaption>
          </figure>

          <Section id="coffee" title="Coffee and history: Duke's Diwan">
            <p>
              At 12 King Faisal Street, up a narrow staircase, is one of the oldest
              surviving buildings in modern Amman. It was built in 1924 as the
              city&apos;s first post office, later housed the Ministry of Finance, and
              then spent about fifty years as the Haifa Hotel. In 2001 Mamdouh
              Bisharat, known as &ldquo;the Duke&rdquo;, saved it from demolition and
              turned it into a diwan, a gathering place for artists and writers. Its
              rooms are furnished like an old Ammani home, with windows over the
              busiest street downtown.
            </p>
            <p>
              Entry is usually free or a small donation. Go for a quiet tea away from
              the crowds, and to see what the city looked like when this was its main
              street.
            </p>
          </Section>

          <Section id="day" title="A day in downtown Amman">
            <ol className="space-y-4">
              {[
                ["Morning", "Take a taxi to the Citadel and get there early, before the heat and the tour groups. Spend an hour among the ruins and the views."],
                ["Late morning", "Walk down the stairways from the Citadel into downtown, and cross to the Roman Theatre. Climb to the top row."],
                ["Lunch", "Hashem for falafel and hummus, or Al Quds for mansaf."],
                ["Afternoon", "Wander the souks around the Grand Husseini Mosque and Souk Al-Sukkar. Stop for tea at Duke's Diwan."],
                ["Evening", "Knafeh at Habiba, then an evening on the terrace at Jafra. Or walk up the stairs to Rainbow Street for dinner."],
              ].map(([time, text]) => (
                <li key={time} className="rounded-2xl border border-black/8 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#c8694a]">{time}</p>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
                </li>
              ))}
            </ol>
            <p>
              Want to fit downtown into a longer trip? Our{" "}
              <Link href="/blog/3-days-in-amman" className="text-[#c8694a] underline">3 days in Amman itinerary</Link>{" "}
              puts it on day two.
            </p>
          </Section>

          <Section id="practical" title="Getting there and practical tips">
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">From Rainbow Street:</strong> walk
                  down the stairways from Jabal Amman (about 15 minutes). Take a taxi back
                  up unless you like a climb.
                </>,
                <>
                  <strong className="text-neutral-950">From west Amman:</strong> Careem,
                  Uber or a yellow taxi. Ask for &ldquo;Al-Balad&rdquo; or the Roman Theatre
                  (<em>al-mudarraj al-Roumani</em>).
                </>,
                <>
                  <strong className="text-neutral-950">Do not drive.</strong> The streets are
                  narrow, one-way and jammed, and parking is almost impossible.
                </>,
                <>
                  <strong className="text-neutral-950">Friday mornings:</strong> many shops
                  are closed until after the midday prayer. Saturday to Thursday is best.
                </>,
                <>
                  <strong className="text-neutral-950">Cash:</strong> most small places do
                  not take cards. Carry small notes.
                </>,
                <>
                  <strong className="text-neutral-950">Dress:</strong> downtown is more
                  conservative than west Amman. Covered shoulders and knees are a good idea,
                  and essential if you go into the mosque.
                </>,
              ]}
            />
          </Section>

          <section id="faq" className="mt-14 scroll-mt-20 rounded-3xl border border-black/8 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-neutral-950 text-balance">Frequently asked questions</h2>
            <div className="mt-5 space-y-6">
              {faqs.map(([q, a]) => (
                <div key={q}>
                  <p className="font-semibold text-neutral-900">{q}</p>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 rounded-3xl border border-black/8 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-600">About the author</p>
            <p className="mt-2 font-semibold text-neutral-950">Abdallah Al-Qudsi</p>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Abdallah grew up in Jordan and has family in many different parts of the
              country. He founded Zowar to show visitors the side of Amman that locals
              know.
            </p>
          </section>

          <section className="mt-10 rounded-3xl border border-[#c8694a]/20 bg-[#fef3ee] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8694a]">Just up the hill</p>
            <h2 className="mt-2 text-xl font-semibold text-neutral-950 text-balance">
              Pair downtown with a morning on Rainbow Street
            </h2>
            <p className="mt-3 text-sm leading-7 text-neutral-700">
              Zowar is a self-guided food and puzzle walk through Rainbow Street and
              Jabal Amman, the hill directly above downtown: 7 local stops, tastings
              included, at your own pace, Tuesday to Saturday.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/experiences/rainbow-street"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#c8694a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                How it works →
              </Link>
              <Link
                href="/blog/rainbow-street-guide"
                className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
              >
                Rainbow Street guide
              </Link>
            </div>
          </section>

          <div className="mt-14 flex items-center justify-between border-t border-black/8 pt-8 text-sm text-neutral-500">
            <Link href="/blog" className="hover:text-neutral-800 transition">← All guides</Link>
            <Link href="/blog/weibdeh-neighbourhood-guide" className="hover:text-neutral-800 transition">Jabal Al-Weibdeh guide →</Link>
          </div>
        </article>
      </div>
    </>
  );
}
