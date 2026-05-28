import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'The White Cashew - Rooftop North Indian Restaurant | Secunderabad',
  description: 'Experience exquisite North Indian, Asian & Continental cuisine with a stunning rooftop ambiance at The White Cashew in Sainikpuri, Secunderabad. Reserve your table now!',
  keywords: ["The White Cashew, restaurant, North Indian, Asian, Continental, rooftop, Secunderabad, Sainikpuri, fine dining, family restaurant, Hyderabad"],
  openGraph: {
    "title": "The White Cashew - Rooftop Restaurant in Secunderabad",
    "description": "Experience exquisite North Indian, Asian & Continental cuisine with a stunning rooftop ambiance at The White Cashew in Sainikpuri, Secunderabad. Reserve your table now!",
    "url": "https://www.thewhitecashew.com",
    "siteName": "The White Cashew",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/rustic-chandelier-made-bulbs-ropes-dining-table-vintage-kitchen_181624-9173.jpg",
        "alt": "The White Cashew rooftop restaurant ambiance"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "The White Cashew - Rooftop Restaurant in Secunderabad",
    "description": "Experience exquisite North Indian, Asian & Continental cuisine with a stunning rooftop ambiance at The White Cashew in Sainikpuri, Secunderabad. Reserve your table now!",
    "images": [
      "http://img.b2bpic.net/free-photo/rustic-chandelier-made-bulbs-ropes-dining-table-vintage-kitchen_181624-9173.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
