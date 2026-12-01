import type { FloodMedia } from "@/lib/flood-manifest";
import type { Language } from "@/lib/types";

// Hand-copied from the summary board (page 6 of the PDF) of NDRRMA's flood update.
// A fixed, dated report, not a live feed: when NDRRMA publishes a newer one, update every value here together.
export const floodToll = {
  asOf: "2026-10-12", // 26 Asoj 2083, the date printed on the board
  publishedAt: "2026-11-03",
  reportUrl: "https://ndrrma.gov.np/mediafiles/publications/Bhotekoshi-Trishuli_Flood_Latest_Update_2083.06.30.pdf",
  dead: 1457,
  missing: 5285,
  rescued: 13795,
  deadByDistrict: [
    { en: "Chitwan", ne: "चितवन", count: 369 },
    { en: "Rasuwa", ne: "रसुवा", count: 236 },
    { en: "Nawalparasi East", ne: "नवलपरासी पूर्व", count: 232 },
    { en: "Nawalparasi West", ne: "नवलपरासी पश्चिम", count: 222 },
    { en: "Nuwakot", ne: "नुवाकोट", count: 205 },
    { en: "Gorkha", ne: "गोरखा", count: 80 },
    { en: "Dhading", ne: "धादिङ", count: 73 },
    { en: "Tanahun", ne: "तनहुँ", count: 38 },
    { en: "Died during treatment in Kathmandu", ne: "उपचारका क्रममा काठमाडौँ", count: 2 },
  ],
};

/** The ESA 12/27 August pair, self-hosted (resized from 5173px) because the 27 August frame is not on Wikimedia Commons. */
export function esaTrishuliPair(language: Language): FloodMedia[] {
  const frames = [
    {
      date: "2026-08-12",
      en: "Trishuli River north-west of Kathmandu on 12 August, before the flood",
      ne: "बाढीअघि, १२ अगस्टमा काठमाडौँको उत्तर-पश्चिममा त्रिशूली नदी",
    },
    {
      date: "2026-08-27",
      en: "The same stretch of the Trishuli on 27 August, the day after the flood",
      ne: "बाढीको भोलिपल्ट, २७ अगस्टमा त्रिशूलीको सोही खण्ड",
    },
  ];
  return frames.map((frame) => ({
    kind: "image",
    src: `/images/esa-trishuli-${frame.date}.jpg`,
    poster: null,
    width: 1600,
    height: 1600,
    caption: frame[language],
    credit: "Contains modified Copernicus Sentinel data (2026), processed by ESA; resized",
    license: "CC BY-SA 3.0 IGO",
    source: "ESA",
    href: "https://www.esa.int/ESA_Multimedia/Images/2026/08/Sentinel-2_captures_before_and_after_Nepal_flash_flood",
    date: frame.date,
  }));
}
