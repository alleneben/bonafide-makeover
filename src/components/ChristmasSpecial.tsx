import { christmas } from "@/lib/content";

export function ChristmasSpecial() {
  return (
    <section className="w-full px-margin-mobile lg:px-margin-desktop py-space-3xl" id="christmas">
      <div className="mx-auto max-w-[1360px] overflow-hidden rounded-xl border border-[#e6d5b4] bg-[#fffaf4] shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="order-2 flex flex-col justify-between gap-space-xl bg-[#3c1418] p-space-xl text-[#f8f1e4] lg:order-1 lg:col-span-5 lg:p-space-2xl">
            <div className="space-y-space-md">
              <p className="font-label-caps text-[10px] uppercase tracking-[0.28em] text-[#e4c98a] sm:text-label-caps">
                {christmas.salon}
              </p>
              <h2 className="font-display-xl text-[42px] leading-[1.05] tracking-tight text-[#f8f1e4] sm:text-[56px]">
                <span className="block font-title-editorial text-[28px] italic font-normal text-[#e4c98a] sm:text-[34px]">
                  We&apos;re
                </span>
                open
                <span className="mt-2 block font-title-editorial text-[22px] italic font-normal text-[#f3e6c8] sm:text-[26px]">
                  this Christmas
                </span>
              </h2>
              <p className="max-w-sm font-body-md text-body-md text-[#f3e6c8]/80">
                We&apos;re here to pamper you throughout the festive season. The chair is dressed, the lights are warm, and December dates are open.
              </p>
            </div>

            <div className="space-y-space-sm">
              <p className="font-label-caps text-[10px] uppercase tracking-[0.22em] text-[#e4c98a]">Our working hours</p>
              <div className="space-y-space-xs">
                {christmas.hours.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex items-center justify-between gap-space-md border-t border-[#e4c98a]/25 pt-space-xs"
                  >
                    <span className="font-body-sm text-body-sm text-[#f8f1e4]">{slot.days}</span>
                    <span className="font-label-caps text-[10px] uppercase tracking-wider text-[#e4c98a]">{slot.time}</span>
                  </div>
                ))}
              </div>
              <p className="pt-space-sm font-title-editorial text-[22px] italic text-[#e4c98a]">Merry Christmas</p>
              <p className="font-label-caps text-[10px] uppercase tracking-[0.18em] text-[#f3e6c8]/70">
                From all of us at {christmas.salon}
              </p>
            </div>
          </div>

          <div className="order-1 flex flex-col gap-space-lg p-space-xl lg:order-2 lg:col-span-7 lg:p-space-2xl">
            <div className="flex flex-wrap items-end justify-between gap-space-md">
              <div>
                <p className="font-label-caps text-[10px] uppercase tracking-[0.28em] text-[#8a6232]">
                  Services & products sale
                </p>
                <p className="mt-space-xs font-display-xl text-[72px] leading-none tracking-tight text-[#6f1d2a] sm:text-[96px]">
                  {christmas.discount}
                  <span className="ml-2 align-top font-title-editorial text-[28px] italic text-[#8a6232] sm:text-[36px]">
                    off
                  </span>
                </p>
                <p className="font-label-caps text-[11px] uppercase tracking-[0.22em] text-on-surface">On our services</p>
              </div>
              <p className="rounded-full border border-[#e6d5b4] px-space-md py-space-xs font-label-caps text-[10px] uppercase tracking-[0.18em] text-[#6f1d2a]">
                {christmas.dates}
              </p>
            </div>

            <div className="flex flex-wrap gap-space-xs">
              {christmas.services.map((service) => (
                <span
                  key={service}
                  className="rounded-full bg-[#f6efe4] px-space-md py-space-xs font-label-caps text-[10px] uppercase tracking-widest text-[#3c1418]"
                >
                  {service}
                </span>
              ))}
            </div>

            <div>
              <p className="mb-space-sm font-label-caps text-[10px] uppercase tracking-[0.22em] text-[#8a6232]">
                Special sew-in package
              </p>
              <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-2">
                {christmas.packages.map((offer) => (
                  <div key={offer.title} className="rounded-xl border border-[#e6d5b4] bg-white px-space-md py-space-md">
                    <p className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">{offer.detail}</p>
                    <p className="mt-space-xs font-headline-sm text-headline-sm text-on-surface">{offer.title}</p>
                    <p className="mt-space-xxs font-display-xl text-[32px] leading-none text-[#6f1d2a]">{offer.price}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="font-body-md text-body-md text-on-surface-variant">{christmas.products}.</p>

            <div className="flex flex-col gap-space-sm border-t border-[#e6d5b4] pt-space-md sm:flex-row sm:items-center sm:justify-between">
              <a
                className="inline-flex items-center justify-center rounded-lg bg-[#3c1418] px-space-xl py-space-sm font-label-caps text-label-caps uppercase tracking-wider text-[#f8f1e4] transition-colors hover:bg-[#6f1d2a]"
                href={christmas.phoneHref}
              >
                Call {christmas.phoneDisplay}
              </a>
              <div className="flex flex-wrap gap-space-md font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">
                <a className="hover:text-[#6f1d2a]" href={christmas.instagramUrl} rel="noopener noreferrer" target="_blank">
                  {christmas.instagram}
                </a>
                <a className="hover:text-[#6f1d2a]" href={christmas.tiktokUrl} rel="noopener noreferrer" target="_blank">
                  {christmas.tiktok}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
