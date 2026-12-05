const values = [
  {
    title: "Science-Backed",
    description: "ขับเคลื่อนด้วยวิทยาศาสตร์",
    icon: (
      <>
        <path d="M9 3h6M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3" />
        <path d="M7 16h10" />
      </>
    ),
  },
  {
    title: "Trusted Innovation",
    description: "นวัตกรรมที่เชื่อถือได้",
    icon: (
      <>
        <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
  },
  {
    title: "Better Living",
    description: "เพื่อคุณภาพชีวิตที่ดีขึ้น",
    icon: (
      <>
        <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
        <path d="M3 12h5l2-4 3 8 2-4h6" />
      </>
    ),
  },
  {
    title: "Quality & Safety",
    description: "ใส่ใจคุณภาพและความปลอดภัย",
    icon: (
      <>
        <circle cx="12" cy="10" r="7" />
        <path d="m9 10 2 2 4-4M7 15l-2 7 7-3 7 3-2-7" />
      </>
    ),
  },
];

export default function BrandValues() {
  return (
    <section
      aria-label="หลักการพัฒนานวัตกรรมของ NeuroLink"
      className="border-b border-outline bg-page"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-8 px-5 py-10 sm:px-8 lg:grid-cols-4 lg:px-10 lg:py-14">
        {values.map(({ title, description, icon }) => (
          <div
            key={title}
            className="group flex flex-col items-center text-center"
          >
            <div className="flex size-14 items-center justify-center rounded-full bg-[#E7F1EA] text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white lg:size-16">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-7"
                aria-hidden="true"
              >
                {icon}
              </svg>
            </div>

            <h2 className="mt-4 text-body font-semibold text-brand lg:text-lead">
              {title}
            </h2>

            <p className="mt-1 text-caption leading-relaxed text-muted">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
