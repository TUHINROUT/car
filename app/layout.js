import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Used Car Parts & Wreckers - Sunshine Coast QLD`,
    template: `%s | ${site.name}`,
  },
  description:
    "Quality used car parts, vehicles for sale and Ford F-Series (F-Truck) specialists. Car wreckers servicing the Sunshine Coast, Noosa and Queensland.",
  keywords: ["car wreckers", "used car parts", "Ford F-Truck parts", "Noosa", "Sunshine Coast", "Queensland"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
