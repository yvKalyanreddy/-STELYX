import type { Metadata } from "next";
import AIChatbot from "./components/chatbot/AIChatbot";
import "./globals.css";

export const metadata: Metadata = {
  title: "STELLYX — Digital Experiences",
  description: "A creative technology studio building digital products, AI solutions and digital experiences.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <AIChatbot />
      </body>
    </html>
  );
}
