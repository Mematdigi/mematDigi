import { Mona_Sans } from "next/font/google";
import "react-range-slider-input/dist/style.css";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "./assets/css/animate.min.css";
import "./assets/css/bexon-icons.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/font-awesome-pro.min.css";
import "./assets/css/glightbox.min.css";
import "./assets/css/meanmenu.css";
import "./assets/css/nice-select2.css";
import "./assets/css/odometer-theme-default.css";
import "./globals.scss";

const bodyFont = Mona_Sans({
  variable: "--tj-ff-body",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});
const headingFont = Mona_Sans({
  variable: "--tj-ff-heading",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.mematdigi.com"),
  title: "Best AI-Powered Digital Marketing Company in India | Memat Digi",
  description:
    "Memat Digi is the best digital marketing company in India offering SEO, PPC, web development, AI-powered marketing, and digital solutions.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }) {
  // Combine both schemas into a single array
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Memat Digi Pvt Ltd",
      "image": "https://mematdigi.com/assets/imgs/logo/mmd-logo2.png",
      "@id": "https://www.mematdigi.com/#localbusiness",
      "url": "https://mematdigi.com/",
      "telephone": "+91-9136797555",
      "priceRange": "INR",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "2nd Floor, GI-34, Lawrence Rd, Rampura Industrial Area, Tri Nagar",
        "addressLocality": "Delhi",
        "postalCode": "110035",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 28.680320,
        "longitude": 77.146929
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "09:30",
        "closes": "06:30"
      },
      "sameAs": [
        "https://www.facebook.com/officialmematdigi",
        "https://www.instagram.com/mematdigi/",
        "https://in.linkedin.com/company/mematdigi"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Memat Digi Pvt. Ltd",
      "alternateName": ["Memat Digi", "Mematdigi"],
      "url": "https://www.mematdigi.com/",
      "logo": "https://www.mematdigi.com/assets/imgs/logo/mmd-logo2.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9136797555",
        "contactType": "customer service",
        "areaServed": ["US", "GB", "CA", "IN", "AE"],
        "availableLanguage": ["en", "Hindi"]
      },
      "sameAs": [
        "https://www.facebook.com/officialmematdigi",
        "https://in.linkedin.com/company/mematdigi",
        "https://www.instagram.com/mematdigi/"
      ]
    }
  ];

  return (
    <html lang="en" data-scroll-behavior="smooth" dir="ltr">
      <body className={`${bodyFont.variable} ${headingFont.variable}`}>
        {/* The array will be stringified and parsed perfectly by Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}