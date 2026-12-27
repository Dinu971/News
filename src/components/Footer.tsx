import { Instagram, Linkedin, Youtube } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <a href="/" className="flex items-center gap-2 text-xl font-black"><span className="grid h-9 w-9 rotate-45 place-items-center rounded-lg bg-vermilion"><span className="-rotate-45 text-sm">I</span></span>{siteConfig.name}</a>
            <div className="mt-8 flex gap-3">
              {[Instagram, Linkedin, Youtube].map((Icon, index) => (
                <a key={index} href="#" className="grid h-10 w-10 place-items-center rounded-full border border-[#333]" aria-label="Social link"><Icon size={16} /></a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-[#777]">TOPICS</h3>
            <div className="mt-5 space-y-3 text-sm"><a className="block" href="/world-events">World Events</a><a className="block" href="/student">Student</a><a className="block" href="/highlights">Highlights</a></div>
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-[#777]">QUICK LINKS</h3>
            <div className="mt-5 space-y-3 text-sm"><a className="block" href="/about">About</a><a className="block" href="/privacy-policy">Privacy Policy</a><a className="block" href="/terms">Terms</a></div>
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-[#777]">CONTACT</h3>
            <p className="mt-5 text-sm leading-relaxed text-[#A3A3A3]">People news room, India</p>
            <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
              If in case you want to highlight a issue just mail us{" "}
              <a href="mailto:people.voice@gmail.com" className="break-all text-vermilion hover:underline">
                people.voice@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between border-t border-[#2A2A2A] pt-6 text-xs text-[#777]">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Built for a more informed world.</p>
        </div>
      </div>
    </footer>
  );
}
