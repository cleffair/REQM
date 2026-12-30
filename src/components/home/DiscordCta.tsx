import { MessageSquare } from 'lucide-react';
import { ORGANIZATION } from '../../data/organization';
import { Button } from '../common/Button';

interface DiscordCtaProps {
  label: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Discord community CTA wired to the centralized organization configuration.
 * When no invite URL is available, it renders a clear disabled state instead
 * of an invented destination.
 */
export function DiscordCta({ label, size = 'lg', className = '' }: DiscordCtaProps) {
  const discordUrl = ORGANIZATION.discordInviteUrl;

  if (discordUrl) {
    return (
      <Button
        href={discordUrl}
        external
        variant="neon"
        size={size}
        className={className}
        icon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
        iconPosition="left"
      >
        {label}
      </Button>
    );
  }

  return (
    <Button
      variant="neon"
      size={size}
      disabled
      className={className}
      title="Discord invite URL is not configured yet in src/data/organization.ts"
      ariaLabel={`${label} \u2014 Discord invite link is not available yet`}
      icon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
      iconPosition="left"
    >
      {label}
      <span className="ml-1 border border-white/20 px-1.5 py-0.5 text-[9px] tracking-[0.18em] text-[#D9D9E0]/80">
        Soon
      </span>
    </Button>
  );
}
