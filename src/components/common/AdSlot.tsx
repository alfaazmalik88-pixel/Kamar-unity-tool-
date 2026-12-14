import React from 'react';

interface AdSlotProps {
  format?: 'horizontal' | 'rectangle' | 'banner';
  className?: string;
  slotId?: string;
}

/**
 * Clean Google AdSense container.
 * Remains completely hidden/collapsed (display: none) with zero empty boxes or mock labels
 * until real Google AdSense scripts load and populate data-ad-status="filled".
 */
export default function AdSlot({
  format = 'horizontal',
  className = '',
  slotId = 'default-ad-slot',
}: AdSlotProps) {
  const adFormat = format === 'rectangle' ? 'rectangle' : 'auto';

  return (
    <div
      className={`adsense-slot-wrapper no-print ${className}`.trim()}
      data-slot-key={slotId}
      aria-hidden="true"
    >
      <ins
        className="adsbygoogle hidden"
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slotId}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
      />
    </div>
  );
}
