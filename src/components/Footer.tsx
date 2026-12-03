import Link from "next/link";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/#contact" },
];

const legalItems = ["Privacy Policy", "Terms & Conditions", "Cookie Policy"];

export default function Footer() {
  return (
    <footer className="bg-[#0B3328] text-white">
      <div className="mx-auto max-w-[1280px] px-5 pt-10 pb-6 md:px-8 md:pt-12 lg:px-10 lg:pt-20 lg:pb-8">
        <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-16">
          {/* Brand */}
          <div className="border-b border-white/15 pb-6 md:col-span-2 lg:col-span-1 lg:border-0 lg:pb-0">
            <h2 className="text-h2 font-bold tracking-tight">
              NeuroLink <span className="text-[#8ADBC0]">AI</span>
            </h2>

            <p className="mt-3 max-w-[320px] text-caption leading-[1.9] text-[#C5D9D1] lg:mt-5">
              Technology and innovation for better health and quality of life.
            </p>
          </div>

          {/* Quick Links */}
          <div className="border-b border-white/15 pb-6 md:border-0 md:pb-0">
            <h3 className="text-body font-semibold">Quick Links</h3>

            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1 lg:mt-6 lg:gap-y-4"
            >
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-caption text-[#C5D9D1] transition-colors duration-200 hover:text-[#8ADBC0] focus-visible:text-[#8ADBC0]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-body font-semibold">Contact</h3>

            <div className="mt-4 flex flex-col gap-4 lg:mt-6 lg:gap-5">
              <div className="flex items-start gap-3">
                <MessageCircle
                  aria-hidden="true"
                  size={19}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-[#8ADBC0]"
                />

                <div>
                  <p className="text-caption font-medium">
                    LINE Official Account
                  </p>
                  <p className="mt-1 text-caption text-[#C5D9D1]">@neurolink</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  aria-hidden="true"
                  size={19}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-[#8ADBC0]"
                />

                <div>
                  <p className="text-caption font-medium">Email</p>
                  <p className="mt-1 text-caption text-[#C5D9D1]">
                    ติดต่อผ่านช่องทางอีเมล
                  </p>
                </div>
              </div>

              <Link
                href="/#contact"
                className="group mt-1 inline-flex w-fit items-center gap-2 text-caption font-medium text-[#8ADBC0] transition-colors hover:text-white"
              >
                Contact Us
                <ArrowUpRight
                  aria-hidden="true"
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-white/15 pt-6 md:mt-10 lg:mt-20 lg:pt-7">
          <div className="flex flex-col items-center justify-between gap-3 text-center lg:flex-row lg:text-left">
            <p className="text-xs leading-6 text-[#AFC8BD]">
              © 2026 NeuroLink. All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:gap-x-6">
              {legalItems.map((item) => (
                <span key={item} className="text-xs text-[#AFC8BD]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
