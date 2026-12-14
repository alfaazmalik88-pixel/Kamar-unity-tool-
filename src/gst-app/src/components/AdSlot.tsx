import React from 'react';

interface AdSlotProps {
  type: 'top-banner' | 'side-rectangle' | 'in-feed';
  className?: string;
  categoryName?: string;
}

/**
 * Clean Google AdSense container for GST / Vyapar tools.
 * Remains hidden/collapsed until real Google AdSense scripts load and fill the unit.
 */
export const AdSlot: React.FC<AdSlotProps> = ({ type, className = '' }) => {
  const adSlotId =
    type === 'top-banner'
      ? 'gst-top-banner'
      : type === 'side-rectangle'
      ? 'gst-side-rectangle'
      : 'gst-in-feed';

  const adFormat = type === 'side-rectangle' ? 'rectangle' : 'auto';

  return (
    <div
      className={`adsense-slot-wrapper no-print ${className}`.trim()}
      data-slot-key={adSlotId}
      aria-hidden="true"
    >
      <ins
        className="adsbygoogle hidden"
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={adSlotId}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
      />
    </div>
  );
};
