import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// DRAFT: set the real publish date before merging.
const PUBLISHED_ISO = "2026-12-20";
const PUBLISHED = "20 December 2026";

export const metadata: Metadata = {
  title: "Ramadan in Amman 2027: A Visitor's Guide (Dates, Etiquette & Iftar)",
  description:
    "Visiting Amman during Ramadan 2027 (expected 8 February to 9 March)? What is open, the rules on eating in public, iftar and suhoor, qatayef, Ramadan nights downtown, and Eid al-Fitr.",
  alternates: { canonical: "https://zowar.net/blog/ramadan-in-amman" },
  openGraph: {
    title: "Ramadan in Amman 2027: A Visitor's Guide",
    description:
      "Dates, what is open, eating in public, iftar, qatayef and Ramadan nights: a local's guide to visiting Amman during Ramadan.",
    url: "https://zowar.net/blog/ramadan-in-amman",
    type: "article",
    images: [{ url: "/images/blog/grand-husseini-mosque-downtown-amman.jpg", alt: "The Grand Husseini Mosque in downtown Amman" }],
  },
  keywords: [
    "Ramadan in Amman",
    "Ramadan 2027 Jordan",
    "visiting Jordan during Ramadan",
    "Ramadan 2027 dates",
    "Eid al-Fitr 2027 Jordan",
    "eating in public Ramadan Jordan",
    "iftar in Amman",
    "is Petra open during Ramadan",
    "Amman Ramadan opening hours",
    "qatayef",
  ],
};

const faqs: [string, string][] = [
  [
    "When is Ramadan 2027 in Jordan?",
    "Ramadan 2027 is expected to begin on Monday 8 February 2027 and end on Monday 8 or Tuesday 9 March, with Eid al-Fitr on 9 or 10 March. Jordan's Ministry of Awqaf confirms the dates after the crescent moon is sighted, usually the evening before.",
  ],
  [
    "Is it a good idea to visit Amman during Ramadan?",
    "Yes, if you plan around it. Days are slower and many restaurants are closed until sunset, but the evenings are some of the liveliest of the year, sites are quieter, and you get to see a side of the city most visitors miss.",
  ],
  [
    "Can tourists eat and drink in public during Ramadan in Jordan?",
    "Not openly in the street. Eating, drinking and smoking in public during fasting hours is an offence under Jordanian law, and that applies to everyone. Hotels and licensed tourist restaurants serve food during the day, and eating in private, in your hotel or in a car is fine. Carry water and drink it discreetly.",
  ],
  [
    "Are restaurants open during Ramadan in Amman?",
    "Many local restaurants close during the day and reopen for iftar at sunset, then stay open late. Hotel restaurants and some licensed tourist restaurants serve food during the day, often behind closed curtains. Supermarkets stay open, so you can buy food to eat in your room.",
  ],
  [
    "Is Petra open during Ramadan?",
    "Yes. Petra, Jerash, the Citadel and the other major sites stay open during Ramadan, though opening hours can be shorter. Check the hours closer to your visit.",
  ],
  [
    "Can I buy alcohol in Jordan during Ramadan?",
    "Liquor shops generally close for the month. Some hotel bars and restaurants continue to serve non-Muslim guests, but policies vary, so ask your hotel before you arrive.",
  ],
];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Ramadan in Amman 2027: A Visitor's Guide",
      description:
        "Dates, what is open, the rules on eating in public, iftar and suhoor, qatayef, Ramadan nights downtown and Eid al-Fitr, for visitors to Amman.",
      url: "https://zowar.net/blog/ramadan-in-amman",
      image: "https://zowar.net/images/blog/grand-husseini-mosque-downtown-amman.jpg",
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
      about: [{ "@type": "City", name: "Amman" }, { "@type": "Event", name: "Ramadan 2027" }],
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

const dates = [
  {
    label: "First day of Ramadan",
    date: "Monday 8 February 2027 (expected)",
    detail: "The first fast. Confirmed by the Ministry of Awqaf after the moon sighting, usually announced the evening before.",
  },
  {
    label: "Last ten nights",
    date: "Around 28 February to 8 March",
    detail: "The most spiritually important part of the month. Mosques are full late into the night and many people take time off work.",
  },
  {
    label: "Eid al-Fitr",
    date: "Tuesday 9 or Wednesday 10 March 2027",
    detail: "Three days of family visits, new clothes and sweets. Public holiday: banks and government offices close.",
  },
];

const day = [
  {
    time: "Before dawn",
    title: "Suhoor",
    detail: "The pre-dawn meal. Families eat around 4 to 5 AM, and some restaurants stay open all night to serve it. Then the dawn call to prayer starts the fast.",
  },
  {
    time: "Morning to afternoon",
    title: "A quiet city",
    detail: "Offices and shops open later and close earlier. Streets are calm, traffic is light in the morning, and many local restaurants and cafés are shut.",
  },
  {
    time: "Late afternoon",
    title: "The rush",
    detail: "The hour before sunset is the busiest of the day. Everyone is driving home or queueing for bread, qatayef and juice. Traffic is at its worst, and tempers can be short. Avoid taxis if you can.",
  },
  {
    time: "Sunset",
    title: "Iftar",
    detail: "The sunset call to prayer breaks the fast, traditionally with a date and water, then soup and a big meal. For about half an hour, the streets go completely silent.",
  },
  {
    time: "Evening to late night",
    title: "The city wakes up",
    detail: "After taraweeh prayers, cafés fill, families go out, sweet shops have queues, and downtown stays busy past midnight. This is the best time to be out.",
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

const toc = [
  ["short-answer", "The short answer"],
  ["dates", "Ramadan 2027 dates"],
  ["day", "What a Ramadan day looks like"],
  ["etiquette", "Eating in public and etiquette"],
  ["open", "What is open"],
  ["iftar", "Iftar: how to join in"],
  ["food", "Ramadan food to look for"],
  ["nights", "Ramadan nights in Amman"],
  ["day-trips", "Day trips and sightseeing"],
  ["eid", "Eid al-Fitr"],
  ["faq", "FAQ"],
];

export default function RamadanInAmman() {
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
            <span className="text-neutral-700">Ramadan in Amman</span>
          </div>
        </div>

        <article className="mx-auto max-w-3xl px-6 py-14">
          <header className="mb-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c8694a] bg-[#fef3ee] px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#c8694a]">
              Travel Planning · Amman, Jordan
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              Ramadan in Amman 2027: A Visitor&apos;s Guide
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-600">
              For a month, Amman runs on a different clock. Days are slow and quiet,
              sunset stops the city, and the nights are the busiest of the year. Here
              is how to plan a trip around it, and why it can be the best time to come.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
              <span>By Abdallah Al-Qudsi</span>
              <span>·</span>
              <span>10 min read</span>
              <span>·</span>
              <time dateTime={PUBLISHED_ISO}>{PUBLISHED}</time>
            </div>
          </header>

          <figure className="mb-10">
            <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
              <Image
                src="/images/blog/grand-husseini-mosque-downtown-amman.jpg"
                alt="The Grand Husseini Mosque in downtown Amman"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">The Grand Husseini Mosque downtown. During Ramadan the streets around it stay busy until after midnight</figcaption>
          </figure>

          <section id="short-answer" className="scroll-mt-20 rounded-3xl border border-black/8 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8694a]">The short answer</p>
            <p className="mt-3 text-base leading-8 text-neutral-700">
              <strong className="text-neutral-950">Ramadan 2027 is expected to run from 8 February to 8 or 9 March, and it is a good time to visit if you shift your day.</strong>{" "}
              Sightsee in the morning, rest in the afternoon, and go out after sunset.
              You do not have to fast, but you should not eat, drink or smoke openly in
              the street during the day. Hotels and licensed tourist restaurants still
              serve food. In return you get quiet sites, lower hotel prices in many
              places, and evenings you will not find at any other time of year.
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

          <Section id="dates" title="Ramadan 2027 dates">
            <p>
              Ramadan follows the lunar calendar, so it moves about 11 days earlier
              every year. In 2027 it falls in late winter, which means short fasting
              days (roughly 5 AM to 6 PM in Amman, about 13 hours) and cool evenings.
            </p>
            <div className="space-y-3">
              {dates.map((d) => (
                <div key={d.label} className="rounded-2xl border border-black/8 bg-white p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-neutral-950">{d.label}</p>
                    <p className="text-sm font-semibold text-[#c8694a]">{d.date}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{d.detail}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-neutral-500">
              These dates are based on astronomical calculations. The official start
              and end depend on the moon sighting, and can move by a day.
            </p>
          </Section>

          <Section id="day" title="What a Ramadan day looks like">
            <p>
              The easiest way to understand Ramadan as a visitor is to know the rhythm
              of a single day. Once you know it, you can plan around it.
            </p>
            <div className="space-y-3">
              {day.map((d) => (
                <div key={d.title} className="rounded-2xl border border-black/8 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#c8694a]">{d.time}</p>
                  <p className="mt-1 font-semibold text-neutral-950">{d.title}</p>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{d.detail}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="etiquette" title="Eating in public and etiquette">
            <p>
              Nobody expects visitors to fast. What people do expect is that you do
              not eat, drink or smoke in front of those who are. This is more than
              manners: eating in public during fasting hours is an offence under
              Jordan&apos;s penal code, with a fine or up to a month in prison. It is
              rarely enforced against tourists, but it does apply to everyone.
            </p>
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">Eat in private.</strong> Your hotel
                  room, a hotel restaurant, a licensed tourist restaurant, or a car are all
                  fine.
                </>,
                <>
                  <strong className="text-neutral-950">Carry water and drink it discreetly.</strong>{" "}
                  Nobody will mind you turning away for a sip, especially at outdoor sites.
                  Just do not walk down the street with a bottle in your hand.
                </>,
                <>
                  <strong className="text-neutral-950">Dress a little more modestly than usual,</strong>{" "}
                  especially downtown and near mosques. Our{" "}
                  <Link href="/blog/is-amman-safe" className="text-[#c8694a] underline">Amman safety guide</Link>{" "}
                  covers the basics.
                </>,
                <>
                  <strong className="text-neutral-950">Be patient in the late afternoon.</strong>{" "}
                  People are tired and hungry. Traffic in the last hour before sunset is
                  the worst of the day.
                </>,
                <>
                  <strong className="text-neutral-950">Learn one phrase.</strong>{" "}
                  &ldquo;Ramadan kareem&rdquo; (a generous Ramadan) is the standard
                  greeting. The reply is &ldquo;Allahu akram&rdquo;. It will get you a lot
                  of smiles.
                </>,
              ]}
            />
          </Section>

          <Section id="open" title="What is open">
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">Hotels:</strong> restaurants and
                  room service work as normal for guests.
                </>,
                <>
                  <strong className="text-neutral-950">Local restaurants and cafés:</strong>{" "}
                  most close during the day and reopen at sunset, then stay open late.
                  Some places in tourist areas serve food during the day with a special
                  licence, usually with curtains drawn.
                </>,
                <>
                  <strong className="text-neutral-950">Supermarkets and bakeries:</strong>{" "}
                  open during the day, so you can buy food to eat in your room. Bakeries
                  have long queues before sunset.
                </>,
                <>
                  <strong className="text-neutral-950">Shops and malls:</strong> open later
                  in the morning, close for iftar, then reopen in the evening, often until
                  midnight or later.
                </>,
                <>
                  <strong className="text-neutral-950">Government offices and banks:</strong>{" "}
                  shorter hours, roughly mid-morning to early afternoon.
                </>,
                <>
                  <strong className="text-neutral-950">Alcohol:</strong> liquor shops close
                  for the month. Some hotel bars serve non-Muslim guests, but ask before you
                  book if it matters to you.
                </>,
              ]}
            />
          </Section>

          <figure className="mt-10">
            <div className="relative h-60 w-full overflow-hidden rounded-3xl sm:h-72">
              <Image
                src="/images/blog/amman-evening-terrace-lanterns.jpg"
                alt="A lantern-lit outdoor terrace above Amman at night"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">During Ramadan, terraces like this one fill up after iftar and stay busy until suhoor</figcaption>
          </figure>

          <Section id="iftar" title="Iftar: how to join in">
            <p>
              Iftar, the meal that breaks the fast, is the heart of Ramadan. It is a
              family meal first, but there are plenty of ways for visitors to share in
              it.
            </p>
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">Hotel Ramadan tents.</strong> Most
                  big hotels set up a Ramadan tent with an iftar buffet, then shisha,
                  sweets and sometimes live oud music into the night. Book ahead,
                  especially at weekends.
                </>,
                <>
                  <strong className="text-neutral-950">Restaurants.</strong> Popular places
                  serve a set iftar menu at sunset and fill up fast. Reserve a table, and
                  arrive before the call to prayer: once it starts, nobody is taking orders.
                  Our{" "}
                  <Link href="/blog/best-dinner-amman" className="text-[#c8694a] underline">guide to dinner in Amman</Link>{" "}
                  is a good place to start.
                </>,
                <>
                  <strong className="text-neutral-950">An invitation.</strong> If someone
                  invites you to iftar at home, say yes. Bring sweets or dates, arrive a few
                  minutes before sunset, and expect to be fed far more than you can eat.
                </>,
                <>
                  <strong className="text-neutral-950">Watch the moment.</strong> Even if you
                  are not eating, step outside at sunset once. The call to prayer echoes
                  across the hills, the traffic disappears, and the whole city sits down to
                  eat at the same time. It is one of the most striking things you will see
                  in Amman.
                </>,
              ]}
            />
          </Section>

          <Section id="food" title="Ramadan food to look for">
            <p>
              Some dishes and drinks only really appear during Ramadan. Look out for:
            </p>
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">Qatayef</strong> — small pancakes
                  filled with sweet cheese or walnuts, then fried or baked and soaked in
                  syrup. In the weeks of Ramadan, bakeries set up stalls outside to make
                  them fresh. You will see people queueing for them before sunset.
                </>,
                <>
                  <strong className="text-neutral-950">Dates and water</strong> — the
                  traditional way to break the fast.
                </>,
                <>
                  <strong className="text-neutral-950">Ramadan drinks</strong> —
                  tamarind (tamer hindi), liquorice root (irq sous) and apricot (qamar
                  al-din) juices, sold in big jugs from street stalls in the afternoon.
                </>,
                <>
                  <strong className="text-neutral-950">Lentil soup (shorbat adas)</strong>{" "}
                  — on almost every iftar table, usually first.
                </>,
                <>
                  <strong className="text-neutral-950">Knafeh</strong> — not just a
                  Ramadan dish, but the downtown sweet shops are at their busiest after
                  iftar.
                </>,
              ]}
            />
            <p>
              For the dishes you will find all year round, see{" "}
              <Link href="/blog/what-to-eat-in-jordan" className="text-[#c8694a] underline">what to eat in Jordan</Link>.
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
            <figcaption className="mt-2 text-center text-xs text-neutral-600">Knafeh downtown. After iftar, the queue can reach down the alley</figcaption>
          </figure>

          <Section id="nights" title="Ramadan nights in Amman">
            <p>
              After iftar and the evening prayers, Amman comes out. If you only plan
              one thing around Ramadan, make it a late evening out.
            </p>
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">Downtown (Al-Balad).</strong> The
                  souks around the Grand Husseini Mosque are lit up and crowded with
                  families shopping, eating sweets and drinking tea until late.
                </>,
                <>
                  <strong className="text-neutral-950">Rainbow Street and Jabal Amman.</strong>{" "}
                  The cafés fill up with people playing cards and smoking shisha. A good
                  place to see how younger Ammanis spend Ramadan nights. See our{" "}
                  <Link href="/blog/rainbow-street-guide" className="text-[#c8694a] underline">Rainbow Street guide</Link>.
                </>,
                <>
                  <strong className="text-neutral-950">Abdali Boulevard.</strong> In recent
                  years it has hosted Ramadan markets, lights and evening events. Check
                  what is on closer to the time.
                </>,
                <>
                  <strong className="text-neutral-950">Suhoor.</strong> Some restaurants and
                  cafés stay open until the pre-dawn meal. Eating falafel and hummus at 2
                  AM in a full restaurant is a very Ramadan experience.
                </>,
              ]}
            />
          </Section>

          <Section id="day-trips" title="Day trips and sightseeing">
            <p>
              Ramadan is a good time for sightseeing because the major sites are
              quieter. Petra, Jerash, Wadi Rum, the Dead Sea and the Citadel all stay
              open, sometimes with shorter hours.
            </p>
            <Bullets
              items={[
                "Start early. Mornings are the quietest part of the day, and you can be back before the pre-sunset traffic.",
                "Bring your own food and water on day trips. Roadside restaurants may be closed, and you can eat in the car or at the site discreetly.",
                <>If you are driving, avoid the roads in the hour before sunset, when people rush home. Our{" "}<Link href="/blog/driving-in-jordan" className="text-[#c8694a] underline">driving in Jordan guide</Link>{" "}has more.</>,
                "Hotels at the Dead Sea, in Petra and in Wadi Rum camps cater for tourists, so meals there work as normal.",
              ]}
            />
            <p>
              Ramadan 2027 is also late winter, so pack for cold evenings in Amman. See{" "}
              <Link href="/blog/amman-in-winter" className="text-[#c8694a] underline">Amman in winter</Link>{" "}
              for what the weather is like.
            </p>
          </Section>

          <Section id="eid" title="Eid al-Fitr">
            <p>
              Ramadan ends with Eid al-Fitr, expected on 9 or 10 March 2027. It is a
              public holiday of three or four days. The morning starts with Eid prayers,
              then families visit each other, children get new clothes and money, and
              everyone eats ka&apos;ak and ma&apos;amoul (date and nut cookies).
            </p>
            <Bullets
              items={[
                "Banks, government offices and many shops close for the holiday.",
                "Many Jordanians travel, so the Dead Sea, Aqaba and Wadi Rum get very busy. Book hotels early.",
                "Amman itself can feel quiet during the day, with the parks and malls busy in the evenings.",
                <>
                  Say &ldquo;Eid mubarak&rdquo; to everyone you meet.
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

          {/* DRAFT: confirm whether the Zowar walk runs during Ramadan (tasting stops may be closed in the day) and adjust this CTA. */}
          <section className="mt-10 rounded-3xl border border-[#c8694a]/20 bg-[#fef3ee] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8694a]">Before or after Ramadan</p>
            <h2 className="mt-2 text-xl font-semibold text-neutral-950 text-balance">
              Taste your way through Rainbow Street
            </h2>
            <p className="mt-3 text-sm leading-7 text-neutral-700">
              Zowar is a self-guided food and puzzle walk through Rainbow Street and
              Jabal Amman: 7 local stops, tastings included, at your own pace, Tuesday
              to Saturday.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/experiences/rainbow-street"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#c8694a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                How it works →
              </Link>
              <Link
                href="/blog/3-days-in-amman"
                className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
              >
                3 days in Amman itinerary
              </Link>
            </div>
          </section>

          <div className="mt-14 flex items-center justify-between border-t border-black/8 pt-8 text-sm text-neutral-500">
            <Link href="/blog" className="hover:text-neutral-800 transition">← All guides</Link>
            <Link href="/blog/amman-in-winter" className="hover:text-neutral-800 transition">Amman in winter →</Link>
          </div>
        </article>
      </div>
    </>
  );
}
