/** Central site copy and contact — single source of truth (no scattered literals). */

export const siteName = "Sunmark Global";
export const siteTagline =
  "Your Partner in Sustainable Growth & Global Paper Solutions";

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#solutions", label: "Solutions" },
  { href: "#trading", label: "Trading" },
  { href: "#consultancy", label: "Consultancy" },
  { href: "#contact", label: "Contact" },
] as const;

export const contact = {
  location: "Chennai, Tamil Nadu, India",
  email: "ashokambalam@sunmarkglobal.com",
  phone: "+91 980381100",
} as const;

export const founder = {
  name: "Ashok Ambalam",
  title: "Founder",
} as const;
