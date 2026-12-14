import "../css/base.css";
import "../css/components.css";
import "../css/pages.css";
import "../css/sections.css";
import "../css/responsive.css";
import "../css/auth.css";
import "../css/dashboard.css";
import "../css/payment.css";
import "../css/plans.css";
import "../css/profile.css";
import "../css/support.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import ClientBehaviors from "./_components/ClientBehaviors";

export const metadata = {
  title: "Home-LAB — Turn Old Hardware into a Private Cloud",
  description:
    "Repurpose your idle laptop or desktop into a private cloud for files, media, and personal AI.",
  icons: {
    icon: "/assets/favicon.svg"
  }
};

export const viewport = {
  themeColor: "#050709"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="js">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <ClientBehaviors>{children}</ClientBehaviors>
        <Footer />
      </body>
    </html>
  );
}
