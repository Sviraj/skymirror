import Villa from "@/components/villa";
import { Suspense } from "react";
import { connection } from "next/server";
import { MAX_GUESTS, todayISO } from "@/lib/enquiry";
import { siteUrl, villaMapUrl, whatsappNumber } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Skymirror Home Unawatuna",
  description:
    "A mountain-top villa in Unawatuna with 360° views of Galle, 2 bedrooms, 2 bathrooms with hot water, air conditioning, Wi-Fi, a kitchen and private parking. Pets welcome.",
  url: siteUrl(),
  image: [`${siteUrl()}/images/villa-4.jpg`, `${siteUrl()}/images/villa-3.jpg`],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Unawatuna",
    addressRegion: "Southern Province",
    addressCountry: "LK",
  },
  numberOfRooms: 2,
  petsAllowed: true,
  maximumAttendeeCapacity: MAX_GUESTS,
  amenityFeature: [
    "Air conditioning",
    "Wi-Fi",
    "Kitchen",
    "Private parking",
    "Hot water",
    "75-inch TV",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Suspense
        fallback={
          <main className="loading-villa">
            <p>Skymirror Home</p>
            <span>Your hilltop escape awaits.</span>
          </main>
        }
      >
        <CurrentVilla />
      </Suspense>
    </>
  );
}

async function CurrentVilla() {
  await connection();
  return (
    <Villa
      today={todayISO()}
      year={new Date().getFullYear()}
      whatsapp={whatsappNumber()}
      mapUrl={villaMapUrl()}
    />
  );
}
