import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import HeroTunnel from "@/components/home/HeroTunnel";
import FaqShort, { homeFaqJsonLd } from "@/components/home/FaqShort";
import FinalCta from "@/components/home/FinalCta";
import YearEndOffer from "@/components/home/YearEndOffer";
import ServicesGrid from "@/components/home/ServicesGrid";
import RealReviews from "@/components/RealReviews";
import { GOOGLE_BUSINESS_URL } from "@/lib/links";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": "https://www.activationkundalini.ch/#organization",
  "name": "Karmaequilego",
  "founder": { "@type": "Person", "name": "Matyas Challandes" },
  "description": "Activation Kundalini, soins énergétiques et chamanisme à Bevaix (Neuchâtel), en présentiel ou à distance en Suisse romande.",
  "url": "https://www.activationkundalini.ch",
  "telephone": "+41762445552",
  "email": "matyas.challandes@gmail.com",
  "priceRange": "Prix libre",
  "image": "https://www.activationkundalini.ch/og-image.jpg",
  "areaServed": ["Neuchâtel", "Vaud", "Fribourg", "Genève", "Valais", "Jura", "Berne francophone"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Chemin du Cuard 22",
    "addressLocality": "Bevaix",
    "addressRegion": "NE",
    "postalCode": "2022",
    "addressCountry": "CH"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 46.9294, "longitude": 6.6906 },
  "sameAs": [GOOGLE_BUSINESS_URL]
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://www.activationkundalini.ch",
  "name": "Activation Kundalini — Karmaequilego",
  "inLanguage": "fr-CH",
  "publisher": { "@id": "https://www.activationkundalini.ch/#organization" }
};

const Index = () => {
  return (
    <Layout>
      <Seo
        title="Guérisseur & Chamane à Neuchâtel | Activation Kundalini"
        description="Matyas Challandes, guérisseur et chamane à Bevaix (NE) : activation Kundalini, soins énergétiques. Découverte gratuite de 30 minutes : lecture de colonne et méditation. Séances au prix libre."
        path="/"
        jsonLd={[organizationLd, websiteLd, homeFaqJsonLd]}
      />
      <YearEndOffer />
      <HeroTunnel />
      <ServicesGrid />
      <RealReviews />
      <FaqShort />
      <FinalCta />
    </Layout>
  );
};

export default Index;
