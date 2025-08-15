// src/app/page.tsx

export const metadata = {
  title: "BebaFleet | Nairobi’s #1 Ride Hailing Platform",
  description:
    "Book safe, reliable rides and deliveries with BebaFleet. Get moving across Nairobi with ease, comfort, and speed.",
  keywords:
    "BebaFleet, ride hailing Nairobi, taxi app Kenya, delivery services, Beba Fleet app, Uber Kenya, Bolt alternative",
  metadataBase: new URL("https://www.bebafleet.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "BebaFleet | Nairobi’s #1 Ride Hailing Platform",
    description:
      "Book safe, reliable rides and deliveries with BebaFleet. Get moving across Nairobi with ease, comfort, and speed.",
    url: "https://www.bebafleet.com",
    siteName: "BebaFleet",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: "BebaFleet | Nairobi’s #1 Ride Hailing Platform",
    description:
      "Book safe, reliable rides and deliveries with BebaFleet. Get moving across Nairobi with ease, comfort, and speed.",
    creator: "@bebafleet", 
  },
};

import BebaFleetLanding from "@/app/components/BebaFleetLanding";

export default function Home() {
  return <BebaFleetLanding />;
}
