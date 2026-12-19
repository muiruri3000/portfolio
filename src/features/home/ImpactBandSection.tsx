const verifiedMetrics = [
  {
    value: "3",
    label: "Production Systems",
    detail: "RentFlow · CleaHub · Ruiru Titans",
  },
  {
    value: "+35%",
    label: "Timely Rent Collection",
    detail: "RentFlow automated SMS & receipting",
  },
  {
    value: ">70%",
    label: "Admin Overhead Reduced",
    detail: "API-driven M-Pesa / KCB reconciliation",
  },
  {
    value: "5",
    label: "Industry Certifications",
    detail: "AWS SAA · CCP · LFS158 · BeSA · HCNA",
  },
];

export function ImpactBandSection() {
  return (
    <section
      id="stats"
      aria-label="Verified engineering impact"
      className="relative overflow-hidden bg-[#0078ff] py-24 text-white"
    >
      <img
        src="/images/projects/ruirutitans-architecture.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0078ff]/80"
      />

      <div className="container relative z-10">
        <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {verifiedMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-sans text-[44px] font-bold leading-none text-white sm:text-[48px]">
                {metric.value}
              </p>
              <p className="font-display text-[16px] font-bold text-white/90">
                {metric.label}
              </p>
              <p className="text-xs text-white/75">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
