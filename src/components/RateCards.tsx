import { rateCards, type RateCard } from "@/lib/rates";

function RateSheet({ card }: { card: RateCard }) {
  return (
    <article className="overflow-hidden rounded-xl border border-[#e6d5b4] bg-[#fffaf4] shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-space-xl bg-[#3c1418] p-space-xl text-[#f8f1e4] lg:col-span-4 lg:p-space-2xl">
          <div className="space-y-space-md">
            <p className="font-label-caps text-[10px] uppercase tracking-[0.28em] text-[#e4c98a]">Bonafide Makeover</p>
            <h3 className="font-display-xl text-[52px] leading-[0.92] tracking-tight text-[#f8f1e4] sm:text-[64px]">
              <span className="block font-title-editorial text-[28px] italic font-normal text-[#e4c98a] sm:text-[32px]">Rate card</span>
              {card.title}
            </h3>
          </div>
          <p className="font-title-editorial text-[28px] italic text-[#e4c98a]">{card.year}</p>
        </div>

        <div className="flex flex-col gap-space-lg p-space-xl lg:col-span-8 lg:p-space-2xl">
          {card.comingSoon ? (
            <div className="flex min-h-[220px] flex-col justify-center gap-space-sm">
              <p className="font-label-caps text-[10px] uppercase tracking-[0.28em] text-[#8a6232]">The bridal list</p>
              <p className="font-title-editorial text-[42px] italic leading-none text-[#6f1d2a] sm:text-[52px]">Coming soon</p>
              <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
                White wedding and traditional ceremony prices are being set. Ask the studio and we will share the card with you.
              </p>
            </div>
          ) : (
          <ul className="flex flex-col">
            {card.rates.map((rate) => (
              <li
                key={rate.name}
                className="flex items-end justify-between gap-space-md border-b border-[#e6d5b4] py-space-md first:pt-0"
              >
                <div className="min-w-0">
                  <p className="font-headline-sm text-headline-sm text-on-surface">{rate.name}</p>
                  {rate.detail ? (
                    <p className="mt-1 font-body-sm text-[13px] text-on-surface-variant">{rate.detail}</p>
                  ) : null}
                </div>
                <p className="shrink-0 font-display-xl text-[28px] leading-none text-[#6f1d2a] sm:text-[34px]">{rate.price}</p>
              </li>
            ))}
          </ul>
          )}

          {card.includes ? <p className="max-w-xl font-body-md text-body-md text-on-surface-variant">{card.includes}</p> : null}

          {card.notes && card.notesTitle ? (
          <div className="rounded-xl border border-[#e6d5b4]/80 bg-white px-space-md py-space-md sm:px-space-lg">
            <p className="font-label-caps text-[10px] uppercase tracking-[0.22em] text-[#8a6232]">{card.notesTitle}</p>
            <ul className="mt-space-sm space-y-space-sm">
              {card.notes.map((note) => (
                <li key={note} className="flex gap-space-sm font-body-sm text-[14px] leading-6 text-on-surface">
                  <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-[#c4a574]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
          ) : null}

          <a
            className="inline-flex w-full items-center justify-center rounded-lg bg-[#3c1418] px-space-xl py-space-sm font-label-caps text-label-caps uppercase tracking-wider text-[#f8f1e4] transition-colors hover:bg-[#6f1d2a] sm:w-auto sm:self-start"
            href="#book"
          >
            Book your date
          </a>
        </div>
      </div>
    </article>
  );
}

export function RateCards() {
  if (rateCards.length === 0) return null;

  return (
    <section className="w-full scroll-mt-[7.25rem] px-margin-mobile py-space-3xl lg:px-margin-desktop" id="rates">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-space-xl">
        <div className="max-w-2xl space-y-space-xxs">
          <div className="flex items-center gap-space-xs">
            <span className="h-[1px] w-6 bg-secondary" />
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary">The book</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface lg:text-headline-lg">Rate cards</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Casual prices are listed now. The bridal card is on its way.
          </p>
        </div>
        <div className="flex flex-col gap-space-lg">
          {rateCards.map((card) => (
            <RateSheet key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
