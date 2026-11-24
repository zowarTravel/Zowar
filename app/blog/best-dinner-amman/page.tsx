import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best Dinner in Amman, Jordan – Grills, Mansaf, Fine Dining & Iraqi Masgouf",
  description:
    "Where to eat dinner in Amman: charcoal grills at Zuhoor Al Shafa and Ward, mansaf at Da7berha and Sufra, a home-cooked dinner at Beit Sitti, modern Arabic fine dining at Alee and Dara, Iraqi masgouf at Al-Mahar, and cheap eats at Al Quds and Bab Al Yamen.",
  alternates: {
    canonical: "https://zowar.net/blog/best-dinner-amman",
    languages: {
      en: "https://zowar.net/blog/best-dinner-amman",
      "x-default": "https://zowar.net/blog/best-dinner-amman",
    },
  },
  openGraph: {
    title: "Best Dinner in Amman, Jordan – A Local Guide",
    description:
      "Charcoal grills, mansaf, World's 50 Best fine dining, and wood-fired Iraqi carp: where Amman actually goes for dinner.",
    url: "https://zowar.net/blog/best-dinner-amman",
    images: [{ url: "/images/blog/amman-evening-terrace-lanterns.jpg", alt: "A lantern-lit terrace above Amman at night" }],
  },
  keywords: [
    "best dinner Amman",
    "best restaurants Amman",
    "where to eat in Amman",
    "mansaf Amman",
    "best mansaf in Amman",
    "Da7berha Amman",
    "Sufra Amman",
    "Beit Sitti Amman",
    "cooking class Amman",
    "Alee Amman",
    "Ali Ghzawi",
    "Dara Dining Sara Aqel",
    "Fakhreldin Amman",
    "Ward restaurant Amman",
    "Zuhoor Al Shafa",
    "Al-Mahar masgouf",
    "masgouf Amman",
    "Iraqi food Amman",
    "cheap eats Amman",
    "Yemeni mandi Amman",
    "Al Quds Restaurant Amman",
    "Bab Al Yamen Amman",
    "grilled meat Amman",
    "fine dining Amman",
    "Jordan food guide",
  ],
};

type Place = {
  name: string;
  nameAr: string;
  neighborhood: string;
  highlight: string;
  description: string;
  order: string;
  tip: string;
  mapUrl: string;
  cuisine: string;
  price: string;
};

type Section = {
  key: string;
  part: string;
  title: string;
  navTitle: string;
  intro: string;
  places: Place[];
};

const sections: Section[] = [
  {
    key: "g",
    part: "Part One",
    title: "Grills and Mezze",
    navTitle: "Grills & Mezze",
    intro: "The default Ammani night out: a table covered in cold and hot mezze, then charcoal-grilled meat for everyone.",
    places: [
      {
        name: "Zuhoor Al Shafa",
        nameAr: "زهور الشفا",
        neighborhood: "Tla' Al Ali, West Amman",
        highlight: "A serious grill house for a big night out",
        description: `Zuhoor Al Shafa is where you go when the plan for the evening is simply to eat very well. It sits in Tla' Al Ali, a busy residential part of west Amman, well away from the tourist trail, and it fills up with families and groups who have booked the long table and intend to stay for hours.

The grill is the speciality. Lamb kebab, shish tawook, lamb chops, and arayes come off the charcoal and arrive in quick succession. But what sets Zuhoor Al Shafa apart is that everything else on the menu is cooked to the same standard. The hummus, moutabal, tabbouleh, and fattoush are as good as the meat, and the kitchen turns out a proper mansaf alongside the grills. This is the more polished end of Amman's dinner scene, the place locals choose to take visiting relatives when they want the evening to feel like an occasion.

Come hungry, come with people, and let the table order for the group rather than one plate each. That is how grills are eaten in Jordan.`,
        order: "A mixed grill for the table, with hummus, moutabal, and a fattoush to cut through the richness.",
        tip: "Ammanis eat late. Book for 8:30 PM or after if you want the room at its liveliest, earlier if you want it quiet.",
        mapUrl: "https://maps.app.goo.gl/i4Wfik1JCaCm6tJL8",
        cuisine: "Middle Eastern, Grill",
        price: "$$$",
      },
      {
        name: "Ward",
        nameAr: "ورد",
        neighborhood: "Umm Al Summaq, off Madina Al-Munawwara Street",
        highlight: "Grills and a full Levantine menu in a big, elegant room",
        description: `Ward means rose in Arabic, and the restaurant leans into that: a large, carefully decorated space with a terrace, just off Madina Al-Munawwara Street, one of west Amman's busiest dining strips. It is spacious enough for big family dinners and polished enough for an evening out.

Grilled meat is the speciality, with the mixed grill the obvious choice for a table that cannot decide. But the menu runs long and the standard holds across all of it: fattoush and tabbouleh, kibbeh, warak enab, cheese and meat pastries, hummus topped with lamb, and Jordanian classics like mansaf. Reviewers consistently single out the traditional Arabic starters, which get as much care here as the grill.

Ward is a good choice if you want the full Levantine dinner experience in comfort, with a wide menu that works for everyone at the table, including people who do not eat meat.`,
        order: "Start with a spread of cold mezze and kibbeh, then the mixed grill to share.",
        tip: "The terrace is the best seat on a warm evening. Weekends get busy with large family groups, so book ahead.",
        mapUrl: "https://maps.app.goo.gl/M32Q3UfHyuH1ZyKcA",
        cuisine: "Lebanese, Middle Eastern",
        price: "$$$",
      },
      {
        name: "Fakhreldin",
        nameAr: "فخر الدين",
        neighborhood: "Jabal Amman, near Second Circle",
        highlight: "Amman's classic Lebanese fine-dining address since 1997",
        description: `Fakhreldin opened in 1997 in a mid-century villa in Jabal Amman that was once the family home of Prime Minister Fawzi Al Mulki. The restoration, led by the Jordanian architect Ammar Khammash, kept much of the original house intact, so dinner here feels like being a guest in an old Ammani home, with a garden for eating outside in the warmer months.

The food is Lebanese and Levantine, done carefully and generously. The mezze selection is the reason people return: a long list of hot and cold plates, from raw kibbeh to fried halloumi, followed by meat and chicken grills and fish. It has been a fixture of Amman's high society for decades and has appeared on the Middle East and North Africa's 50 Best Restaurants list.

If you only have one evening in Amman and want something that feels both traditional and special, this is a safe and very good choice.`,
        order: "Let the mezze be the meal: order widely from the cold and hot lists, then share a grill.",
        tip: "Reservations are essential, especially for the garden. Dress smart-casual.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Fakhreldin+Restaurant+Amman",
        cuisine: "Lebanese, Levantine",
        price: "$$$",
      },
    ],
  },
  {
    key: "j",
    part: "Part Two",
    title: "Mansaf and Home Cooking",
    navTitle: "Mansaf & Home Cooking",
    intro: "The food Jordanians actually eat at home, led by mansaf: lamb cooked in jameed, fermented dried yoghurt, served over rice with toasted nuts.",
    places: [
      {
        name: "Da7berha",
        nameAr: "دحبرها",
        neighborhood: "Jabal Al-Weibdeh",
        highlight: "A traditional Jordanian kitchen built around mansaf",
        description: `Da7berha is a traditional Jordanian restaurant in Jabal Al-Weibdeh, small, lively, and unpretentious, and it is built around one dish: mansaf made the way Jordanian families make it at home.

The lamb is cooked slowly in jameed until it falls apart, then served on a bed of rice over shrak, the paper-thin flatbread, scattered with toasted almonds and pine nuts. A bowl of the hot jameed sauce comes on the side to pour over as you eat. Portions are generous enough that a group can share, and the atmosphere is the opposite of formal: loud, friendly, and full of locals.

Mansaf is a celebration dish in Jordan, served at weddings, homecomings, and big family gatherings. Eating it at Da7berha is the closest a visitor will get to that experience without being invited to one.`,
        order: "Mansaf, with extra jameed on the side to pour over as you go.",
        tip: "Mansaf is traditionally a lunch dish. Go for a late lunch or an early dinner, and call ahead if you are a group.",
        mapUrl: "https://maps.app.goo.gl/dWaBZACpvU93ZWr99",
        cuisine: "Jordanian",
        price: "$$",
      },
      {
        name: "Sufra",
        nameAr: "سفرة",
        neighborhood: "Rainbow Street, Jabal Amman",
        highlight: "Mansaf in an early-20th-century villa on Rainbow Street",
        description: `Sufra is the place most visitors to Amman hear about first, and it deserves the attention. It sits in an early 20th-century stone villa at 26 Rainbow Street, with shaded garden terraces that make it one of the nicest places to eat in this part of the city. It placed 20th on the Middle East and North Africa's 50 Best Restaurants list in 2025.

The menu covers traditional Bedouin dishes and Levantine classics. Mansaf is the signature, made with fermented goat-milk jameed, and it is a very good introduction for anyone who has never had it. The rest of the menu is worth exploring too: maqluba, the upside-down rice dish, mezze, and fatteh.

Sufra is more polished than Da7berha, and the setting is part of the appeal. It is a good choice if this is your first mansaf, or if you want to pair dinner with an evening walk along Rainbow Street.`,
        order: "The mansaf, plus a couple of mezze to share. If you are a group, add the maqluba.",
        tip: "Book ahead for a terrace table. It is a short walk from most of Rainbow Street, so combine dinner with an evening stroll.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Sufra+Restaurant+Rainbow+Street+Amman",
        cuisine: "Jordanian, Levantine",
        price: "$$",
      },
      {
        name: "Beit Sitti",
        nameAr: "بيت ستي",
        neighborhood: "Jabal Al-Weibdeh",
        highlight: "Cook dinner in a Jordanian grandmother's kitchen, then eat it together",
        description: `Beit Sitti means "my grandmother's house", and that is exactly what it is. Maria Haddad and her sisters Dina and Tania grew up learning to cook in their grandmother's home in Jabal Al-Weibdeh, and they turned it into a place where visitors can do the same. The house is still much as she left it: old family photographs on the walls and her antique furniture in the rooms.

This is not a restaurant in the usual sense. You cook your dinner, side by side with your hosts, then sit down to eat it together. The menus are the dishes Jordanian and Palestinian families make at home and that rarely appear on restaurant menus: maqluba, the upside-down rice and vegetable pot that gets flipped at the table; musakhan, sumac-roasted chicken and onions on taboun bread; mujaddara; and fattoush and tabbouleh made from scratch. Along the way, you learn to tell the spice mixes apart and pick up the small techniques that never make it into recipe books.

Many of the classes are taught by local women from the community, who earn an income from them. It is the most personal way to understand Jordanian food, and a dinner you will remember long after the restaurant meals blur together.`,
        order: "Book the cook-and-dine experience. If you can choose, maqluba is the most fun to make, because of the flip at the end.",
        tip: "Booking ahead is essential. Check beitsitti.com for current prices and times. It is a short walk from the Weibdeh stops on the Zowar route.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Beit+Sitti+Amman",
        cuisine: "Jordanian, Palestinian, home cooking",
        price: "$$$",
      },
    ],
  },
  {
    key: "m",
    part: "Part Three",
    title: "Modern Arabic Fine Dining",
    navTitle: "Modern Arabic",
    intro: "Chefs taking the dishes they grew up with and cooking them at the level of the world's best restaurants.",
    places: [
      {
        name: "Alee",
        nameAr: "علي",
        neighborhood: "Othman Ben Affan Street, First Circle, Jabal Amman",
        highlight: "Ranked 12th in the Middle East and North Africa",
        description: `Alee is the restaurant of Ali Ghzawi, the Jordanian chef who won Top Chef Arabia in 2019. It sits on top of Jabal Amman near the First Circle with a panoramic view across the valley to the Citadel, and in 2025 it placed 12th on the Middle East and North Africa's 50 Best Restaurants list.

The idea behind the menu is simple and hard to do well: take the everyday dishes Ghzawi grew up eating in Jordan and turn them into fine dining without losing what made them good. The result is nostalgic and modern at once. Familiar flavours of the Levantine home kitchen are presented with the precision and finesse of a tasting menu. Diners regularly call out the spicy potatoes, the kubbeh nayyeh (raw kibbeh), and the prawn dishes.

If you want to understand where Jordanian food is going rather than where it has been, this is the dinner to book. It is the closest thing in Amman to a Michelin-level meal, and it is still unmistakably Jordanian.`,
        order: "Let the kitchen guide you, but do not skip the spicy potatoes or the kubbeh nayyeh.",
        tip: "Book well ahead and ask for a table with the Citadel view. Expect around 45 to 50 JOD per person.",
        mapUrl: "https://maps.app.goo.gl/P5VA2msBzZHm6gWh7",
        cuisine: "Modern Jordanian, Levantine",
        price: "$$$$",
      },
      {
        name: "Dara Dining by Sara Aqel",
        nameAr: "دارة",
        neighborhood: "Al-Mutanabbi Street, Jabal Amman",
        highlight: "Home of the region's Best Female Chef 2026",
        description: `Dara means home in Arabic, and the restaurant lives in a lovingly restored 1958 villa in the heart of Jabal Amman. It was founded by Lana Alamat, Maher Mouasher, and the Palestinian-Jordanian chef Sara Aqel, and it arrived on the Middle East and North Africa's 50 Best Restaurants list in 2025 at number 18, winning that year's Highest New Entry Award. In 2026, Aqel was named the region's Best Female Chef.

The kitchen is built on Levantine produce, seasonality, and a strong commitment to sustainability. The cooking draws on nostalgic Mediterranean and Palestinian flavours, the kind of food that tastes like a grandmother's kitchen, refined into something you would cross the city for.

Alee and Dara are often mentioned in the same breath, and if you have two evenings in Amman, book both. They take the same tradition in different directions.`,
        order: "Whatever is in season. Dara's menu follows local produce closely, so ask what is new.",
        tip: "Reservations are essential. The villa is a few minutes from Rainbow Street, so you can walk there from the Zowar area.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Dara+Dining+by+Sara+Aqel+Amman",
        cuisine: "Levantine, Mediterranean",
        price: "$$$$",
      },
    ],
  },
  {
    key: "i",
    part: "Part Four",
    title: "Iraqi Masgouf",
    navTitle: "Iraqi Masgouf",
    intro: "Wood-fired carp, a dish from the banks of the Tigris, cooked in Amman by a man who first served it in Baghdad.",
    places: [
      {
        name: "Al-Mahar",
        nameAr: "مطعم المحار",
        neighborhood: "Wasfi Al-Tal Street (Gardens), West Amman",
        highlight: "One dish only: masgouf, the national dish of Iraq",
        description: `Al-Mahar has one thing on the menu: masgouf, the wood-fired carp that is to Iraq what mansaf is to Jordan. Its founder, Abu Haytham Mikha, was born in Mosul in 1945, taught physics in Baghdad, and opened the first Al-Mahar there in 1985. After the 2003 invasion he left Iraq like hundreds of thousands of others, and in 2005 he reopened the restaurant in Amman. "With so many Iraqis taking refuge in Jordan, I thought they would need their masgouf," he told Middle East Eye.

The ritual starts at the tank. You choose a live freshwater carp, sourced from a farm in the Jordan Valley, and pay by the kilo. The fish is split open, salted, brushed with a house sauce of sumac, vinegar and tomato, then fixed between grates in a sloping wood-fired oven Mikha designed himself. It cooks slowly in the heat and smoke until the skin is crisp and the flesh is soft and sweet. It arrives with tannour bread, pickles, lemon, and amba, the tangy Iraqi mango pickle. The roe is fried separately with tomatoes and onions.

At first the customers were almost all Iraqi. Now Jordanians and Gulf visitors fill the tables too. One Iraqi regular put it simply: "Mikha used to cook the best carp in Iraq. Now he cooks the best in Jordan."`,
        order: "Masgouf. Iraqis pick the biggest fish they can manage: around three kilos feeds a group of four to six.",
        tip: "On Google Maps it is listed as Shellfish Restaurant, a literal translation of Al-Mahar. Allow about 30 minutes for the fish to cook.",
        mapUrl: "https://maps.app.goo.gl/3S1a2wGJRKXRQBDJ9",
        cuisine: "Iraqi",
        price: "$$",
      },
    ],
  },
  {
    key: "c",
    part: "Part Five",
    title: "Cheap Eats",
    navTitle: "Cheap Eats",
    intro: "A full, proper dinner for a few dinars. No reservations, no dress code, just very good food.",
    places: [
      {
        name: "Al Quds Restaurant",
        nameAr: "مطعم القدس",
        neighborhood: "King Hussein Street, Downtown Amman",
        highlight: "Downtown's classic for mansaf and maqluba on a budget",
        description: `Al Quds Restaurant is one of downtown Amman's old reliables. From the street it looks like a sweet shop, with trays of pastries and Arabic sweets in the window, but walk through to the back and there is a large, busy dining room serving the full repertoire of Jordanian home cooking at downtown prices.

This is the place to try mansaf without the cost of a sit-down restaurant in west Amman. The traditional lamb mansaf is here, and so is a lighter chicken version that is a good first step for anyone unsure about jameed. The maqluba is a favourite too, along with kebabs and the usual spread of mezze. It is not refined, and it does not try to be: plates arrive fast, the room is loud, and the bill is small.

Finish with something from the sweet counter on your way out. Al Quds is as well known for its pastries as for its kitchen.`,
        order: "Mansaf (lamb or chicken) or maqluba, and something from the sweet counter on the way out.",
        tip: "It is right in the middle of downtown, so pair it with an evening walk past the Roman Theatre and the Grand Husseini Mosque.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Al+Quds+Restaurant+King+Hussein+Street+Amman",
        cuisine: "Jordanian",
        price: "$",
      },
      {
        name: "Bab Al Yamen Al Saeed",
        nameAr: "باب اليمن السعيد",
        neighborhood: "Abdallah Ghosheh Street, West Amman",
        highlight: "One of Amman's first Yemeni restaurants, and still one of the best",
        description: `Bab Al Yamen, named after the old gate of Sana'a, was among the very first Yemeni restaurants to open in Amman. It has since been joined by dozens of others across the city, as Yemeni food has become one of the most popular cheap dinners in Jordan. But this is still the name people mention first, and it appears on the World's 50 Best Discovery list.

The dish to order is mandi: lamb or chicken slow-cooked over smoky, fragrant rice until the meat falls off the bone. It arrives on a large shared platter with a sharp tomato and chilli sauce on the side. Zurbian, a spiced rice and meat dish, is the other favourite. If you see saltah, the bubbling Yemeni stew served in a stone pot and eaten with flatbread, order that too.

Like Iraqi food, Yemeni cooking is part of the newer layer of Amman's food scene, brought by people who made the city their home. It is generous, filling, and very good value.`,
        order: "Lamb mandi for the table. Add zurbian if there are more than two of you.",
        tip: "Order a platter to share rather than individual plates. A mandi for two easily feeds three.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Bab+Alyamen+Alsaeed+Amman",
        cuisine: "Yemeni",
        price: "$",
      },
    ],
  },
];

const allPlaces = sections.flatMap((s) => s.places);

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Best Dinner in Amman, Jordan",
      description:
        "A local guide to dinner in Amman: charcoal grills, mansaf, modern Arabic fine dining, and Iraqi masgouf.",
      url: "https://zowar.net/blog/best-dinner-amman",
      datePublished: "2026-11-24",
      dateModified: "2026-11-24",
      author: { "@type": "Organization", name: "Zowar", url: "https://zowar.net" },
      publisher: {
        "@type": "Organization",
        name: "Zowar",
        url: "https://zowar.net",
        logo: { "@type": "ImageObject", url: "https://zowar.net/logo.png" },
      },
      inLanguage: "en",
      keywords:
        "best dinner Amman, mansaf Amman, Alee, Dara Dining, Sufra, Fakhreldin, Ward, Zuhoor Al Shafa, Al-Mahar, masgouf, Iraqi food Amman",
      about: [
        { "@type": "City", name: "Amman" },
        { "@type": "Country", name: "Jordan" },
      ],
    },
    {
      "@type": "ItemList",
      name: "Best Dinner Restaurants in Amman",
      numberOfItems: allPlaces.length,
      itemListElement: allPlaces.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Restaurant",
          name: p.name,
          description: p.highlight,
          address: { "@type": "PostalAddress", streetAddress: p.neighborhood, addressLocality: "Amman", addressCountry: "JO" },
          servesCuisine: p.cuisine,
          priceRange: p.price,
          hasMap: p.mapUrl,
        },
      })),
    },
  ],
};

function PlaceCard({ place, index, accent }: { place: Place; index: number; accent: string }) {
  return (
    <section id={`place-${accent}-${index + 1}`}>
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold tabular-nums" style={{ color: "rgba(200,105,74,0.18)" }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="text-2xl font-semibold text-neutral-950">
            {place.name}
            <span className="ms-2 text-base font-normal text-neutral-600">{place.nameAr}</span>
          </h3>
          <p className="mt-0.5 text-sm text-neutral-500">
            {place.neighborhood}
            <span className="mx-1.5 text-neutral-300">·</span>
            <a
              href={place.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c8694a] hover:underline"
            >
              Map
            </a>
          </p>
        </div>
      </div>

      <div className="mt-2 inline-block rounded-full bg-z-orange-soft px-3 py-0.5 text-xs font-semibold text-[#c8694a]">
        {place.highlight}
      </div>

      <div className="mt-4 space-y-4">
        {place.description.split("\n\n").map((para, j) => (
          <p key={j} className="text-base leading-8 text-neutral-700">{para}</p>
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-black/8 bg-white p-4">
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-600">What to order</p>
          <p className="text-sm leading-6 text-neutral-700">{place.order}</p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600">Local tip</p>
          <p className="text-sm leading-6 text-amber-900">{place.tip}</p>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ section }: { section: Section }) {
  return (
    <div>
      <div className="mb-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c8694a]">{section.part}</p>
        <h2 className="text-2xl font-semibold text-neutral-950 text-balance">{section.title}</h2>
        <p className="mt-1 text-sm text-neutral-500">{section.intro}</p>
      </div>
      <div className="space-y-16">
        {section.places.map((place, i) => (
          <PlaceCard key={place.name} place={place} index={i} accent={section.key} />
        ))}
      </div>
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="my-16 flex items-center gap-4">
      <div className="h-px flex-1 bg-black/8" />
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-600">{label}</span>
      <div className="h-px flex-1 bg-black/8" />
    </div>
  );
}

export default function BestDinnerAmman() {
  const [grills, mansaf, modern, iraqi, cheap] = sections;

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
            <span className="text-neutral-700">Best Dinner in Amman</span>
          </div>
        </div>

        <article className="mx-auto max-w-3xl px-6 py-14">
          {/* Header */}
          <header className="mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-z-orange bg-z-orange-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#c8694a]">
              Food Guide · Amman, Jordan
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              Best Dinner in Amman, Jordan
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-600">
              Charcoal grills, the mansaf locals swear by, two of the best
              restaurants in the Arab world, and wood-fired Iraqi carp. A local
              guide to where Amman actually goes for dinner.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
              <span>By Zowar · Amman, Jordan</span>
              <span>·</span>
              <span>15 min read</span>
              <span>·</span>
              <span>Updated 2026</span>
            </div>
          </header>

          {/* Hero image */}
          <figure className="mb-10">
            <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
              <Image
                src="/images/blog/amman-evening-terrace-lanterns.jpg"
                alt="A lantern-lit outdoor terrace with Bedouin-style cushions on a hillside above Amman at night"
                fill
                className="object-cover object-[center_70%]"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">Evenings in Amman start late and run long</figcaption>
          </figure>

          {/* Intro */}
          <section className="rounded-3xl border border-black/8 bg-white p-6 sm:p-8">
            <p className="text-base leading-8 text-neutral-700">
              Breakfast may be the most traditional meal in Jordan, but dinner is
              where Amman goes out. Restaurants fill up from 8:30 PM, families take
              over long tables, and the meal is built around sharing: mezze first,
              then grills or a big platter in the middle of the table. Amman&apos;s
              dinner scene has also changed quickly. The city now has two restaurants
              on the Middle East and North Africa&apos;s 50 Best list cooking modern
              Jordanian food, and decades of Iraqi migration have given it some of the
              best Iraqi cooking outside Iraq. This guide covers all of it, from the
              grill house to the tasting menu.
            </p>
          </section>

          {/* Early CTA */}
          <aside className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#c8694a]/20 bg-z-orange-soft p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-neutral-700">
              <strong className="font-semibold text-neutral-900">Work up an appetite first.</strong>{" "}
              Zowar is a self-guided puzzle walk through Rainbow Street and Weibdeh, with over 25 JOD in tastings and gifts along the way.
            </p>
            <Link
              href="/booking"
              data-umami-event="blog_cta_click"
              data-umami-event-post="best-dinner-amman"
              data-umami-event-position="top"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#c8694a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              See the experience →
            </Link>
          </aside>

          {/* Quick nav */}
          <nav className="mt-8 rounded-2xl border border-black/8 bg-white p-5">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-600">In this guide</p>
            <div className="grid gap-5 sm:grid-cols-2">
              {sections.map((section) => (
                <div key={section.key}>
                  <p className="mb-2 text-xs font-bold text-neutral-700">{section.navTitle}</p>
                  <ol className="space-y-1.5 text-sm">
                    {section.places.map((p, i) => (
                      <li key={p.name} className="flex items-center gap-2">
                        <span className="text-xs font-bold tabular-nums text-[#c8694a]/40">{String(i + 1).padStart(2, "0")}</span>
                        <a href={`#place-${section.key}-${i + 1}`} className="text-neutral-700 hover:text-[#c8694a] transition">{p.name}</a>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </nav>

          <div className="mt-14">
            <SectionBlock section={grills} />
          </div>

          {/* Mezze image */}
          <figure className="mt-12">
            <div className="relative h-60 w-full overflow-hidden rounded-3xl sm:h-72">
              <Image
                src="/images/blog/amman-cafe-city-view.jpg"
                alt="Traditional Jordanian floor seating with brass coffee pots and a view over Amman's hills"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">Low cushions, brass coffee pots, and a view: dinner in Amman is meant to last</figcaption>
          </figure>

          <Divider label="Home Cooking" />
          <SectionBlock section={mansaf} />

          <figure className="mt-12">
            <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
              <Image
                src="/images/blog/amman-traditional-kitchen-oven.jpg"
                alt="A well-used old metal oven in a traditional Amman restaurant kitchen"
                fill
                className="object-cover object-[center_40%]"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">An old oven still in daily use. The best Jordanian home cooking rarely comes from new kitchens</figcaption>
          </figure>

          <Divider label="Modern Arabic" />
          <SectionBlock section={modern} />

          <Divider label="Iraqi Masgouf" />
          <SectionBlock section={iraqi} />

          {/* Iraqi influence */}
          <section className="mt-12 rounded-3xl border border-black/8 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-neutral-950 text-balance">The Iraqi influence on Amman&apos;s food</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-700">
              Jordanian cuisine has always been shaped by the people who made a home
              here: Palestinians, Syrians, Circassians, Armenians, and Iraqis. The
              Iraqi chapter is one of the most recent, and one of the most visible
              in Amman&apos;s restaurants.
            </p>
            <p className="mt-4 text-sm leading-7 text-neutral-700">
              It came in waves. Through the 1990s, after the Gulf War and under
              international sanctions, many Iraqi professionals, doctors, artists,
              and business families moved to Amman. After the 2003 invasion, hundreds
              of thousands more followed, and for years Iraqis were the second-largest
              refugee community in Jordan after Syrians. Many settled in west Amman,
              and they brought their kitchens with them.
            </p>
            <p className="mt-4 text-sm leading-7 text-neutral-700">
              Today you can find Iraqi bakeries selling samoon, the diamond-shaped
              Iraqi bread; restaurants serving Iraqi kebab, quzi (slow-roasted lamb
              over spiced rice), tashreeb (bread soaked in a rich broth), and kubba in
              its many regional forms; and amba, the tangy mango pickle that Iraqis
              add to almost everything. Masgouf is the most celebrated of them, and
              places like Al-Mahar have introduced it to Jordanians and Gulf visitors
              who had never tasted it before. As Abu Haytham Mikha put it: &ldquo;I
              have instilled the masgouf tradition into their culinary culture.&rdquo;
            </p>
            <p className="mt-4 text-sm leading-7 text-neutral-700">
              For a visitor, it is one of the best arguments for eating beyond the
              obvious Jordanian dishes. Amman is one of the few places where you can
              eat Iraqi food cooked by Iraqi hands, with the confidence of a community
              that has been feeding the city for three decades.
            </p>
          </section>

          <Divider label="Cheap Eats" />

          <figure className="mb-10">
            <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
              <Image
                src="/images/blog/downtown-amman-old-city.jpg"
                alt="Evening crowds and market stalls in downtown Amman below the hillside houses of Jabal Al-Qal'a"
                fill
                className="object-cover object-[center_60%]"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-neutral-600">Downtown at dusk, where the cheapest good dinners in Amman are found</figcaption>
          </figure>
          <SectionBlock section={cheap} />


          {/* Tips */}
          <section className="mt-12 rounded-3xl border border-black/8 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-neutral-950 text-balance">Tips for dinner in Amman</h2>
            <ul className="mt-5 space-y-5 text-sm leading-7 text-neutral-700">
              {[
                ["Eat late.", "Most restaurants are quiet before 8 PM and busiest between 9 and 11 PM, especially on Thursday and Friday nights."],
                ["Book the fine-dining spots well ahead.", "Alee, Dara, Fakhreldin, Sufra, and Beit Sitti all fill up, particularly at weekends. Grill houses are easier, but large groups should still call ahead."],
                ["Have mansaf at lunch if you can.", "Mansaf is traditionally a midday meal. Dedicated mansaf restaurants are at their best earlier in the day."],
                ["Order to share.", "Dinner in Jordan is communal. Order mezze and mains for the table rather than one plate each, and do not be shy about ordering more bread."],
                ["Check the bill for a service charge.", "Most mid-range and upscale restaurants add a service charge and tax. If service is not included, 10% is a normal tip."],
                ["Use a ride-hailing app.", "The grill houses and Al-Mahar are in west Amman, a 15 to 25 minute ride from Rainbow Street. Careem and Uber are cheap and easier than flagging a taxi."],
                ["Still hungry at midnight?", "Hashem in downtown Amman is open 24 hours. Falafel and hummus at 1 AM is a very Ammani way to end the night."],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8694a]" />
                  <span>
                    <strong className="font-semibold text-neutral-900">{title}</strong>{" "}
                    {body}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <section className="mt-10 rounded-3xl border border-[#c8694a]/20 bg-z-orange-soft p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c8694a]">Experience Rainbow Street</p>
            <h2 className="mt-2 text-xl font-semibold text-neutral-950 text-balance">
              Spend the afternoon with Zowar, then stay for dinner
            </h2>
            <p className="mt-3 text-sm leading-7 text-neutral-700">
              Sufra, Alee, Dara, Da7berha, and Beit Sitti are all within easy reach of Rainbow
              Street and Jabal Al-Weibdeh, the neighbourhoods the Zowar experience
              runs through. Zowar is a self-guided puzzle walk with curated stops for
              tastings and discoveries, including over 25 JOD in food and gifts. Finish
              the final puzzle as the sun goes down, and you are a short walk from
              some of the best dinners in the city.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/booking"
                data-umami-event="blog_cta_click"
                data-umami-event-post="best-dinner-amman"
                data-umami-event-position="bottom"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#c8694a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                Book the experience →
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
              >
                Learn more
              </Link>
            </div>
          </section>

          <div className="mt-14 flex items-center justify-between border-t border-black/8 pt-8 text-sm text-neutral-500">
            <Link href="/blog/best-breakfast-amman" className="hover:text-neutral-800 transition">← Best breakfast in Amman</Link>
            <Link href="/blog/what-to-eat-in-jordan" className="hover:text-neutral-800 transition">What to eat in Jordan →</Link>
          </div>
        </article>
      </div>
    </>
  );
}
