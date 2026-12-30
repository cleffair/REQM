import { Link } from 'react-router-dom';
import { FOOTER_LEGAL_LINKS, FOOTER_NAV_GROUPS } from '../../data/navigation';
import { ORGANIZATION, getCopyrightLine } from '../../data/organization';
import { Container } from '../common/Container';
import { SocialLinks } from '../common/SocialLinks';

export function Footer() {
  return (
    <footer className="relative bg-[#080609] hairline-t">
      {/* Subtle metallic top highlight line */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D71936]/45 via-50% to-transparent opacity-80"
      />

      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <Link
              to="/"
              className="inline-flex w-fit items-center gap-3"
              aria-label={`${ORGANIZATION.fullName} — Home`}
            >
              <img
                src={ORGANIZATION.logoPath}
                alt={`${ORGANIZATION.fullName} logo`}
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-bold tracking-[0.16em] text-[#F2F0F5]">
                  {ORGANIZATION.shortName}
                </span>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A5A0AB]">
                  {ORGANIZATION.fullName}
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#A5A0AB]">
              {ORGANIZATION.description}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <span className="h-[1px] w-6 bg-[#FF2A45]" aria-hidden="true" />
              <span className="font-display text-[11px] uppercase tracking-[0.24em] text-[#D9D9E0]/75">
                Primary Title — {ORGANIZATION.primaryGame}
              </span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-10 sm:grid-cols-4">
            {FOOTER_NAV_GROUPS.map((group) => (
              <div key={group.heading} className="flex flex-col gap-4">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F2F0F5]">
                  {group.heading}
                </h3>
                <ul className="flex flex-col gap-3">
                  {group.links.map((item) => (
                    <li key={item.label}>
                      {item.to ? (
                        <Link
                          to={item.to}
                          className="text-sm text-[#A5A0AB] transition-colors duration-200 hover:text-[#F2F0F5]"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className="text-sm text-[#6F6A77]">{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Community / Socials */}
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F2F0F5]">
                Community
              </h3>
              <SocialLinks />
            </div>

            {/* Legal */}
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F2F0F5]">
                Legal
              </h3>
              <ul className="flex flex-col gap-3">
                {FOOTER_LEGAL_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.to ? (
                      <Link
                        to={item.to}
                        className="text-sm text-[#A5A0AB] transition-colors duration-200 hover:text-[#F2F0F5]"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        className="inline-flex flex-col text-sm text-[#6F6A77]"
                        title={item.statusNote}
                      >
                        <span>{item.label}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-6 hairline-t flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#6F6A77]">{getCopyrightLine()}</p>
          <p className="font-display text-[11px] uppercase tracking-[0.22em] text-[#6F6A77]">
            {ORGANIZATION.tagline}
          </p>
        </div>
      </Container>
    </footer>
  );
}

