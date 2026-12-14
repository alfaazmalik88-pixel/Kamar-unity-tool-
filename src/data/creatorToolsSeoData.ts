export type CreatorToolRouteId =
  | 'reelsSafeZone'
  | 'ytThumbnail'
  | 'scriptTimer'
  | 'igCaption'
  | 'stylishFont';

export interface CreatorFaqItem {
  question: string;
  answer: string;
}

export interface CreatorToolSeoConfig {
  id: CreatorToolRouteId;
  canonicalPath: string;
  displayPath: string;
  title: string;
  description: string;
  keywords: string;
  h1: string;
  subtitle: string;
  howToSteps: string[];
  faqs: CreatorFaqItem[];
}

export const CREATOR_TOOLS_SEO_DATA: Record<CreatorToolRouteId, CreatorToolSeoConfig> = {
  reelsSafeZone: {
    id: 'reelsSafeZone',
    canonicalPath: '/tools/reels-safe-zone-checker',
    displayPath: 'viralclipai.in/tools/reels-safe-zone-checker',
    title: 'Reels, Shorts & TikTok Safe-Zone Checker (9:16 Overlay) | FastUtility',
    description:
      'Free online Instagram Reels, YouTube Shorts, and TikTok Safe-Zone Checker. Upload a 9:16 image or video frame to preview red UI danger zones, verify text margins, and download a Safe-Zone PNG overlay.',
    keywords:
      'reels safe zone checker, instagram reels safe zone template 2027, youtube shorts safe zone overlay, tiktok safe area checker, 9:16 vertical video safe margins, viralclipai.in creator tools',
    h1: 'Instagram Reels, YouTube Shorts & TikTok Safe-Zone Checker',
    subtitle:
      'Preview exact 9:16 UI overlays for Instagram Reels, YouTube Shorts, and TikTok so your hooks, subtitles, and call-to-action text never get hidden behind buttons or captions.',
    howToSteps: [
      'Upload any 9:16 vertical image (PNG, JPG, WebP) or short MP4/WebM video file directly in your browser.',
      'Switch between Instagram Reels, YouTube Shorts, and TikTok to compare exact UI danger zones.',
      'Check that your captions, logo, and hook text sit cleanly inside the green Safe Area border.',
      'Click "Download Safe-Zone Preview PNG" to save the 1080×1920 guide overlay for your video editor.',
    ],
    faqs: [
      {
        question: 'What are the Instagram Reels safe zone dimensions in pixels (1080×1920)?',
        answer:
          'On a standard 1080×1920 vertical canvas, keep key text and captions at least 220px below the top edge, 420px above the bottom edge (where username, caption, and audio sit), and 140px away from the right-hand Like/Comment/Share icon rail.',
      },
      {
        question: 'How is the YouTube Shorts safe zone different from Instagram Reels?',
        answer:
          'YouTube Shorts places a slightly taller bottom overlay for the channel handle, subscribe button, title, and music ticker (~440px from bottom) and a right action column (~150px wide). Always toggle both platforms before exporting.',
      },
      {
        question: 'Can I upload a video file to check its safe zone?',
        answer:
          'Yes. When you select an MP4, WebM, or MOV video, the tool reads frames locally using the HTML5 video element and lets you scrub to any timestamp to inspect captions on the canvas—nothing is uploaded to any server.',
      },
      {
        question: 'Is my image or video uploaded to a server?',
        answer:
          'No. This Reels Safe-Zone Checker runs 100% client-side in your browser using HTML5 Canvas. Your media never leaves your device.',
      },
    ],
  },
  ytThumbnail: {
    id: 'ytThumbnail',
    canonicalPath: '/tools/youtube-thumbnail-downloader',
    displayPath: 'viralclipai.in/tools/youtube-thumbnail-downloader',
    title: 'YouTube HD Thumbnail Downloader (1280×720 MaxRes & Shorts) | FastUtility',
    description:
      'Download any YouTube video or YouTube Shorts thumbnail in Max Resolution HD (1280×720), Standard (640×480), and High Quality (480×360). Free, instant 1-click JPG downloader with automatic fallback.',
    keywords:
      'youtube thumbnail downloader, download youtube thumbnail hd 1280x720, youtube shorts thumbnail extractor, maxresdefault jpg downloader, youtube cover image saver 2027, viralclipai.in',
    h1: 'YouTube HD Thumbnail Downloader (Video & Shorts)',
    subtitle:
      'Paste any YouTube watch link, youtu.be short link, or /shorts/ URL to preview and download crisp HD thumbnails in one click.',
    howToSteps: [
      'Copy any YouTube video or YouTube Shorts link (watch?v=, youtu.be/, or /shorts/).',
      'Paste the URL into the input box—the 11-character Video ID is extracted automatically.',
      'Preview Max Resolution HD (1280×720), Standard (640×480), and High Quality (480×360) thumbnails.',
      'Click the Download button under any resolution to save the JPG directly to your device.',
    ],
    faqs: [
      {
        question: 'Why is Max Resolution HD (1280×720) unavailable for some older YouTube videos?',
        answer:
          'YouTube only generates maxresdefault.jpg (1280×720) when the original upload is 720p or higher with a high-res custom thumbnail. If YouTube does not serve maxresdefault, our tool detects the placeholder automatically and falls back cleanly to Standard (640×480) or High Quality (480×360).',
      },
      {
        question: 'Does this downloader work with YouTube Shorts URLs?',
        answer:
          'Yes. You can paste standard watch?v= URLs, youtu.be/ share links, /shorts/ URLs, /embed/ links, or even just the raw 11-character YouTube Video ID.',
      },
      {
        question: 'Is downloading YouTube thumbnails legal for creators?',
        answer:
          'Downloading thumbnails is helpful for studying layout design, archiving your own channel assets, or creating mood boards. Always respect copyright and avoid reusing another creator’s thumbnail as your own without permission.',
      },
      {
        question: 'Does this tool use any external API or require login?',
        answer:
          'No login and no external paid API are used. Thumbnail URLs are constructed directly in your browser using YouTube’s public image CDN paths.',
      },
    ],
  },
  scriptTimer: {
    id: 'scriptTimer',
    canonicalPath: '/tools/reels-script-timer',
    displayPath: 'viralclipai.in/tools/reels-script-timer',
    title: 'Reels & Shorts Script Timer — Voiceover Duration Calculator | FastUtility',
    description:
      'Calculate exact voiceover speaking time for Hindi, Hinglish, and English Instagram Reels & YouTube Shorts scripts. Live word count, character count, 110/135/160 WPM speed toggle, and 30s/60s/90s progress bars.',
    keywords:
      'reels script timer 2027, youtube shorts voiceover calculator 2027, script to time calculator hinglish, 60 second reel word count, speaking time calculator 135 wpm, viralclipai.in creator tools 2027',
    h1: 'Reels & Shorts Script Timer (Voiceover Duration Calculator)',
    subtitle:
      'Paste your Hindi, Hinglish, or English script to see exact speaking duration at Slow, Normal, or Fast pace with live 30s, 60s, and 90s progress targets.',
    howToSteps: [
      'Type or paste your Hindi, Hinglish, or English voiceover script into the editor.',
      'Select your delivery pace: Slow (110 WPM), Normal (135 WPM), or Fast/Energetic (160 WPM).',
      'Watch the live 30s Reel, 60s Short, and 90s Reel progress bars to trim or expand your script.',
      'Copy the formatted script along with its duration summary in one click.',
    ],
    faqs: [
      {
        question: 'How many words fit in a 30-second or 60-second Instagram Reel?',
        answer:
          'At a normal conversational pace of 135 words per minute (WPM), a 30-second Reel fits roughly 65–70 words, a 60-second Short fits 130–140 words, and a 90-second Reel fits around 195–205 words.',
      },
      {
        question: 'Which WPM speed should Indian creators pick for Hinglish Reels?',
        answer:
          'For storytelling or educational tutorials, use Normal (135 WPM). For high-retention hooks, tech news, or fast-paced Hinglish Shorts, Fast/Energetic (160 WPM) gives the closest real-world estimate.',
      },
      {
        question: 'Does the word counter accurately count Devanagari Hindi and Roman Hinglish?',
        answer:
          'Yes. The counter uses Unicode-safe whitespace splitting so Hindi Devanagari script, Roman Hinglish, English text, and numbers are all counted accurately.',
      },
      {
        question: 'Is my video script saved anywhere online?',
        answer:
          'No. Everything runs locally inside your browser with zero server calls, keeping your upcoming video ideas and brand scripts completely private.',
      },
    ],
  },
  igCaption: {
    id: 'igCaption',
    canonicalPath: '/tools/instagram-caption-formatter',
    displayPath: 'viralclipai.in/tools/instagram-caption-formatter',
    title: 'Instagram Caption & Bio Line-Break Formatter (Invisible Spacer) | FastUtility',
    description:
      'Fix collapsed Instagram paragraphs instantly. Convert normal line breaks into Instagram-safe invisible spacing characters with live 2,200 caption & 150 bio character counters and 1-click copy.',
    keywords:
      'instagram caption line break formatter 2027, instagram bio line break generator 2027, invisible space for instagram captions, fix instagram paragraph spacing, instagram character counter 2200, viralclipai.in',
    h1: 'Instagram Caption & Bio Line-Break Formatter',
    subtitle:
      'Write clean multi-paragraph captions or bios with normal Enter key breaks and convert them into Instagram-safe invisible spacing so paragraphs never collapse.',
    howToSteps: [
      'Select Caption Mode (2,200 character limit) or Bio Mode (150 character limit).',
      'Type or paste your caption with normal blank lines between paragraphs and hashtags.',
      'Check the live character count, line count, and formatted preview on the right.',
      'Click "Copy Formatted Caption" and paste directly into the Instagram app.',
    ],
    faqs: [
      {
        question: 'Why does Instagram remove my empty lines when I paste a caption?',
        answer:
          'Instagram automatically strips trailing spaces and collapses empty lines between paragraphs. Inserting an invisible Braille blank spacer (U+2800) on empty lines preserves clean vertical spacing without ugly dots or dashes.',
      },
      {
        question: 'What are Instagram’s character limits for Captions and Bios?',
        answer:
          'Instagram allows up to 2,200 characters for post and Reel captions (with truncation around 125 characters before the "more" fold) and strictly 150 characters for your profile bio.',
      },
      {
        question: 'Will invisible line-break characters affect my hashtags or reach?',
        answer:
          'No. The formatter keeps your words, mentions, emojis, and hashtags completely untouched—it only trims accidental trailing spaces and places an invisible blank character on empty separator lines.',
      },
      {
        question: 'Does this formatter work for LinkedIn, Threads, and YouTube descriptions too?',
        answer:
          'Yes. Formatted line breaks paste cleanly into Instagram, Threads, Facebook, and mobile bio fields without collapsing blank paragraphs.',
      },
    ],
  },
  stylishFont: {
    id: 'stylishFont',
    canonicalPath: '/tools/stylish-font-bgmi-name-generator',
    displayPath: 'viralclipai.in/tools/stylish-font-bgmi-name-generator',
    title: 'Instagram & BGMI Stylish Font Generator (30 Fonts & Bio Styles) | FastUtility',
    description:
      'Generate 30 stylish Unicode fonts for Instagram Bio, Reels captions, BGMI & Free Fire with 1-tap Instagram aesthetic styles and BGMI Pro Name Frames. 100% free browser tool.',
    keywords:
      'instagram stylish font generator 2027, bgmi name generator 2027, instagram bio font style 2027, 30 unicode fonts copy paste, small caps instagram bio, bgmi pro name symbols 2027, aesthetic instagram bio styles 2027, viralclipai.in',
    h1: 'Instagram & BGMI Stylish Font Generator',
    subtitle:
      'Convert any Instagram bio, username, or BGMI gaming tag into 30 clean Unicode fonts with 1-tap Instagram Bio styles, BGMI Pro Name Frames, and instant 1-tap Copy.',
    howToSteps: [
      'Type your Instagram bio text, username, or BGMI gaming tag in the input box.',
      'Optional: tap any 1-tap Instagram Bio Style or BGMI Pro Name Frame chip above the font cards to wrap all 30 fonts instantly.',
      'Tap the Copy button on any of the 30 Unicode font cards and paste directly into Instagram Bio, Reels, BGMI, Free Fire, or WhatsApp.',
    ],
    faqs: [
      {
        question: 'How many stylish Unicode fonts and styles are included?',
        answer:
          'You get 30 distinct, universally supported Unicode fonts—including Small Caps, Bold Serif, Bold Sans, Cursive, Light Calligraphy, Gothic, Double-Struck, Dark Bubble, Square Box, Tiny Superscript, Underlined, Greek Pro, and more—plus 10 Instagram Bio aesthetic styles and 8 BGMI Pro Name Frames.',
      },
      {
        question: 'Which stylish font and style works best for an Instagram Bio?',
        answer:
          'Small Caps (ᴛʜᴇ ᴋɪɴɢ), Light Calligraphy, and Tiny Superscript paired with 1-tap Instagram styles like ✨ Name ✨, ♡ Name ♡, or ˗ˏˋ Name ˎˊ˗ look crisp and clean on both Android and iPhone Instagram profiles.',
      },
      {
        question: 'Will the BGMI Pro Name Frames work inside BGMI and Free Fire?',
        answer:
          'Yes. All BGMI frame symbols (么『Name』么, ꧁༒☬Name☬༒꧂, 乡Name乡, ツName亗, ⚡乂Name乂⚡, 亗Name亗, 〆Name〆, ༄ᶦᶰᵈ᭄Name࿐) use standard Unicode symbols accepted in BGMI, PUBG Mobile, and Free Fire rename cards.',
      },
      {
        question: 'Do I need to install any font app on my phone?',
        answer:
          'No app download is required. Every style is generated directly in your browser using standard Unicode characters that you can copy and paste into Instagram, BGMI, or WhatsApp in 1 tap.',
      },
    ],
  },
};
