import { ArrowUpRight } from 'lucide-react';
import { ORGANIZATION } from '../../data/organization';

interface SocialLinksProps {
  className?: string;
  showStatusHint?: boolean;
}

/**
 * Renders organization social links from the centralized config.
 * When a URL is `null`, the entry renders as a non-broken disabled label
 * indicating it is not yet configured — never an invented link.
 */
export function SocialLinks({ className = '', showStatusHint = true }: SocialLinksProps) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {ORGANIZATION.socials.map((social) => {
        if (social.url) {
          return (
            <li key={social.id}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-[#A5A0AB] transition-colors duration-200 hover:text-[#F2F0F5]"
              >
                <span>{social.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D71936] group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        }

        return (
          <li key={social.id}>
            <span
              className="inline-flex items-center gap-2 text-sm text-[#6F6A77]"
              title={`${social.label} URL not configured yet`}
            >
              <span>{social.label}</span>
              {showStatusHint && (
                <span className="text-[10px] font-display uppercase tracking-[0.16em] text-[#6F6A77]/80">
                  Soon
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

