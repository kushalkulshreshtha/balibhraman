import type { CategoryKey } from "./experiences";

export type Category = {
  key: CategoryKey;
  name: string;
  emoji: string;
  h1: string;
  hinglish: string;
  seoTitle: string;
  description: string;
  accent: string;
  intro: string[];
  guide: { heading: string; body: string[] }[];
  faqs: { q: string; a: string }[];
};

export const categories: Category[] = [
  {
    key: "dharma",
    name: "Dharma",
    emoji: "🕉️",
    h1: "Dharma Yatra in Bali: Ramayana, Sacred Waters and Living Hindu Rituals",
    hinglish: "Bali sirf ghoomne ki jagah nahi. Yeh ek teerth hai.",
    seoTitle: "Bali Dharma Yatra for Indian Hindus: Kecak Ramayana, Tirta Empul, Temple Ceremonies",
    description:
      "A spiritual Bali trip for Indian travellers: Ramayana Kecak dance at Uluwatu Temple, melukat at Tirta Empul, and joining a real temple ceremony with a Balinese Hindu family. Approx prices in INR, book on WhatsApp.",
    accent: "#a63c1f",
    intro: [
      "Nearly nine in ten Balinese are Hindu. Their dharma came from India nearly two thousand years ago, travelled through Java, and blossomed on this island into something both familiar and beautifully different. Here, the Ramayana is danced at sunset on a clifftop, the Gayatri Mantra opens the daily Trisandhya prayer, and every home has a family temple where offerings are made three times a day.",
      "Most tourists see this from the outside. On a Dharma Yatra with us, you take part. Our host families are Balinese Hindus from Ubud. They dress you in temple clothes, teach you to make an offering, explain the mantras and take you to pray beside them. For Indian travellers, it often feels less like sightseeing and more like a homecoming.",
      "This is what makes BaliBhraman different. No agency can offer it, because it isn't a product. It's an invitation into a family's spiritual life.",
    ],
    guide: [
      {
        heading: "The Ramayana in Bali",
        body: [
          "The Kecak dance was shaped in the 1930s from an ancient Balinese trance ritual called sanghyang. Around seventy men sit in concentric circles and become the vanara sena, Hanuman's monkey army, with a chant of 'cak-cak-cak' instead of instruments. In the middle, dancers in gold costumes tell the story of Rama, Sita, Lakshmana, the golden deer, Ravana and Jatayu.",
          "At Uluwatu the performance happens on a cliff edge at sunset, with Pura Luhur Uluwatu, one of Bali's six most sacred temples, glowing behind the stage. The finale, when Hanuman is caught and escapes by setting fire around him, gets the biggest cheer of the night, especially from Indian families.",
        ],
      },
      {
        heading: "Agama Tirta: the religion of holy water",
        body: [
          "Balinese Hinduism is often called Agama Tirta. Holy water (tirta) is used in every ritual, from a newborn's blessing to cremation. At Tirta Empul, a spring temple built around 962 CE, pilgrims move along a line of stone fountains, praying and bathing under each one in a set order. This cleansing is called melukat.",
          "For Indian travellers, it is the closest experience in Bali to a Ganga snan. We bring your offering and sarong, and a Balinese Hindu guide shows you the right order and mantras.",
        ],
      },
      {
        heading: "Ceremonies you can join",
        body: [
          "Odalan (temple anniversary): every temple celebrates once every 210 days with music, dance and tall fruit offerings. There are thousands of temples in Bali, so there is almost always an odalan somewhere near Ubud during your trip.",
          "Galungan and Kuningan: Bali's biggest festival celebrates the victory of dharma over adharma, much like Dussehra and Diwali. Streets are lined with tall bamboo penjor poles. Upcoming dates: Galungan on 13 January 2027 and Kuningan on 23 January 2027, then Galungan on 11 August 2027 and Kuningan on 21 August 2027.",
          "Nyepi (day of silence): the Balinese new year in the Saka calendar, the same calendar behind Ugadi and Gudi Padwa. The night before, giant ogoh-ogoh demon effigies are paraded and burnt. On Nyepi itself the whole island, including the airport, shuts down for 24 hours.",
          "Saraswati Day: books and knowledge are blessed, and students pray in their school uniforms, just as on Vasant Panchami.",
        ],
      },
      {
        heading: "How to behave at a Balinese ceremony",
        body: [
          "Always wear a sarong (kamen) and sash, and a shirt that covers the shoulders. We provide full temple clothes on ceremony days. Sit lower than the priest, never step over offerings, and keep your phone away during prayers.",
          "By local custom, women do not enter temples while menstruating. People with fresh wounds or who are in mourning also stay outside. Tell us privately and we will plan your days around it.",
        ],
      },
    ],
    faqs: [
      { q: "Is Bali Hindu?", a: "Yes. About 87% of Bali's people follow Balinese Hinduism (Agama Hindu Dharma), which shares roots with Indian Hinduism, including Shiva, Vishnu, Brahma, the Ramayana, the Mahabharata and the Gayatri Mantra." },
      { q: "What time is the Kecak dance at Uluwatu?", a: "The Kecak fire dance at Uluwatu Temple usually starts at sunset, around 6 PM, and lasts about an hour. Arrive by 5:30 PM for good seats. Your driver handles tickets." },
      { q: "Can non-Balinese join a temple ceremony?", a: "Yes, as a guest of a local family and in proper temple dress. Your host family will guide you through every step." },
      { q: "When is Galungan?", a: "Galungan follows the 210-day Pawukon calendar. Upcoming dates are 13 January 2027 and 11 August 2027, with Kuningan ten days later." },
      { q: "Can I do melukat at Tirta Empul if I'm not Balinese?", a: "Yes. Visitors may join in a sarong and follow the guide's order of fountains. Hindus from India often find it deeply moving." },
    ],
  },
  {
    key: "adventure",
    name: "Adventure",
    emoji: "🏍️",
    h1: "Bali Adventure Tours for Indian Travellers",
    hinglish: "Thrill chahiye? Bali mein bharpoor hai.",
    seoTitle: "Bali Adventure Tours for Indians: ATV, Mt Batur Trek, Snorkeling in Amed",
    description:
      "Book Bali adventure tours with a local Balinese family: Ubud ATV ride through a waterfall, Mount Batur sunrise trek, Amed snorkeling, Ayung rafting and Nusa Penida. Approx prices in INR, veg meals, WhatsApp booking.",
    accent: "#e8692c",
    intro: [
      "Most Indian travellers come to Bali for the beaches and leave talking about the adventure. Riding a quad bike through mud and under a waterfall, standing on top of a live volcano as the sun rises, or floating above coral in the calm bays of Amed: these are the moments that end up on your phone wallpaper.",
      "Every adventure on this page is run by our local team in Ubud, with more than ten years in Bali tourism, and small operators we have worked with for years. You get a private car and driver who speaks Hindi-friendly English, the same safety standards as the big agencies, and prices that go to Balinese families instead of a middleman.",
      "All prices are shown in approximate Indian Rupees so you can plan your budget. You pay in Indonesian Rupiah directly to our local team or operator, in cash or by bank transfer, after you are happy with the plan.",
    ],
    guide: [
      {
        heading: "Which Bali adventure is right for you?",
        body: [
          "If you only have one free morning, choose the Ubud ATV ride. It is the most fun-per-hour activity in Bali, needs no fitness or licence, and works for couples, friends and families with teenagers.",
          "If you are reasonably fit and can wake up at 2 AM, the Mount Batur sunrise trek is the one experience people say they would never skip. The climb takes about two hours on volcanic gravel, and the view from the summit over Lake Batur and Mount Agung is worth every step. Not keen on climbing? Choose the sunrise jeep in our honeymoon section instead.",
          "Love the sea? Go east to Amed. The water is calm, the coral starts a few metres from the beach, and the Japanese shipwreck is shallow enough that even non-swimmers in life jackets can see it. For the famous T-Rex cliff photo, the Nusa Penida day trip is a long but worthwhile day.",
        ],
      },
      {
        heading: "Safety first, always",
        body: [
          "We only work with operators who provide helmets, life jackets and trained guides, and who carry insurance. Your driver stays nearby during every activity, so you are never left alone in an unfamiliar place.",
          "Tell us about any health conditions, pregnancy, or children's ages when you message us. We will suggest the right activity, or honestly tell you to skip one.",
        ],
      },
      {
        heading: "Best time for adventure in Bali",
        body: [
          "The dry season from April to October is ideal for treks and snorkeling. During the wet season (November to March), mornings are often clear and rain comes in the afternoon, so we schedule adventures early. Rafting is actually more exciting in the wet season when the river is higher.",
          "Indian school holidays in May, June and October, plus Diwali and New Year weeks, are the busiest. Message us early for those dates so we can hold your car and slots.",
        ],
      },
      {
        heading: "What to pack",
        body: [
          "For ATV and rafting, wear clothes you do not mind getting muddy and bring a change. For Mount Batur, carry a light jacket (it is cold at the top), proper shoes and a small torch. For snorkeling, bring reef-safe sunscreen and a waterproof phone pouch.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a driving licence for the ATV ride?", a: "No. The ATV ride in Ubud is on a private trail and does not need a licence. You get a short training lap before you start." },
      { q: "How fit do I need to be for the Mount Batur trek?", a: "Average fitness is enough. The climb is about 2 hours uphill on loose gravel. Guides go at your pace. If you have knee or heart problems, choose the sunrise jeep instead." },
      { q: "Can non-swimmers snorkel in Amed?", a: "Yes. Life jackets are provided and the local guide stays next to non-swimmers. The coral and shipwreck are in shallow, calm water." },
      { q: "Is vegetarian food available on adventure tours?", a: "Yes. We inform every kitchen in advance about veg, Jain or no-onion-no-garlic meals." },
      { q: "How do I pay?", a: "You confirm on WhatsApp and pay in Indonesian Rupiah (cash or bank transfer) directly to our local team or operator. We do not take card payments online." },
    ],
  },
  {
    key: "honeymoon",
    name: "Honeymoon",
    emoji: "💑",
    h1: "Bali Honeymoon Experiences for Indian Couples",
    hinglish: "Shaadi ho gayi? Ab Bali chalo.",
    seoTitle: "Bali Honeymoon Packages for Indian Couples: Mt Batur Sunrise, Ubud Swing, Pool Villa",
    description:
      "Romantic Bali honeymoon experiences for Indian couples: private sunrise jeep at Mount Batur, Ubud jungle swing photoshoot, pool villa with floating breakfast and Uluwatu sunset. Veg menus, INR estimates, book on WhatsApp.",
    accent: "#d94f7a",
    intro: [
      "Bali is the most popular honeymoon destination for Indian couples, and for good reason: it is a short flight away, the visa is easy, the food can be fully vegetarian, and the island feels both exotic and familiar, with temples, flowers and incense everywhere.",
      "The problem is that most honeymoon packages put you in a big tour bus with forty other couples. Our honeymoon experiences are private. A local driver from Ubud drives you himself or sends a trusted family driver, and plans each day around the two of you.",
      "Prices are shown in approximate Indian Rupees per couple. You confirm everything on WhatsApp and pay in Rupiah directly to the local people who host you.",
    ],
    guide: [
      {
        heading: "The perfect 6-day Bali honeymoon plan",
        body: [
          "Day 1: Arrive, private airport pickup, check in to your Ubud pool villa with flower bath and bed decoration.",
          "Day 2: Sunrise at Mount Batur in a private jeep, natural hot spring, then rest. Couples spa in the evening.",
          "Day 3: Ubud jungle swing and photoshoot, Tegallalang rice terraces, Ubud Palace and market.",
          "Day 4: Tirta Empul water blessing together, then a slow lunch overlooking the rice fields.",
          "Day 5: Move to the south. Uluwatu temple at sunset, Kecak dance and a candlelit dinner on Jimbaran beach.",
          "Day 6: Floating breakfast, last-minute shopping and airport drop.",
        ],
      },
      {
        heading: "Ubud or the beach? Why not both",
        body: [
          "Ubud is jungle, rice fields, private pool villas and quiet mornings. The south (Seminyak, Uluwatu, Nusa Dua) is beaches, sunsets and nightlife. Most couples are happiest with three or four nights in Ubud followed by two nights near the beach. We can arrange the transfer between them with stops along the way.",
        ],
      },
      {
        heading: "Romantic touches we can arrange",
        body: [
          "Honeymoon bed decoration with frangipani petals, a flower bath, a surprise cake, a candlelight dinner, a professional photographer for an hour, or a traditional Balinese outfit photoshoot. Just tell us on WhatsApp what would make your partner smile.",
        ],
      },
    ],
    faqs: [
      { q: "Is Bali good for an Indian honeymoon?", a: "Yes. It is close to India, offers visa on arrival, has plenty of vegetarian and Indian food, and has Hindu temples and culture that feel familiar." },
      { q: "What is the best month for a Bali honeymoon?", a: "April to October is dry and sunny. November to February is greener with short afternoon showers and better villa prices." },
      { q: "Can you arrange a pure-veg or Jain menu in the villa?", a: "Yes. We tell the villa kitchen in advance, including for the floating breakfast and candlelight dinner." },
      { q: "Do I have to climb to see the Mount Batur sunrise?", a: "No. Our private sunrise jeep drives you across the lava fields to a viewpoint facing the volcano, with a picnic breakfast." },
      { q: "How much does a Bali honeymoon cost from India?", a: "Excluding flights, a comfortable 6-day private honeymoon with a pool villa and private car usually costs between ₹70,000 and ₹1,40,000 per couple. Message us for a quote tailored to you." },
    ],
  },
  {
    key: "culture",
    name: "Culture",
    emoji: "🛕",
    h1: "Bali Culture Tours: Temples, Healing, Food & Shopping",
    hinglish: "Bali ka dil uske mandiron mein hai.",
    seoTitle: "Bali Temple & Culture Tours for Indians: Tirta Empul, Besakih, Healing, Veg Food",
    description:
      "Explore Balinese Hindu culture with a local: Tirta Empul melukat, Besakih Mother Temple, Gates of Heaven, a traditional healer, veg cooking class and Ubud shopping. Indian-friendly, INR estimates, WhatsApp booking.",
    accent: "#c9962b",
    intro: [
      "Bali is the only Hindu-majority island in Indonesia, and for Indian visitors that changes everything. You will see offerings of flowers and incense on every doorstep, hear prayers that start with 'Om', and find Ganesha, Saraswati and Vishnu carved into temple gates. Balinese Hinduism grew from the same roots as ours and then took its own beautiful shape over a thousand years.",
      "Our culture experiences are hosted by Balinese Hindus, not by tour companies. Our team grew up in this tradition. They can explain why the temples have split gates, what the daily canang offering means, and how to take part in a ceremony respectfully.",
      "You will also get the fun side of culture: shopping where the locals shop, eating proper veg Balinese food and cooking it yourself in a family kitchen.",
    ],
    guide: [
      {
        heading: "Temple etiquette (we'll help you on the day)",
        body: [
          "Wear a sarong and sash at every temple. We carry them in the car, so you do not need to buy one. Shoulders should be covered.",
          "Women who are menstruating are traditionally asked not to enter temple grounds. Nobody will check, but it is a sign of respect to follow local custom.",
          "Never stand higher than the priest, do not step on offerings on the ground, and ask before photographing people praying.",
        ],
      },
      {
        heading: "Similarities Indian travellers notice",
        body: [
          "The Trisandhya prayer, recited three times a day, includes the Gayatri Mantra. Temples are dedicated to the Trimurti of Brahma, Vishnu and Shiva. Nyepi, the Balinese new year, falls around the same time as Ugadi and Gudi Padwa. The Kecak dance tells the Ramayana, and Balinese puppet shows tell stories from the Mahabharata.",
        ],
      },
      {
        heading: "Shopping in Bali the local way",
        body: [
          "Ubud Art Market and Sukawati are great for sarongs, bags, paintings and gifts. Celuk is the silver village and Mas is famous for woodcarving. Bargaining is expected. Start at about half the first price and settle in the middle. With a local guide beside you, sellers usually offer fair prices from the start.",
        ],
      },
      {
        heading: "Food: is Bali vegetarian friendly?",
        body: [
          "Very. Tempe and tofu are everyday foods, and dishes like gado-gado, sayur urab, nasi campur sayur and mie goreng sayur are easy to find. Ubud also has many excellent Indian restaurants. Tell us if you are Jain or avoid onion and garlic, and we will pick places that understand.",
        ],
      },
    ],
    faqs: [
      { q: "Can Indians take part in the Tirta Empul purification?", a: "Yes. Visitors of any faith may join the melukat if they wear a sarong and follow the guide. Hindus often find it deeply moving." },
      { q: "What is a Balinese healer (balian)?", a: "A traditional village healer who performs blessings, energy work and water cleansing. We work with healers we personally trusts." },
      { q: "Is Besakih the same as the Gates of Heaven?", a: "No. Besakih is the Mother Temple complex on Mount Agung. The Gates of Heaven is Lempuyang Temple, about an hour away. Our East Bali tour covers both." },
      { q: "Is Bali vegetarian friendly?", a: "Yes. Tempe, tofu and vegetable dishes are part of daily Balinese food, and Ubud has many Indian restaurants." },
    ],
  },
  {
    key: "relax",
    name: "Relax",
    emoji: "🌺",
    h1: "Bali Spa & Wellness: Massage, Flower Baths and Yoga",
    hinglish: "Chhutti hai, thoda aaram bhi karo.",
    seoTitle: "Bali Spa & Wellness for Indians: Balinese Massage, Couples Spa, Yoga in Ubud",
    description:
      "Unwind in Ubud with a traditional Balinese massage and flower bath, a couples jungle spa, or sunrise yoga and sound healing. Locally owned spas, fair wages, INR estimates, book on WhatsApp.",
    accent: "#2f9a7d",
    intro: [
      "Bali gave the world the word 'spa day', and Ubud is where the best ones are. A traditional Balinese massage uses long strokes, acupressure and warm coconut oil, and is often followed by a lulur scrub and a bath filled with fresh flowers.",
      "We send you only to locally owned spas where therapists are Balinese and paid fairly. No hard selling, no surprise add-ons.",
      "Yoga was born in India, and in Ubud it found a second home. A sunrise class above the rice fields followed by a singing-bowl sound bath is the perfect reset in the middle of a busy holiday.",
    ],
    guide: [
      {
        heading: "Which treatment should I book?",
        body: [
          "First time in Bali? Book the 2-hour Balinese massage and flower bath. It is the classic. On a honeymoon? The couples jungle-view spa is private and unforgettable. Jet lagged or stressed? Sunrise yoga and sound healing will sort you out.",
        ],
      },
      {
        heading: "When to schedule your spa",
        body: [
          "The best time is the afternoon after a big adventure (your legs will thank you after Mount Batur) or on your last day before a night flight. Many spas will keep your bags and let you shower after checking out of your hotel.",
        ],
      },
    ],
    faqs: [
      { q: "How much does a Balinese massage cost?", a: "At a good local spa in Ubud, a 60 to 90 minute massage package costs roughly ₹1,500 to ₹3,000 per person. Luxury hotel spas cost much more." },
      { q: "Can I choose a female therapist?", a: "Yes. Just tell us when you book." },
      { q: "Is a couples spa private?", a: "Yes. You get a private pavilion for the two of you." },
    ],
  },
  {
    key: "canggu-party",
    name: "Parties",
    emoji: "🎉",
    h1: "Canggu Party Guide: Beach Clubs, Nightlife & Villa Parties",
    hinglish: "Din mein dharma, raat mein Canggu. Balance zaroori hai!",
    seoTitle: "Canggu Party Guide for Indians: Beach Clubs, Nightlife & Villa Pool Parties",
    description:
      "Party in Canggu, Bali with a local: beach club sunset sessions, nightlife with a safe driver home, and private villa pool parties for bachelor and birthday groups from India. Approx prices in INR, book on WhatsApp.",
    accent: "#6b2fbf",
    intro: [
      "Canggu is Bali's coolest coastal village: surf breaks, rice fields squeezed between cafes, and some of Asia's best beach clubs on Berawa and Batu Bolong beaches. By sunset the DJs start, and by midnight the bars of Batu Bolong are buzzing.",
      "Indian groups love Canggu for bachelor trips, birthdays and friends' getaways. The tricky parts are knowing which venue suits your crowd, booking tables on busy nights, and getting everyone home safely. That's where a local host helps.",
      "Your driver is someone our team knows personally, waits for you all night and drops everyone home. No scooter rides after drinks, no haggling with strangers at 2 AM.",
    ],
    guide: [
      {
        heading: "Canggu by the hour",
        body: [
          "Afternoon: beach clubs with infinity pools and daybeds. Most have a minimum spend for daybeds, which you pay directly at the club.",
          "Sunset: the main event. Grab a spot facing the ocean on Batu Bolong or Echo Beach and watch the surfers.",
          "Night: live music bars, rooftops and late-night clubs around Batu Bolong and Berawa. Fridays and Saturdays are the busiest.",
        ],
      },
      {
        heading: "Tips for Indian groups",
        body: [
          "Carry your passport or a photo of it, since some venues check ID. Dress codes are relaxed by day and smart-casual at night. Alcohol is expensive in Bali because of import taxes, so pace yourself and budget for it. Never buy drinks from unlicensed street sellers.",
          "Most beach clubs have plenty of veg options, and several Indian restaurants in Canggu and Seminyak deliver to villas.",
        ],
      },
      {
        heading: "Respect the island",
        body: [
          "Canggu sits between villages with active temples. Keep noise down near temples, follow villa curfews, and never party on Nyepi, when the whole island observes silence.",
        ],
      },
    ],
    faqs: [
      { q: "Is Canggu good for a bachelor party from India?", a: "Yes. It has beach clubs, villas with pools and nightlife, all close together. We help with group transport, villas, DJs and veg catering." },
      { q: "How do we get back safely after a party?", a: "Book a night driver with us. He waits nearby and drops everyone back, so nobody rides a scooter after drinking." },
      { q: "Do beach clubs have a minimum spend?", a: "Daybeds and tables usually do, and it changes by club and day. We'll tell you the current amount when you enquire." },
    ],
  },
];

export const getCategory = (key: string) => categories.find((c) => c.key === key);
