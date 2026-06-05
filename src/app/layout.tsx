import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ajay B | Full Stack Developer (MERN + AI)",
  description: "Full Stack MERN Developer with 2+ years experience in React.js, Node.js, MongoDB, and AI integrations including OpenAI APIs and RAG. Available for immediate joining in Bangalore.",
  keywords: ["MERN Stack", "React.js", "Node.js", "MongoDB", "OpenAI", "RAG", "Full Stack Developer", "Bangalore"],
  authors: [{ name: "Ajay B" }],
  openGraph: {
    title: "Ajay B | Full Stack Developer (MERN + AI)",
    description: "Building scalable web applications with MERN stack and AI integrations. 2+ years experience.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-dark-400 text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
