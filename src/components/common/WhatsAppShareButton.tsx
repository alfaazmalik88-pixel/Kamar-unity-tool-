import React, { useEffect, useState } from 'react';

interface WhatsAppShareButtonProps {
  variant?: 'button' | 'banner';
  label?: string;
  fullWidth?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

const CANONICAL_ORIGIN = 'https://viralclipai.in';

const getCurrentToolUrlAndTitle = (): { url: string; toolName: string } => {
  if (typeof window === 'undefined') {
    return { url: `${CANONICAL_ORIGIN}/`, toolName: '' };
  }

  let url = '';
  const canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const canonicalHref = canonicalEl?.getAttribute('href')?.trim();
  if (canonicalHref && /^https?:\/\//i.test(canonicalHref)) {
    url = canonicalHref;
  } else if (window.location.pathname && window.location.pathname !== '/') {
    url = `${CANONICAL_ORIGIN}${window.location.pathname}`;
  } else {
    url = window.location.href || `${CANONICAL_ORIGIN}/`;
  }

  const isHome = url === `${CANONICAL_ORIGIN}/` || url === CANONICAL_ORIGIN;
  const rawTitle = (document.title || '').trim();
  const toolName = !isHome
    ? rawTitle.replace(/\s*\|\s*FastUtility.*$/i, '').trim()
    : '';

  return { url, toolName };
};

const buildWhatsAppShareUrl = (currentUrl: string, toolName = ''): string => {
  const safeUrl = currentUrl || `${CANONICAL_ORIGIN}/`;
  const message = toolName
    ? `Yeh free tool try karo — *${toolName}*: ${safeUrl}`
    : `Maine is website se 1 minute mein apna kaam kar liya (bilkul free preview & clean PDF)! Tum bhi try karo: ${safeUrl}`;
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
};

const getLatestShareUrl = (): string => {
  const { url, toolName } = getCurrentToolUrlAndTitle();
  return buildWhatsAppShareUrl(url, toolName);
};

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.02c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.13.08.73-.16 1.41z" />
    </svg>
  );
}

export default function WhatsAppShareButton({
  variant = 'button',
  label = 'Share on WhatsApp',
  fullWidth = false,
  size = 'md',
  className = '',
}: WhatsAppShareButtonProps) {
  const [shareUrl, setShareUrl] = useState<string>(() => getLatestShareUrl());

  useEffect(() => {
    const syncUrl = () => {
      setShareUrl(getLatestShareUrl());
    };
    syncUrl();
    window.addEventListener('fastutility:routechange', syncUrl);
    window.addEventListener('popstate', syncUrl);
    window.addEventListener('hashchange', syncUrl);
    return () => {
      window.removeEventListener('fastutility:routechange', syncUrl);
      window.removeEventListener('popstate', syncUrl);
      window.removeEventListener('hashchange', syncUrl);
    };
  }, []);

  const handlePrepareUrl = (
    e:
      | React.MouseEvent<HTMLAnchorElement>
      | React.TouchEvent<HTMLAnchorElement>
      | React.FocusEvent<HTMLAnchorElement>
  ) => {
    const freshUrl = getLatestShareUrl();
    e.currentTarget.href = freshUrl;
    setShareUrl(freshUrl);
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs rounded-lg gap-1.5'
      : 'px-4 py-2.5 text-xs sm:text-sm rounded-xl gap-2';

  const buttonElement = (
    <a
      href={shareUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handlePrepareUrl}
      onMouseEnter={handlePrepareUrl}
      onTouchStart={handlePrepareUrl}
      onFocus={handlePrepareUrl}
      className={`inline-flex items-center justify-center font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] active:bg-[#1AA851] shadow-sm transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap no-underline ${sizeClasses} ${
        fullWidth ? 'w-full' : ''
      } ${variant === 'button' ? className : ''}`}
      aria-label={label}
    >
      <WhatsAppIcon className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-4 h-4 sm:w-5 sm:h-5 shrink-0'} />
      <span>{label}</span>
    </a>
  );

  if (variant === 'banner') {
    return (
      <div
        className={`no-print rounded-xl bg-white border border-emerald-200/90 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3.5 shadow-2xs ${className}`}
      >
        <div className="text-center sm:text-left space-y-0.5">
          <div className="text-sm font-extrabold text-slate-900">
            Kaam aasan laga? Doston ke saath share karein!
          </div>
          <p className="text-xs text-slate-600">
            Is free tool ka direct link WhatsApp par 1 click me bhejein.
          </p>
        </div>
        <div className="w-full sm:w-auto shrink-0">
          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handlePrepareUrl}
            onMouseEnter={handlePrepareUrl}
            onTouchStart={handlePrepareUrl}
            onFocus={handlePrepareUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#1EBE5D] active:bg-[#1AA851] shadow-sm transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap no-underline"
            aria-label={label}
          >
            <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span>{label}</span>
          </a>
        </div>
      </div>
    );
  }

  return buttonElement;
}
