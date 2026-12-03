"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";

const email = "neurolinkthailand@gmail.com";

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
      { rootMargin: "0px 0px -45% 0px" },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative isolate scroll-mt-20 overflow-hidden bg-white bg-[linear-gradient(#ffffff40,#ffffff40),url('/images/contact-bg.png')] bg-cover bg-center px-5 py-16 lg:px-10 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-10 lg:min-h-[460px] lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        {/* Introduction */}
        <div
          className={`min-w-0 transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <p className="text-caption font-semibold tracking-[0.16em] text-[#398366]">
            GET IN TOUCH
          </p>

          <h2 className="mt-5 text-h2 font-bold leading-[1.3] tracking-tight text-[#0B3328] lg:text-h2-desktop">
            เชื่อมต่อกับเรา
            <br />
            <span className="text-[#16825D]">เพื่อก้าวต่อไปที่ดีกว่า</span>
          </h2>

          <p className="mt-6 max-w-[480px] text-body leading-[1.85] text-[#506960]">
            สนใจโซลูชันของ NeuroLink หรือต้องการสอบถามข้อมูลเพิ่มเติม
            ติดต่อทีมงานของเราได้ผ่านช่องทางที่สะดวก
          </p>
        </div>

        {/* Contact Channels */}
        <div
          className={`flex min-w-0 flex-col gap-4 rounded-[30px] border border-white/70 bg-white/30 p-4 backdrop-blur-md transition-[opacity,translate] duration-800 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:p-6 lg:rounded-[32px] lg:p-8 ${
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
                className="group flex min-h-[116px] min-w-0 items-center gap-3 rounded-[22px] border border-[#E1EBE5] bg-white/95 px-4 py-5 shadow-[0_6px_24px_rgba(16,60,46,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8ABDA5] hover:bg-white hover:shadow-[0_16px_36px_rgba(7,88,63,0.13)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07583F] motion-reduce:hover:translate-y-0 motion-reduce:transition-none sm:gap-5 sm:px-6 lg:min-h-[130px]"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#E7F4EC] text-[#07583F] transition-colors duration-300 group-hover:bg-[#D5EBDD] sm:size-16">
                  <Icon aria-hidden="true" size={28} strokeWidth={1.8} />
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-body font-semibold leading-[1.4] text-[#0B3328] sm:text-h4">
                    {title}
                  </h3>

                  <p className="mt-1 text-caption leading-[1.6] text-[#506960]">
                    {description}

                    {detail && (
                      <span className="mt-1 block wrap-anywhere">{detail}</span>
                    )}
                  </p>
                </div>

                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F0F7F2] text-[#07583F] transition-colors duration-300 group-hover:bg-[#07583F] group-hover:text-white sm:size-10">
                  <ArrowUpRight
                    aria-hidden="true"
                    size={22}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-0 motion-reduce:transition-none"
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
