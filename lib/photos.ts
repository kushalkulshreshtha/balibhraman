// Free-licence photos from Unsplash (https://unsplash.com/license). Swap for real photos from our hosts when available.
export type Photo = { id: string; alt: string };

const p = (id: string, alt: string): Photo => ({ id, alt });

export const photos = {
  ulunDanu: p("1711609110590-5ad5c4599e56", "Pura Ulun Danu Beratan lake temple in Bali at golden hour"),
  baturSunrise: p("1761566402448-3fcc42007aaf", "Sunrise over a sea of clouds seen from Mount Batur, Bali"),
  gateSunset: p("1784623749096-d95451d07f5a", "Balinese temple gate with offerings at sunset"),
  lempuyang: p("1537953773345-d172ccf13cf1", "Gates of Heaven at Lempuyang Temple with Mount Agung"),
  kecakHanuman: p("1755077005329-13ce030aa794", "Hanuman in the Kecak fire dance at night in Bali"),
  kecakTorches: p("1755077012428-cf36fee31c1c", "Kecak dancers performing the Ramayana with torches"),
  kecakFire: p("1746932715477-85232fcfedf8", "Balinese dancer in the Kecak fire ceremony"),
  kecakCircle: p("1511164657592-59a452023479", "Kecak chanting circle around the fire at Uluwatu"),
  tirtaEmpul: p("1672704249584-fe611a7d4eb8", "Pilgrims bathing under the sacred fountains of Tirta Empul"),
  procession: p("1542897643-cfccd88c7127", "Balinese Hindu temple ceremony procession with offerings"),
  prayer: p("1747539080867-61d90999f7c7", "Balinese woman praying with incense smoke"),
  offerings: p("1769485016814-943270cdb5db", "Balinese woman carrying offerings to a temple"),
  riceTerrace: p("1555400038-63f5ba517a47", "Tegallalang rice terraces with palm trees in Ubud"),
  swing: p("1554481923-a6918bd997bc", "Jungle swing over the Ubud rainforest"),
  atv: p("1729730626717-922a7f8f79d6", "Couple riding ATV quad bikes through the Bali jungle"),
  snorkel: p("1534081333815-ae5019106622", "Snorkeling over coral in clear Bali water"),
  flowerBath: p("1716893917077-5b320c1ecfec", "Balinese flower bath with frangipani at a spa"),
  uluwatuCliff: p("1664571024242-0a17afe28c92", "Uluwatu cliffs above the Indian Ocean"),
  kelingking: p("1761154919797-c0fc58e464df", "Kelingking T-Rex cliff on Nusa Penida"),
  poolSunset: p("1783162919371-8d7e9fa65f58", "Beach club pool at sunset with palm trees in Bali"),
  poolParty: p("1546484458-6904289cd4f0", "Friends at a beach club pool party at sunset"),
  masks: p("1769485016794-03c4834c02d9", "Carved Balinese wooden masks at an Ubud art market"),
  river: p("1726199549307-23d331c5dbff", "Jungle river gorge near Ubud"),
  petals: p("1754128359978-8e3062d687e3", "Flower petals floating in water at a Balinese spa"),
  riceHut: p("1546845776-dcdf70fd09e3", "Rice field hut in Ubud at sunrise"),
  villaSunset: p("1584736517040-d1cdee50c343", "Private pool villa with palm trees at sunset"),
  spices: p("1697463350408-19c220426da7", "Fresh chillies and spices at a Balinese morning market"),
} as const;

export type PhotoKey = keyof typeof photos;

export function photoUrl(ph: Photo, w = 1600, q = 70) {
  return `https://images.unsplash.com/photo-${ph.id}?auto=format&fit=crop&w=${w}&q=${q}`;
}
