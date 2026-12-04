import { Link } from "@tanstack/react-router";
import stamp from "assets/deartha-i-muineachan.avif";
import { FacebookIcon } from "components/Icons/Facebook";
import { InstagramIcon } from "components/Icons/Instagram";
import { LinkedInIcon } from "components/Icons/LinkedIn";
import { irishDate } from "utils/irish-date";

const item = "mb-2 block w-fit text-paper no-underline hover:underline";

const heading = "mb-4 text-fluoro-pink";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/thatssavage",
    Icon: FacebookIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/thatssavage.print",
    Icon: InstagramIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/declan-savage-a972b424",
    Icon: LinkedInIcon,
  },
];

export const Footer = () => (
  <footer className="mt-16 overflow-hidden bg-ink text-paper">
    <div className="sheet py-8">
      <div className="flex flex-wrap items-start gap-x-16 gap-y-8">
        <section>
          <h3 className={heading}>Printed in Monaghan</h3>
          <a href="tel:+353872105305" className={item}>
            Call: +353 87 210 5305
          </a>
          <a href="mailto:declansavo@hotmail.com" className={item}>
            Email: declansavo@hotmail.com
          </a>
          <a
            href="https://wa.me/353872105305"
            className={item}
            target="_blank"
            rel="noreferrer"
          >
            Text: WhatsApp
          </a>
          <ul className="mt-2 mb-0 -ml-2 flex list-none gap-2 p-0">
            {socials.map(({ name, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="flex size-10 items-center justify-center text-paper hover:text-fluoro-pink"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className={heading}>Notices</h3>
          <p className="my-2">
            Created by{" "}
            <a
              href="https://www.linkedin.com/in/liam-savage-72b532101"
              target="_blank"
              rel="noreferrer"
              className="no-underline hover:underline"
            >
              Liam
            </a>
            {" & "}
            <a
              href="https://www.michaelsavage.ie"
              target="_blank"
              rel="noreferrer"
              className="no-underline hover:underline"
            >
              Michael
            </a>
            {" & "}
            <a
              href="https://www.meganmoylan.com"
              target="_blank"
              rel="noreferrer"
              className="no-underline hover:underline"
            >
              Megan
            </a>
          </p>
          <a
            href="https://www.instagram.com/the_jiving_strongman/?hl=en"
            target="_blank"
            rel="noreferrer"
            className="my-2 block no-underline hover:underline"
          >
            Loved by Declan
          </a>
          <Link
            to="/terms-and-conditions"
            className="my-2 block text-paper no-underline hover:underline"
          >
            Terms & Conditions
            {` · ${irishDate().year}`}
          </Link>
        </section>

        <img
          src={stamp}
          alt="Deartha i Muineachán (designed in Monaghan)"
          loading="lazy"
          className="stamp-spin mx-auto size-32 sm:mr-0 sm:size-40"
        />
      </div>
      <p className="mt-8 mb-0 text-center text-xl italic">
        That&apos;s showbiz baby!
      </p>
    </div>
    <div className="footer-wordmark-crop" aria-hidden="true">
      <p className="footer-wordmark mb-0 text-center">SAVAGE</p>
    </div>
  </footer>
);
