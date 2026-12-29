import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "NAYEEM | AI Creator, Web Developer, Automation Specialist",
  description: "Turning ideas into intelligent digital experiences. AI advertisements, websites and automation by Nayeem.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
