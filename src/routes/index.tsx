import { createFileRoute, Link } from "@tanstack/react-router";
import bride from "assets/customers/bride.avif";
import clonmany from "assets/customers/clonmany.avif";
import country from "assets/customers/country-fit.avif";
import disney from "assets/customers/disney.avif";
import keren from "assets/customers/keren-hen.avif";
import shamrock from "assets/shamrock.avif";
import tshirt from "assets/t-shirt.avif";
import { Figure } from "components/figure";
import { PageLink } from "components/page-link";
import { cards } from "content/card-array";
import { useRef } from "react";
import { shuffle } from "utils/shuffle";

const customers = [
  {
    img: bride,
    alt: "Bride in white on steps",
    caption: "The bride and her tribe",
    span: "col-span-2",
  },
  {
    img: keren,
    alt: "Hen tops with cocktail glasses",
    caption: "Disney hen night, all in matching tops",
    span: "row-span-2",
  },
  {
    img: country,
    alt: "Country fit dancers",
    caption: "The Country Fit dancers in their club tops",
    span: "",
  },
  {
    img: clonmany,
    alt: "Clonmany green and red tops",
    caption: "Clonmany, kitted out in green and red",
    span: "col-span-2",
  },
  {
    img: disney,
    alt: "Hen do with disney character",
    caption: "A Disney-themed hen",
    span: "",
  },
];

const tickerWords = [
  "Workwear",
  "Hens",
  "Stags",
  "Clubs",
  "Grads",
  "Fitness",
  "Totes",
  "Teddies",
];

const heroFigureNumber = 1;
const firstCardFigureNumber = heroFigureNumber + 1;
const posterFigureNumber = firstCardFigureNumber + cards.length;
const firstCustomerFigureNumber = posterFigureNumber + 1;

export const Route = createFileRoute("/")({
  component: HomeRoute,
  loader: () => shuffle(cards),
  // A cached order would show first and then visibly reshuffle on return visits.
  gcTime: 0,
});

const TickerGroup = ({ hidden = false }: { hidden?: boolean }) => (
  <ul className="ticker-group" aria-hidden={hidden || undefined}>
    {tickerWords.map((word) => (
      <li key={word}>
        {word}
        <img src={tshirt} alt="" className="size-5 self-center" />
      </li>
    ))}
  </ul>
);

function HomeRoute() {
  const shuffledCards = Route.useLoaderData();
  const galleryRef = useRef<HTMLDivElement>(null);
  const scrollGallery = (direction: 1 | -1) => {
    const gallery = galleryRef.current!;
    gallery.scrollBy({
      left: direction * gallery.firstElementChild!.clientWidth,
    });
  };

  return (
    <main>
      <div className="sheet mt-4">
        <section className="grid justify-items-center gap-4 py-4 lg:grid-cols-2 lg:items-center lg:gap-x-8">
          <div className="text-center lg:justify-self-start lg:text-left">
            <h1 className="poster-line hyphens-none group">
              No minimum
              <br /> order
              <span className="group-hover:hidden">.</span>
              <span className="group-hover:inline hidden">!</span>
            </h1>
            <p className="mb-2 text-xl">
              Custom garment printing, poster print &amp; logo design.
            </p>
            <p className="price-line mb-0">
              <mark className="bg-transparent bg-linear-to-t from-fluoro-pink from-50% to-transparent to-50% text-ink box-decoration-clone">
                T-shirts from €20 · Hoodies from €35
              </mark>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:order-last lg:col-span-2">
            <Link to="/contact" className="button">
              Get a quote →
            </Link>
            <PageLink to="/prints">See the prints</PageLink>
          </div>

          <Figure
            n={heroFigureNumber}
            label="Mr. Savage himself"
            className="lg:order-first lg:justify-self-end"
          >
            <div className="frame shadow-hard relative bg-cobalt px-8 pt-4">
              <span
                aria-hidden="true"
                className="barcode absolute inset-y-0 -left-8 hidden w-4 opacity-40 sm:block"
              />
              <img
                src="/self-portrait.png"
                alt="Self portrait"
                fetchPriority="high"
                className="size-64 select-none object-contain hover:-scale-x-100 active:-scale-x-100 sm:size-80"
              />
            </div>
          </Figure>
        </section>
      </div>

      <div className="ticker mt-8" aria-label="Who we print for">
        <div className="ticker-track">
          <TickerGroup />
          <TickerGroup hidden />
        </div>
      </div>

      <section className="mt-16 grid lg:grid-cols-2">
        <div className="group flex flex-col justify-center px-4 py-6 md:px-8">
          <article className="frame shadow-hard w-11/12 max-w-md -rotate-2 self-start bg-paper p-4 transition-transform duration-300 group-has-hover:-translate-x-2 group-has-active:-translate-x-2 group-has-hover:-translate-y-4 group-has-active:-translate-y-4 group-has-hover:-rotate-3 group-has-active:-rotate-3">
            <h2 className="text-2xl">From sketch to sleeve</h2>
            <p>
              Over 10 years of design and printing. We draw the logo, make a
              sample and print it whichever way suits best.
            </p>
            <PageLink to="/about">How we print</PageLink>
          </article>
          <article className="frame shadow-hard relative -mt-2 w-11/12 max-w-md rotate-1 self-end bg-cobalt p-4 text-paper transition-transform duration-300 group-has-hover:translate-x-2 group-has-active:translate-x-2 group-has-hover:rotate-2 group-has-active:rotate-2">
            <img
              src={shamrock}
              alt=""
              aria-hidden="true"
              className="shamrock absolute -top-8 right-4 size-24"
            />
            <h2 className="pr-16 text-2xl">Irish owned</h2>
            <p>
              Support local and skip the mega marketplaces. Tabhair aire duit
              féin (look after yourself).
            </p>
            <PageLink to="/about">About us</PageLink>
          </article>
          <article className="frame shadow-hard relative -mt-4 w-11/12 max-w-md -rotate-1 self-center bg-fluoro-pink p-4 transition-transform duration-300 group-has-hover:translate-y-6 group-has-active:translate-y-6 group-has-hover:-rotate-2 group-has-active:-rotate-2">
            <h2 className="text-2xl">Ready when you need it</h2>
            {/* TODO(owner): confirm the number of working days with the owner, then restore the "Fast turnaround" heading with that number. Do not invent one. */}
            <p>
              Tell us the date — a hen, a match, a graduation — and we&apos;ll
              work back from it.
            </p>
            <PageLink to="/about">FAQs</PageLink>
          </article>
        </div>

        <div className="flex min-w-0 flex-col justify-center gap-4 pt-10 pb-6 lg:pt-6">
          <div
            ref={galleryRef}
            role="region"
            aria-label="Product gallery"
            className="flex snap-x scroll-px-4 scrollbar-none gap-4 overflow-x-auto scroll-smooth px-4 md:scroll-px-8 md:px-8"
          >
            {shuffledCards.map(({ img, label }, index) => (
              <Figure
                key={label}
                n={firstCardFigureNumber + index}
                label={label}
                className="w-3/4 shrink-0 snap-start sm:w-4/9 *:last:text-ink"
              >
                <img
                  src={img}
                  alt={label}
                  width={720}
                  height={720}
                  loading="lazy"
                  className="frame aspect-3/4 w-full object-cover lg:max-xl:aspect-2/3"
                />
              </Figure>
            ))}
            <Figure
              n={posterFigureNumber}
              label="Poster prints"
              className="w-3/4 shrink-0 snap-start sm:w-4/9 *:last:text-ink"
            >
              <div className="frame grain flex aspect-3/4 lg:max-xl:aspect-2/3 flex-col justify-between gap-4 bg-fluoro-pink p-4 text-ink">
                <p className="mb-0 font-chango text-2xl leading-tight">
                  “Be Grand Hi!”
                </p>
                <p className="mb-0 font-chango text-2xl leading-tight">
                  “That&apos;s a Holy Tarra”
                </p>
              </div>
            </Figure>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 md:px-8">
            <h2 className="poster-line mb-0 text-4xl">What we can do</h2>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous products"
                className="button button-paper"
                onClick={() => scrollGallery(-1)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="More products"
                className="button button-paper"
                onClick={() => scrollGallery(1)}
              >
                →
              </button>
              <PageLink to="/prints">View more</PageLink>
            </div>
          </div>
        </div>
      </section>

      <div className="sheet">
        <section className="frame shadow-hard mt-16 grid gap-8 bg-cobalt p-8 text-paper lg:grid-cols-2 lg:items-center">
          <p className="poster-line mb-0">
            One hoodie
            <br />
            or a hundred
          </p>
          <div>
            <p className="price-line mb-2">T-shirts from €20–25</p>
            <p className="price-line mb-4">Jumpers &amp; hoodies from €35</p>
            <p>
              Rough starting prices, with no minimum order. Tell us what you
              need and we&apos;ll work out the rest.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/contact" className="button">
                Contact us →
              </Link>
              <a
                href="https://wa.me/353872105305"
                target="_blank"
                rel="noreferrer"
                className="page-link"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="mb-8">Some of our happy customers</h2>
          <div className="grid grid-flow-dense auto-rows-48 grid-cols-2 gap-4 lg:auto-rows-72 lg:grid-cols-4">
            {customers.map(({ img, alt, caption, span }, index) => (
              <Figure
                key={alt}
                n={firstCustomerFigureNumber + index}
                label={caption}
                italic
                className={span}
              >
                <img
                  src={img}
                  alt={alt}
                  loading="lazy"
                  className="frame min-h-0 w-full flex-1 object-cover"
                />
              </Figure>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
