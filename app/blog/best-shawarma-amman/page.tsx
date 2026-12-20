import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// DRAFT: set the real publish date before merging.
const PUBLISHED_ISO = "2026-12-20";
const PUBLISHED = "20 December 2026";

export const metadata: Metadata = {
  title: "Best Shawarma in Amman: Where to Go & How to Order Like a Local",
  description:
    "Shawerma Reem at Second Circle and the other places Ammanis queue for, plus how shawarma works in Jordan: chicken or meat, sandwich or arabi, saj or shrak bread, and the garlic sauce.",
  alternates: { canonical: "https://zowar.net/blog/best-shawarma-amman" },
  openGraph: {
    title: "Best Shawarma in Amman: Where to Go & How to Order Like a Local",
    description:
      "Reem at Second Circle, saj shawarma, shawarma arabi and how to order: a local's guide to shawarma in Amman.",
    url: "https://zowar.net/blog/best-shawarma-amman",
    type: "article",
    images: [{ url: "/images/blog/jordanian-shawarma-platter.jpg", alt: "A platter of chicken shawarma arabi with fries" }],
  },
  keywords: [
    "best shawarma in Amman",
    "Shawerma Reem",
    "Reem shawarma Second Circle",
    "shawarma Jordan",
    "shawarma arabi",
    "chicken shawarma Amman",
    "late night food Amman",
    "cheap eats Amman",
  ],
};

const faqs: [string, string][] = [
  [
    "Where is the best shawarma in Amman?",
    "Ask ten Ammanis and you will get ten answers, but the name that comes up most is Shawerma Reem at Second Circle in Jabal Amman, a takeaway counter with a queue late into the night. Beyond Reem, the best shawarma is usually the busiest place in your neighbourhood.",
  ],
  [
    "How much does shawarma cost in Amman?",
    "A chicken shawarma sandwich usually costs around 1 to 2 JOD, and meat a little more. A shawarma arabi meal with fries, garlic sauce and pickles is usually 3 to 6 JOD.",
  ],
  [
    "What is shawarma arabi?",
    "Shawarma arabi (Arabic shawarma) is a large shawarma wrap toasted, cut into bite-size pieces and served on a plate with fries, garlic sauce, pickles and sometimes a small salad. It is the sit-down version of the sandwich.",
  ],
  [
    "Is chicken or meat shawarma better in Jordan?",
    "Chicken is the everyday choice in Amman and what most places do best, served with toum garlic sauce. Meat shawarma, usually beef or lamb with tahini, is where specialists like Reem stand out.",
  ],
  [
    "Is shawarma in Amman safe to eat?",
    "At busy places, yes. A long queue means the meat on the spit is turning over quickly and is always fresh. Avoid quiet shops with a half-cooked spit sitting idle.",
  ],
];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Best Shawarma in Amman: Where to Go & How to Order Like a Local",
      description:
        "Where locals queue for shawarma in Amman, and how to order it: chicken or meat, sandwich or arabi, bread and sauces.",
      url: "https://zowar.net/blog/best-shawarma-amman",
      image: "https://zowar.net/images/blog/jordanian-shawarma-platter.jpg",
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
      about: [{ "@type": "Thing", name: "Shawarma" }, { "@type": "City", name: "Amman" }],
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

const glossary: [string, string][] = [
  ["Djaj / lahmeh", "Chicken / meat. Chicken comes with toum (garlic sauce); meat usually with tahini, onions, parsley and tomato."],
  ["Sandweesh", "A single wrap to eat on the go. Most people order two."],
  ["Arabi", "A big wrap toasted, cut into pieces and served on a plate with fries, toum and pickles. The sit-down meal."],
  ["Saj / shrak", "Thin flatbread cooked on a domed griddle. Some places let you choose between saj, shrak or ordinary Arabic bread."],
  ["Toum", "Whipped garlic sauce, strong enough to stay with you for the rest of the day. Essential with chicken."],
  ["Super / double", "Bigger wraps with more meat. Super is the step up; double is for the very hungry."],
  ["Ma' jibneh", "With cheese. Not traditional, but popular."],
  ["Bala bandora", "Without tomato. Swap in bala (without) for anything you want left out."],
];

// DRAFT: Reem is confirmed (already named in what-to-eat-in-jordan). The others come from
// Time Out Amman (Apr 2024) and Tip n' Tag (May 2025) lists. Abdallah to confirm, swap or cut each one.
const places = [
  {
    name: "Shawerma Reem",
    area: "Second Circle, Jabal Amman",
    order: "Meat sandwich, two of them",
    detail: `The most famous shawarma in Amman, and for once the reputation is earned. Reem has been on the Second Circle since the 1970s: a narrow counter under a red-and-white awning, a spit that never stops turning, and a queue that runs late into the night with taxi drivers, students and families in cars double-parked outside.

The meat shawarma is the reason to come. It is sliced thin, crisp at the edges, with a sharp, lemony marinade, wrapped small and tight with tahini and onions. The sandwiches are small, so do what everyone else does and order at least two. There is nowhere to sit: eat standing on the pavement, then go back for another.`,
    tip: "Late evening is peak time and the queue moves fast. Know your order before you reach the counter.",
  },
  {
    name: "Khobzeh w Shawarma",
    area: "Sweifieh",
    order: "Chicken on their fresh bread",
    detail: `The name means "bread and shawarma", and the bread is the point: baked fresh and soft, it turns an ordinary chicken shawarma into something you remember. It appears on nearly every local list of Amman's best, and it is a good option if you are staying in west Amman.`,
    tip: "Sweifieh is a short taxi ride from Rainbow Street, and a good stop before or after shopping in the area.",
  },
  {
    name: "Shawarma 3a Saj",
    area: "Gardens (Al-Jardens)",
    order: "Meat on saj",
    detail: `As the name says, the shawarma here comes on saj bread, thin and crisp from the domed griddle, with homemade pickles and sauces. The meat is slow-cooked and the wraps are bigger than Reem's.`,
    tip: "Gardens Street is lined with snack shops. Good for a late-night food crawl.",
  },
  {
    name: "Shawarma Sikh",
    area: "Beirut Street, near Fifth Circle",
    order: "Chicken arabi",
    detail: `A west Amman favourite for chicken, and a good place to try shawarma arabi: the wrap toasted, cut into pieces and served with fries and garlic sauce. Fresh juice on the side.`,
    tip: "Order the arabi to share if you are also planning dinner.",
  },
  {
    name: "Shawarmers",
    area: "Rainbow Street, Jabal Amman",
    order: "Chicken sandwich",
    detail: `The easiest option if you are already on Rainbow Street, with classic chicken and meat shawarma and a lighter "healthy" version. Not the place locals drive across town for, but quick, reliable and close to everything.`,
    tip: "Grab one on your way down the stairs to downtown.",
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
  ["how", "How shawarma works in Amman"],
  ["order", "How to order: a quick glossary"],
  ["where", "Where to eat shawarma in Amman"],
  ["spot", "How to spot a good shawarma shop"],
  ["late", "Shawarma after midnight"],
  ["faq", "FAQ"],
];

export default function BestShawarmaAmman() {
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
            <span className="text-neutral-700">Best Shawarma in Amman</span>
          </div>
        </div>

        <article className="mx-auto max-w-3xl px-6 py-14">
          <header className="mb-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c8694a] bg-[#fef3ee] px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#c8694a]">
              Food Guide · Amman, Jordan
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              Best Shawarma in Amman: Where to Go &amp; How to Order Like a Local
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-600">
              Shawarma is what Amman eats when it is hungry, in a hurry, or out
              after midnight. Every neighbourhood has a shop it swears by. Here is
              how it works, how to order, and where to start.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
              <span>By Abdallah Al-Qudsi</span>
              <span>·</span>
              <span>8 min read</span>
              <span>·</span>
              <time dateTime={PUBLISHED_ISO}>{PUBLISHED}</time>
            </div>
          </header>

          <figure className="mb-10">
            <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
              <Image
                src="/images/blog/jordanian-shawarma-platter.jpg"
                alt="A platter of chicken shawarma arabi, wraps cut into pieces and piled with fries"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">Shawarma arabi: the wrap cut into pieces with fries, garlic sauce and pickles</figcaption>
          </figure>

          <section id="short-answer" className="scroll-mt-20 rounded-3xl border border-black/8 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8694a]">The short answer</p>
            <p className="mt-3 text-base leading-8 text-neutral-700">
              <strong className="text-neutral-950">If you only have one shawarma in Amman, make it a meat sandwich at Shawerma Reem on the Second Circle.</strong>{" "}
              Order two, eat them standing on the pavement, and do it late in the
              evening when the queue is part of the experience. For chicken, order a
              shawarma arabi with extra toum anywhere busy. And wherever you are, the
              shop with the longest queue is usually the right one.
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

          <Section id="how" title="How shawarma works in Amman">
            <p>
              Thin slices of marinated meat are stacked on a vertical spit, roasted
              slowly as it turns, and shaved off to order. That much is the same from
              Istanbul to Cairo. What makes Amman&apos;s shawarma its own is the
              detail.
            </p>
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">Chicken is the everyday choice.</strong>{" "}
                  Most shops are built around chicken shawarma with toum, a whipped
                  garlic sauce, plus pickles and often a few fries inside the wrap.
                </>,
                <>
                  <strong className="text-neutral-950">Meat is for the specialists.</strong>{" "}
                  Beef or lamb, usually with tahini, onion, parsley and tomato. Fewer
                  places do it well, which is why people cross the city for Reem.
                </>,
                <>
                  <strong className="text-neutral-950">The bread matters.</strong> Some
                  places use ordinary Arabic bread, others the paper-thin saj or shrak
                  from a domed griddle, and the best wraps are pressed on the grill until
                  crisp.
                </>,
                <>
                  <strong className="text-neutral-950">Sandwich or arabi.</strong> A
                  sandwich is a snack; an arabi plate is a meal. More on both below.
                </>,
              ]}
            />
            <p>
              Shawarma is one of the dishes in our guide to{" "}
              <Link href="/blog/what-to-eat-in-jordan" className="text-[#c8694a] underline">what to eat in Jordan</Link>.
            </p>
          </Section>

          <Section id="order" title="How to order: a quick glossary">
            <p>
              Most shawarma shops have a menu on the wall in Arabic only, and the
              counter moves fast. These words will get you what you want:
            </p>
            <div className="overflow-hidden rounded-2xl border border-black/8 bg-white">
              {glossary.map(([term, meaning], i) => (
                <div key={term} className={`grid gap-1 p-4 sm:grid-cols-[10rem_1fr] sm:gap-4 ${i > 0 ? "border-t border-black/8" : ""}`}>
                  <p className="font-semibold text-neutral-950">{term}</p>
                  <p className="text-sm leading-6 text-neutral-600">{meaning}</p>
                </div>
              ))}
            </div>
            <p>
              A typical order sounds like: &ldquo;Itnein sandweesh djaj, super, bala
              bandora&rdquo; (two chicken sandwiches, large, no tomato). Pay at the
              counter or the cashier first at busy places, and keep your receipt.
            </p>
          </Section>

          <Section id="where" title="Where to eat shawarma in Amman">
            <p>
              This is not an exhaustive ranking. Amman has hundreds of shawarma shops,
              and everyone&apos;s favourite is the one near where they grew up. These
              are the places worth seeking out.
            </p>
            <div className="space-y-6">
              {places.map((p, i) => (
                <div key={p.name} className="rounded-3xl border border-black/8 bg-white p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-neutral-950">
                      <span className="mr-2 text-[#c8694a]/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {p.name}
                    </h3>
                    <p className="text-sm text-neutral-500">{p.area}</p>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#c8694a]">Order: {p.order}</p>
                  {p.detail.split("\n\n").map((para, j) => (
                    <p key={j} className="mt-3 text-sm leading-7 text-neutral-700">{para}</p>
                  ))}
                  <p className="mt-3 rounded-xl bg-[#faf7f2] px-4 py-3 text-sm leading-6 text-neutral-600">
                    <strong className="text-neutral-900">Tip:</strong> {p.tip}
                  </p>
                </div>
              ))}
            </div>
            <p>
              Want something more substantial? Our guide to{" "}
              <Link href="/blog/best-dinner-amman" className="text-[#c8694a] underline">the best dinner in Amman</Link>{" "}
              covers grills, mansaf and the cheap eats downtown.
            </p>
          </Section>

          <Section id="spot" title="How to spot a good shawarma shop">
            <Bullets
              items={[
                <>
                  <strong className="text-neutral-950">A queue, and cars double-parked outside.</strong>{" "}
                  The most reliable sign in Amman.
                </>,
                <>
                  <strong className="text-neutral-950">A spit that is being cut from constantly.</strong>{" "}
                  The outside should be browned and crisp, not pale or dried out.
                </>,
                <>
                  <strong className="text-neutral-950">Wraps pressed on the grill</strong>{" "}
                  after rolling, so the bread is toasted and the fat crisps up.
                </>,
                <>
                  <strong className="text-neutral-950">Homemade pickles and toum.</strong>{" "}
                  Good shops are proud of their garlic sauce. If it comes from a tub, keep
                  walking.
                </>,
              ]}
            />
          </Section>

          <Section id="late" title="Shawarma after midnight">
            <p>
              Shawarma is the classic late-night food in Amman. Many shops stay open
              until 1 or 2 AM, and later at weekends (Thursday and Friday nights) and
              during Ramadan, when the whole city eats late. If you are out late, a
              shawarma on the way home is what most Ammanis do. Or head downtown,
              where{" "}
              <Link href="/blog/downtown-amman-al-balad" className="text-[#c8694a] underline">Hashem</Link>{" "}
              serves falafel and hummus 24 hours a day.
            </p>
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8694a]">Eat like a local</p>
            <h2 className="mt-2 text-xl font-semibold text-neutral-950 text-balance">
              A food walk through Rainbow Street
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
                href="/blog/best-dinner-amman"
                className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
              >
                Best dinner in Amman
              </Link>
            </div>
          </section>

          <div className="mt-14 flex items-center justify-between border-t border-black/8 pt-8 text-sm text-neutral-500">
            <Link href="/blog" className="hover:text-neutral-800 transition">← All guides</Link>
            <Link href="/blog/what-to-eat-in-jordan" className="hover:text-neutral-800 transition">What to eat in Jordan →</Link>
          </div>
        </article>
      </div>
    </>
  );
}
