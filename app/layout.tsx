import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { COUNTY_COUNT } from "./zones";
import { FooterSocialLinks, HeaderSocialLinks } from "./SocialLinks";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tyler Heating & Air LLC | Mobile Automotive A/C, Heat & General Auto Repair",
  description: `Mobile automotive A/C and heat service by appointment, weekday evenings and Saturdays. Serving ${COUNTY_COUNT} counties across Central Georgia including Houston, Bibb, Dooly, Peach, Crisp, Lee, and Sumter. Diagnosis, recharge, leak repair, component replacement, and general auto repair.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900`}>
    {/* Navigation / Header */}
    <header className="border-b bg-white sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">

    {/* Wordmark */}
    <div>
    <h1 className="font-black text-xl md:text-2xl tracking-tight uppercase leading-none text-slate-900">
    Tyler <span className="text-orange-600">Heating</span> & <span className="text-blue-600">Air</span> LLC
    </h1>
    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
    Mobile Automotive A/C, Heat &amp; General Auto Repair
    </p>
    </div>

    {/* Contact Actions */}
    <nav className="flex items-center gap-4 sm:gap-6">
    <HeaderSocialLinks />
    <a href="tel:2296992496" className="font-bold text-slate-900 hover:text-orange-600 transition">
    229-699-2496
    </a>
    <a
    href="sms:2296992496"
    className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-slate-700 transition"
    >
    Book Appointment
    </a>
    </nav>

    </div>
    </header>

    {/* Content from page.tsx */}
    {children}

    {/* Shared Footer */}
    <footer className="bg-slate-900 text-slate-400 py-12 px-4">
    <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
    <div>
    <h2 className="text-white font-bold mb-4 uppercase">Tyler Heating & Air LLC</h2>
    <p className="text-sm">Mobile Automotive A/C, Heat &amp; General Auto Repair</p>
    <p className="text-sm">By appointment, weekday evenings and Saturdays. Text anytime to book.</p>
    <p className="text-sm">Mon to Fri: 4 PM to 8 PM</p>
    <p className="text-sm">Sat: 8 AM to 5 PM &middot; Sun: Closed</p>
    <p className="text-sm">Serving Central Georgia</p>
    <p className="text-sm font-bold mt-2 text-white">Licensed &amp; Insured</p>
    </div>
    <div>
    <h3 className="text-white font-bold mb-4 uppercase">Service Area</h3>
    <p className="text-sm">{COUNTY_COUNT} counties across Central Georgia,</p>
    <p className="text-sm">from Macon down to Sylvester.</p>
    <p className="text-sm mt-2">Travel fee by county, once per visit.</p>
    <p className="text-sm mt-2">Drop-off or pickup available for larger jobs.</p>
    </div>
    <div>
    <h3 className="text-white font-bold mb-4 uppercase">Contact</h3>
    <p className="text-sm">
    Text or Call:{" "}
    <a href="tel:2296992496" className="hover:text-white transition">229-699-2496</a>
    </p>
    <p className="text-sm">
    <a href="mailto:tylerheatingandairga@gmail.com" className="hover:text-white transition">
    tylerheatingandairga@gmail.com
    </a>
    </p>
    <p className="text-sm">tylerheatingandair.com</p>
    <FooterSocialLinks />
    </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
    <p>© {new Date().getFullYear()} Tyler Heating & Air LLC. All rights reserved.</p>
    </div>
    </footer>
    </body>
    </html>
  );
}
