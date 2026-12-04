import { Link, useLocation } from "@tanstack/react-router";
import type { CSSProperties } from "react";

const contents = [
  { name: "Home", link: "/" },
  { name: "Prints", link: "/prints" },
  { name: "About", link: "/about" },
  { name: "Contact", link: "/contact" },
] as const;

const logoText = "That's Savage";

const stripe = [
  "bg-fluoro-pink",
  "bg-lemon-yellow",
  "bg-cobalt",
  "bg-lime-green",
  "bg-ink",
];

export const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <header>
      <div aria-hidden="true" className="grid h-2 grid-cols-5">
        {stripe.map((colour) => (
          <span key={colour} className={colour} />
        ))}
      </div>
      <div className="sheet grid justify-items-center gap-4 pt-4 xs:py-4 lg:flex lg:items-center lg:justify-between xl:grid xl:grid-cols-3">
        <Link
          to="/"
          aria-label={logoText}
          className="letter-pop misprint-small font-chango text-2xl text-ink uppercase no-underline xl:justify-self-start"
        >
          {Array.from(logoText, (letter, index) => (
            <span
              key={index}
              aria-hidden="true"
              style={{ "--letter": index } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </Link>
        <nav aria-label="Contents">
          <ul className="m-0 flex list-none flex-wrap justify-center gap-2 p-0">
            {contents.map(({ name, link }) => (
              <li key={link}>
                <Link
                  to={link}
                  aria-current={pathname === link ? "page" : undefined}
                  className="label flex min-h-10 items-center border-2 border-ink px-2 xs:px-4 text-ink no-underline hover:bg-ink hover:text-paper aria-[current=page]:bg-ink aria-[current=page]:text-paper"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="https://wa.me/353872105305"
          target="_blank"
          rel="noreferrer"
          className="label flex min-h-12 items-center border-ink px-6 text-ink underline hover:bg-ink hover:text-paper lg:border-2 lg:bg-lemon-yellow lg:no-underline xl:justify-self-end"
        >
          WhatsApp us
        </a>
      </div>
    </header>
  );
};
