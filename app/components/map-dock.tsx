type MapDockProps = {
  businessName: string;
  address: string;
  googleMapsLink: string;
  labels: {
    ariaLabel: string;
    title: string;
    description: string;
    getDirections: string;
    iframeTitle: string;
  };
};

export function MapDock({ businessName, address, googleMapsLink, labels }: MapDockProps) {
  return (
    <section aria-label={labels.ariaLabel} className="mx-auto max-w-7xl px-4 pt-8 pb-20 md:px-6 md:pt-14 md:pb-24">
      <div className="grid items-center gap-8 rounded-[2rem] border border-[#e2e0d7] bg-gradient-to-br from-[#f6f6f2] via-[#f4f3ef] to-[#efeee8] p-6 shadow-[0_24px_55px_rgba(14,36,72,0.12)] md:grid-cols-2 md:gap-10 md:p-10">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#a27c2d] uppercase">Location</p>
          <h3 className="text-balance text-3xl leading-tight font-semibold text-[#0e2448] md:text-5xl">{labels.title}</h3>
          <p className="mt-4 max-w-xl text-lg text-[#4f555f]">{labels.description}</p>

          <div className="mt-6 rounded-2xl border border-[#e5e2d8] bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold text-[#0e2448]">{businessName}</p>
            <p className="mt-1 text-sm text-[#5e6674]">{address}</p>
            <a
              href={googleMapsLink}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex rounded-full bg-[#0e2448] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#152f5a]"
            >
              {labels.getDirections}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#e0ddd3] bg-white shadow-[0_22px_48px_rgba(14,36,72,0.18)]">
          <iframe
            title={labels.iframeTitle}
            src="https://maps.google.com/maps?q=Jl.%20Duri%20Kosambi%20Raya%20No.111,%20Cengkareng,%20Jakarta%20Barat%2011750&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
