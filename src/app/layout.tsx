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
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="bg-surface font-body-md text-body-md text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){document.addEventListener("click",function(event){var node=event.target;if(!node||!node.closest)return;var link=node.closest("a[href^='#']");if(!link)return;var id=link.getAttribute("href").slice(1);if(!id)return;var target=document.getElementById(id);if(!target)return;event.preventDefault();document.documentElement.style.scrollBehavior="auto";document.body.style.overflow="";var top=target.getBoundingClientRect().top+window.scrollY-116;if(top<0)top=0;var start=window.scrollY;var change=top-start;if(Math.abs(change)<2){history.pushState(null,"","#"+id);return;}var duration=Math.min(800,Math.max(450,Math.abs(change)*0.4));var t0=0;function step(now){if(!t0)t0=now;var p=Math.min(1,(now-t0)/duration);var eased=1-Math.pow(1-p,3);window.scrollTo(0,start+change*eased);if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);history.pushState(null,"","#"+id);},true);})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
