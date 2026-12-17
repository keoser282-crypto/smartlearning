import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "SmartLearn | Learn New Skills. Build Your Future.",
    template: "%s | SmartLearn",
  },
  description: "Learn new skills. Build your future. Discover practical online courses and expert instructors with SmartLearn.",
  applicationName: "SmartLearn",
  openGraph: {
    title: "SmartLearn | Learn New Skills. Build Your Future.",
    description: "Discover practical online courses and expert instructors with SmartLearn.",
    siteName: "SmartLearn",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
