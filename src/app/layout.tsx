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
            __html: `(function(){var active=0;var handled=0;function linkOf(node){var el=node&&node.nodeType===1?node:node&&node.parentElement;if(!el||!el.closest)return null;return el.closest("a[href^='#']");}function topFor(id){if(!id||id==="top")return 0;var target=document.getElementById(id);if(!target)return null;var top=target.getBoundingClientRect().top+window.scrollY-116;return top<0?0:top;}function endCarolGlide(){if(!window.__carolGliding)return;window.__carolGliding=false;if(window.__bonafideSyncCarol)window.__bonafideSyncCarol();}function glide(id){var dest=topFor(id);if(dest===null){endCarolGlide();return;}document.documentElement.style.scrollBehavior="auto";document.body.style.overflow="";var start=window.scrollY;var change=dest-start;if(Math.abs(change)<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches){window.scrollTo(0,dest);endCarolGlide();return;}var token=++active;var duration=Math.min(700,Math.max(420,Math.abs(change)*0.32));var t0=0;var stable=0;window.scrollTo(0,start+change*0.12);function step(now){if(token!==active)return;if(!t0)t0=now;var live=topFor(id);if(live!==null)dest=live;var p=Math.min(1,(now-t0)/duration);var eased=1-Math.pow(1-p,3);var y=p<1?start+(dest-start)*eased:window.scrollY+(dest-window.scrollY)*0.5;window.scrollTo(0,y);if(Math.abs(window.scrollY-dest)<2)stable++;else stable=0;if((p<1||stable<10)&&(now-t0<duration+1800))requestAnimationFrame(step);else endCarolGlide();}requestAnimationFrame(step);}function run(link){var id=(link.getAttribute("href")||"").slice(1);if(topFor(id)===null)return false;handled=Date.now();if(id==="christmas"){window.__carolGliding=true;if(window.__bonafidePlayCarol)window.__bonafidePlayCarol();}else{window.__carolGliding=false;}glide(id);history.pushState(null,"","#"+(id||"top"));return true;}var armed=null;document.addEventListener("pointerdown",function(event){if(event.button)return;var link=linkOf(event.target);if(!link)active++;armed=link?{link:link,x:event.clientX,y:event.clientY}:null;},true);document.addEventListener("pointerup",function(event){var press=armed;armed=null;if(!press)return;if(Math.abs(event.clientX-press.x)>12||Math.abs(event.clientY-press.y)>12)return;run(press.link);},true);document.addEventListener("click",function(event){var link=linkOf(event.target);if(!link)return;event.preventDefault();if(Date.now()-handled>700)run(link);},true);})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
