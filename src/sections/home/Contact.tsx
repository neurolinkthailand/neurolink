"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, ArrowUpRight, MessageCircle, MessageSquare } from "lucide-react";
import Link from "next/link";

const email = "neurolinkthailand@gmail.com";

function FacebookIcon({
  size = 24,
  strokeWidth = 1.8,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const contactChannels = [
  {
    title: "LINE Official Account",
    description: "เพิ่มเพื่อน @neurolink เพื่อพูดคุยกับทีมงาน",
    href: "https://lin.ee/ok8xRVw",
    icon: MessageCircle,
    external: true,
  },
  {
    title: "Email",
    description: "สอบถามข้อมูลเพิ่มเติมทางอีเมล",
    detail: email,
    href: `mailto:${email}`,
    icon: Mail,
    external: false,
  },
  {
    title: "Facebook",
    description: "ติดตามข่าวสารและพูดคุยกับทีมงานผ่าน Facebook",
    href: "https://www.facebook.com/share/1Evv9rLuXT/",
    icon: FacebookIcon,
    external: true,
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-white bg-[url('/images/contact-mobile.png')] bg-cover bg-center bg-no-repeat px-5 py-16 sm:px-8 lg:min-h-0 lg:bg-[url('/images/contact-desktop.png')] lg:px-14 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        {/* Introduction */}
        <div
          className={`min-w-0 transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <p className="text-caption font-semibold tracking-widest text-[#398366]">
            GET IN TOUCH
          </p>

          <h2
            id="contact-heading"
            className="mt-5 text-h2 font-bold leading-tight tracking-tight text-[#0B3328] lg:text-h2-desktop"
          >
            เชื่อมต่อกับเรา
            <br />
            <span className="text-[#16825D]">เพื่อก้าวต่อไปที่ดีกว่า</span>
          </h2>

          <p className="mt-5 max-w-lg text-body leading-relaxed text-muted">
            พูดคุยกับทีมงานของเรา เพื่อค้นหาโซลูชันที่เหมาะกับคุณ
            และสอบถามข้อมูลเพิ่มเติมผ่านช่องทางที่สะดวก
          </p>
        </div>

        {/* Contact Channels */}
        <div
          className={`flex min-w-0 flex-col gap-4 transition-[opacity,translate] duration-800 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100 delay-250"
              : "translate-y-4 opacity-0"
          }`}
        >
          {contactChannels.map(
            ({ title, description, detail, href, icon: Icon, external }) => (
              <Link
                key={title}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex min-h-28 min-w-0 items-center gap-3 rounded-2xl border border-outline bg-white px-4 py-5 text-brand shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-[#07583F] hover:text-white hover:shadow-lg active:bg-[#07583F] active:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:hover:translate-y-0 motion-reduce:transition-none sm:gap-5 sm:px-6 lg:min-h-32"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent/20 transition-colors duration-300 group-hover:bg-white/15 group-active:bg-white/15 sm:size-16">
                  <Icon aria-hidden="true" size={26} strokeWidth={1.8} />
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-body font-semibold leading-snug sm:text-h4">
                    {title}
                  </h3>

                  <p className="mt-1 text-caption leading-relaxed text-muted transition-colors duration-300 group-hover:text-white/90 group-active:text-white/90">
                    {description}

                    {detail && (
                      <span className="mt-1 block wrap-anywhere">{detail}</span>
                    )}
                  </p>
                </div>

                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 transition-colors duration-300 group-hover:bg-white/15 group-active:bg-white/15 sm:size-10">
                  <ArrowUpRight
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-0"
                  />
                </span>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
