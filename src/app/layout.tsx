import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { jsonLd, metadata } from "@/lib/seo";
import "./globals.css";

export { metadata };

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-surface font-body-md text-body-md text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              `document.addEventListener("pointerdown",function(e){var n=e.target;if(!n||!n.closest)return;if(!n.closest("label[for='book-open']"))return;var box=document.getElementById("book-open");if(!box)return;e.preventDefault();box.checked=!box.checked;},true);document.addEventListener("click",function(e){var n=e.target;if(!n||!n.closest)return;if(n.closest("label[for='book-open']"))e.preventDefault();},true);`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
