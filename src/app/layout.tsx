import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {icons: { icon: "/icon.png" }
  title: "Mindful English Ecosystem | MindfulTalk AI",
  description:
    "Calm, anxiety-free English communication coaching with real-time pragmatic politeness analysis, mindful pause training, and cultural flashcards.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-ivory-100 text-slate-800 min-h-screen">
        {children}
      </body>
    </html>
  );
}
