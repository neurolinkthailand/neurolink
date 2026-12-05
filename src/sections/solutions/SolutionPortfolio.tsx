import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";

const solutions = [
  {
    id: "heuron",
    category: "Technology",
    categoryTh: "เทคโนโลยีสุขภาพ",
    title: "HEURON AgingCare",
    subtitle: "AI Brain MRI Analysis",
    href: "/solutions/heuron",
    button: "ดูรายละเอียด HEURON",
    theme:
      "bg-[#146557] bg-[url('/images/solutions/portfolio-heuron.png')] text-white",
    icon: (
      <>
        <path d="M12 18V5a3 3 0 0 0-6-1 4 4 0 0 0-3 6 4 4 0 0 0 1 7 4 4 0 0 0 8 1Z" />
        <path d="M12 18V5a3 3 0 0 1 6-1 4 4 0 0 1 3 6 4 4 0 0 1-1 7 4 4 0 0 1-8 1Z" />
        <path d="M6 8c0 2 2 3 3 3M18 8c0 2-2 3-3 3M7 16c2 0 2-2 2-3M17 16c-2 0-2-2-2-3" />
      </>
    ),
  },
  {
    id: "eterna",
    category: "Supplements",
    categoryTh: "ผลิตภัณฑ์เสริมอาหาร",
    title: "ETERNA",
    subtitle: "Everyday Wellness",
    href: "/solutions/eterna",
    button: "ดูรายละเอียด ETERNA",
    theme:
      "bg-[#E9E6D7] bg-[url('/images/solutions/portfolio-eterna.png')] text-[#0B3328]",
    icon: (
      <>
        <path d="M20 3c-1 6 1 10-5 15A7 7 0 0 1 5 8C9 4 15 5 20 3Z" />
        <path d="M3 21 16 8" />
      </>
    ),
  },
  {
    id: "cosmetics",
    category: "Cosmetics",
    categoryTh: "เครื่องสำอาง",
    title: "Coming Soon",
    subtitle: "",
    href: null,
    button: "เร็ว ๆ นี้",
    theme:
      "bg-[#F2E4E2] bg-[url('/images/solutions/portfolio-cosmetics.png')] text-[#625756] xl:bg-[center_calc(100%+40px)]",

    icon: (
      <>
        <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
        <path d="M5 2v4M3 4h4M20 17v4M18 19h4" />
      </>
    ),
  },
];

export default function SolutionPortfolio() {
  return (
    <section
      id="solution-portfolio"
      aria-labelledby="portfolio-heading"
      className="min-h-[calc(100dvh-80px)] bg-page bg-[url('/images/solutions/portfolio-bg-mobile.png')] bg-cover bg-center bg-no-repeat px-5 py-10 sm:px-8 lg:bg-[url('/images/solutions/portfolio-bg-desktop.png')] lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-caption font-semibold tracking-[0.18em] text-brand">
            OUR SOLUTION PORTFOLIO
          </p>

          <h2
            id="portfolio-heading"
            className="mt-3 text-h2 font-bold leading-tight text-[#0B3328] lg:text-h2-desktop"
          >
            โซลูชันเพื่อสุขภาพในทุกมิติ
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-0.5 w-12 bg-brand"
          />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3 lg:gap-6">
          {solutions.map((solution, index) => (
            <ScrollReveal
              key={solution.id}
              delay={index * 150}
              reverseDelay={(solutions.length - 1 - index) * 150}
              className="min-w-0"
            >
              <article
                id={solution.id}
                className={`flex aspect-[3/4] flex-col overflow-hidden rounded-3xl bg-cover bg-bottom bg-no-repeat p-6 md:aspect-auto md:min-h-[380px] md:p-5 lg:h-[clamp(400px,60svh,560px)] lg:p-7 ${solution.theme}`}
              >
                <div className="flex items-center gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-8 shrink-0"
                    aria-hidden="true"
                  >
                    {solution.icon}
                  </svg>

                  <div>
                    <p className="text-body font-semibold">
                      {solution.category}
                    </p>
                    <p className="text-caption">{solution.categoryTh}</p>
                  </div>
                </div>

                <h3 className="mt-6 max-w-[260px] text-h1 font-bold leading-[1.15] md:text-h2 xl:text-h1">
                  {solution.title}
                </h3>

                {solution.subtitle && (
                  <p className="mt-3 text-body font-medium">
                    {solution.subtitle}
                  </p>
                )}

                <div className="mt-auto flex justify-center pt-8">
                  {solution.href ? (
                    <Button href={solution.href} variant="secondary">
                      {solution.button}
                    </Button>
                  ) : (
                    <span className="rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-muted">
                      {solution.button}
                    </span>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
