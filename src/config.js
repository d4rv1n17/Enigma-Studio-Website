// =========================================================
// Site configuration — the only file you need to edit for
// links, YouTube and Steam. (Plain script: works even when
// the site is opened straight from disk.)
// =========================================================

window.ENIGMA_CONFIG = {
  steamUrl: '', // Steam store page of Veil of Fear. Empty = button shows "Coming soon".

  youtube: {
    channelUrl: 'https://www.youtube.com/@enigmastudiomd',
    // Playlist with Veil of Fear videos only.
    playlistId: 'PLCvffitjV9S6at15Yieo6BuvdwiDLa8g9',
    // The newest video of the playlist is found automatically: its real YouTube
    // preview picture, title and date are shown, and that video plays on click.
    // Without a key this uses the playlist's public feed (via the free rss2json service).
    // Optional YouTube Data API v3 key (restrict it to your domain) makes it fully reliable.
    apiKey: '',
    // Optional: always show one specific video (its ID is the part after "v=" in the YouTube link).
    // Empty = the playlist decides (see above).
    videoId: '',
  },

  // Optional: your own video file instead of YouTube. It plays in the site's own player,
  // everywhere, even when the site is opened straight from a folder. Example:
  // trailer: { src: 'assets/video/trailer.mp4', poster: 'assets/art/corridor-1280.webp', title: 'Veil of Fear — Trailer' },
  trailer: { src: '', poster: '', title: '' },

  // Social links: shown on the contact page and in every footer, in this order.
  social: [
    { name: 'YouTube',   handle: '@enigmastudiomd',  url: 'https://www.youtube.com/@enigmastudiomd',   icon: 'assets/brand/youtube.svg' },
    { name: 'Instagram', handle: '@enigmastudio.md', url: 'https://www.instagram.com/enigmastudio.md/', icon: 'assets/brand/instagram.svg' },
    { name: 'TikTok',    handle: '@enigmastudiomd',  url: 'https://www.tiktok.com/@enigmastudiomd',    icon: 'assets/brand/tiktok.svg' },
    { name: 'GitHub',    handle: 'd4rv1n17',         url: 'https://github.com/d4rv1n17',               icon: 'assets/brand/github.svg' },
    // Empty url = the channel is not open yet: shown as "Coming soon" on the home and contact pages, hidden in footers.
    { name: 'Telegram',  handle: '',                 url: '',                                           icon: 'assets/brand/telegram.svg' },
    { name: 'Discord',   handle: '',                 url: '',                                           icon: 'assets/brand/discord.svg' },
  ],

  // Studio GitHub (the code of all our apps is there)
  githubUrl: 'https://github.com/d4rv1n17',

  // "Support us" buttons (home, contact, footer) lead here.
  supportUrl: 'https://dalink.to/enigma_studio_md',
  // Wall of thanks (thanks.html, and the latest names on the home and contact pages).
  // Add a name at the end after someone donates and asks to be named. Example: ['Alex', 'Maria'].
  supporters: [],
  // Starting prices on the Services page
  servicePrices: { web: '$50', app: '$150', game: '$300', server: '$25' },

  // News by e-mail ("Subscribe" forms on the home page and in every footer).
  // action: the form address from your mailing service, e.g.
  //   Buttondown: 'https://buttondown.com/api/emails/embed-subscribe/YOUR_NAME'  (field 'email')
  //   MailerLite: the "action" URL from the form's HTML embed code, e.g.
  //     'https://assets.mailerlite.com/jsonp/123456/forms/987654321/subscribe'  (sent in the background)
  //     doubleOptIn: false  if the form has double opt-in turned off (changes the success message)
  //   Mailchimp: the form "action" URL from their embed code                   (field 'EMAIL')
  // Empty = the visitor's e-mail app opens with a ready "subscribe me" letter to the studio address.
  newsletter: { action: 'https://assets.mailerlite.com/jsonp/2697071/forms/200795927724688837/subscribe', emailField: 'email' },

  // Visitor statistics: Cloudflare Web Analytics (free, no cookies, no consent banner needed).
  // Cloudflare dashboard -> Analytics & Logs -> Web Analytics -> Add a site -> enigmastudioo.com,
  // then copy the token from the snippet ({"token": "..."}) here. Empty = no statistics.
  analytics: { cloudflareToken: '' },

  email: 'enigmastudio.md@gmail.com',
  // Time zone of the 'Studio time' clock on the contact page.
  studioTimeZone: 'Europe/Chisinau',

  // Last Signal (browser prequel to Veil of Fear, last-signal.html).
  //   playUrl: address of the game (the free demo). Empty = the buttons say "Coming soon".
  //   buyUrl:  itch.io page of the full game (https://<name>.itch.io/last-signal).
  //            Empty = the buy button says "Coming soon". Opens in a new tab.
  //   price:   shown on the page.
  lastSignal: {
    playUrl: 'https://play.enigmastudioo.com/',
    buyUrl: 'https://enigmastudiooo.itch.io/veil-of-fear-last-signal',
    price: '$2.99',
  },

  // Microsoft Store pages of our apps. Every download button on the site opens the app's
  // Store page (buttons with data-store="cube|disk|hub|control"); nothing is downloaded from the site itself.
  store: {
    cube: 'https://apps.microsoft.com/detail/9NHFWQ7D5B8Z',
    disk: 'https://apps.microsoft.com/detail/9NZJ63S5JKJ5',
    hub: 'https://apps.microsoft.com/detail/9NC49JSQM8RT',
    control: 'https://apps.microsoft.com/detail/9NRQSD287NGK',
  },

  // The entries below only feed the version and source-code links on the app pages
  // (versions are read live from GitHub releases). Older notes:
  // Apps used to be installed through Enigma Hub: every download button on the site downloaded
  // EnigmaHubSetup.exe (enigmaHub below). The entries for Disk and Cube only feed the version,
  // repository and source-code links on their pages.
  // Enigma Disk: the download button downloads the installer right away.
  // The link always points to EnigmaDiskSetup.exe of the LATEST GitHub release, so a new
  // version needs no change here: publish a release and attach a file with exactly that name.
  // Enigma Control: installed through Enigma Hub (version is read live from GitHub when there is a release)
  enigmaControl: {
    version: '4.1.0',
    repo: 'https://github.com/d4rv1n17/Enigma-Control',
  },

  enigmaDisk: {
    version: '2.0.0',
    size: '60 MB',
    url: 'https://github.com/d4rv1n17/Enigma-Disk/releases/latest/download/EnigmaDiskSetup.exe',
    repo: 'https://github.com/d4rv1n17/Enigma-Disk',
  },

  // Enigma Hub: the launcher for all studio apps. Like Enigma Disk, the link always points to
  // EnigmaHubSetup.exe of the LATEST GitHub release; version, size and SHA-256 are read live from GitHub.
  enigmaHub: {
    version: '1.6.0',
    size: '87 MB',
    url: 'https://github.com/d4rv1n17/Enigma-Hub/releases/latest/download/EnigmaHubSetup.exe',
    repo: 'https://github.com/d4rv1n17/Enigma-Hub',
    sha256: '426a680a24f87d80b937fa5f71ce0e222539585b9f5b47160a59a3f3bda71b4f',
  },

  // Enigma Cube download: the installer from GitHub Releases of the Enigma-Cube repository.
  // New version: change `version`, `size` and the version in `url` (and `sha256` if you want it shown).
  enigmaCube: {
    version: '3.2.1',
    size: '56 MB',
    // the installer attached to the GitHub release v3.2.1 (push the tag and the build workflow attaches it)
    url: 'https://github.com/d4rv1n17/Enigma-Cube/releases/download/v3.2.1/EnigmaCube-Setup-3.2.1.exe',
    repo: 'https://github.com/d4rv1n17/Enigma-Cube',   // source code
    sha256: '4d580fb3e901d4c091497f83a8380883e889e4c356c861a2365ecd2060086989',   // SHA-256 of the installer, shown under the install steps
  },
};
