/** Official streaming destinations (hero, strips, CTAs) */
export const STREAMING = {
  spotify: 'https://open.spotify.com/artist/0S7ENhfBJTKtA3JDpxjOMs',
  appleMusic: 'https://music.apple.com/us/artist/iyana/1871834068',
  youtube: 'https://www.youtube.com/@IyanaAfrica',
  audiomack: 'https://audiomack.com/iyanaafrica/songs',
} as const

export const streamingLinks = [
  { key: 'spotify' as const, name: 'Spotify', href: STREAMING.spotify },
  { key: 'apple' as const, name: 'Apple Music', href: STREAMING.appleMusic },
  { key: 'youtube' as const, name: 'YouTube', href: STREAMING.youtube },
  { key: 'audiomack' as const, name: 'Audiomack', href: STREAMING.audiomack },
]

/** YouTube video id for the home “Watch & Feel” embed; empty string shows channel card instead */
export const FEATURED_YOUTUBE_VIDEO_ID = '07ZKl35ZY2M'

/** Public watch URL (same video as FEATURED_YOUTUBE_VIDEO_ID) */
export const FEATURED_YOUTUBE_WATCH_URL = 'https://www.youtube.com/watch?v=07ZKl35ZY2M'

/** Optional title shown under “Watch & Feel” when embedded */
export const FEATURED_YOUTUBE_TITLE = 'You Can Come Down Now'

/**
 * Discography: newest first (top). Chronological release order (oldest last):
 * Running Home → Forgive Me… → Forgive Me… Ft Gorax Bass → Before The World… → Their Sacrifice… → You Can Come Down Now
 */
export const musicData = [
  {
    id: 6,
    title: 'You Can Come Down Now',
    description:
      'Written for everyone living in survival mode, carrying the weight of generational trauma, always bracing, always guarding, always proving, this song is a gentle but powerful invitation to finally rest. You come from people who held the line so you wouldn\'t have to, and their sacrifice means you are allowed to put it down, breathe again, and step into your freedom.',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ef/bd/66/efbd66c5-c17f-a98c-e6ed-4cc67394d695/artwork.jpg/316x316bb.webp',
    spotify: 'https://open.spotify.com/track/01njQhO1fqCLyCS8lRKHtz',
    appleMusic: 'https://music.apple.com/us/album/you-can-come-down-now-single/1895149698',
    audiomack: 'https://audiomack.com/iyanaafrica/song/you-can-come-down-now',
    youtubeWatch: 'https://www.youtube.com/watch?v=07ZKl35ZY2M',
    embedUrl:
      'https://www.youtube.com/embed/07ZKl35ZY2M?autoplay=1',
  },
  {
    id: 5,
    title: 'Their Sacrifice, Our Freedom',
    description:
      'This song is a tribute to every freedom fighter of African descent, on the continent and across the diaspora, who faced guns, prisons, and death rather than surrender the dream of a free people. Every breath we take today carries what they began, and this song ensures their courage is never forgotten, because their sacrifice is the very reason we remain.',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/49/6c/1a/496c1aa5-f14b-512c-5abb-d466facd62f4/artwork.jpg/316x316bb.webp',
    spotify: 'https://open.spotify.com/track/3MCVIpIUyQFqUAd2gSdjk8',
    appleMusic: 'https://music.apple.com/us/album/their-sacrifice-our-freedom-single/1887577795',
    audiomack: 'https://audiomack.com/iyanaafrica/song/their-sacrifice-our-freedom',
    youtubeWatch: 'https://www.youtube.com/watch?v=y5NyATZUumo',
    embedUrl:
      'https://www.youtube.com/embed/y5NyATZUumo?autoplay=1',
  },
  {
    id: 4,
    title: 'Before The World Named You — A Love Letter',
    description:
      'Before the world could label you, limit you, or define you, you were already whole, descended from emperors, liberators, and thinkers who reshaped the earth. This is a love letter to every person of African descent, a reminder that your worth was never determined by history\'s wounds, and your greatness was written long before the world had a chance to measure you.',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8d/83/8b/8d838bbb-8fa2-1aad-4d52-533bb46eb28f/artwork.jpg/316x316bb.webp',
    spotify: 'https://open.spotify.com/track/5El3WO2DJBaFuqS56cHTch',
    audiomack: 'https://audiomack.com/iyanaafrica/song/before-the-world-named-you-a-love-letter',
    youtubeWatch: 'https://www.youtube.com/watch?v=puTwdjLwu9M',
    embedUrl:
      'https://www.youtube.com/embed/puTwdjLwu9M?autoplay=1',
  },
  {
    id: 7,
    title: "Forgive Me That I Didn't Come Ft Gorax Bass",
    description:
      "Sung from the voice of Mother Africa herself, this song speaks the apology that has lived in the ancestral silence for four hundred years, an explanation, not an excuse, for why she could not come when the ships took her children across the water. It is a message of unbreakable connection across oceans and generations, a reminder that the blood always knows where it belongs, and that the ancestors are not done yet.",
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b8/43/f9/b843f95c-b3e2-d780-5a59-5f0354564769/artwork.jpg/316x316bb.webp',
    spotify: 'https://open.spotify.com/track/3YvtW0LGzmJFKVMR8z7QXT',
    appleMusic: 'https://music.apple.com/us/album/forgive-me-that-i-didnt-come-feat-gorax-bass-single/1878552237',
    audiomack: 'https://audiomack.com/iyanaafrica/song/forgive-me-that-i-didnt-come-1',
    youtubeWatch: 'https://www.youtube.com/watch?v=kK-V-wh2lug',
    embedUrl:
      'https://www.youtube.com/embed/kK-V-wh2lug?autoplay=1',
  },

  {
    id: 1,
    title: 'Running Home',
    description:
      "Inspired by IShowSpeed's historic trip across Africa, a journey that moved millions of diaspora Africans to tears and pride, this song captures the electric, emotional truth that no matter how far the diaspora was scattered, the connection to the motherland was never broken. It is a celebration of homecoming, identity, and the unshakeable reality that every Black child, wherever they stand in the world, has a home waiting for them.",
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a2/0a/93/a20a93dc-f769-a4af-1aca-934e9b834d81/artwork.jpg/316x316bb.webp',
    spotify: 'https://open.spotify.com/track/126165PItnGSIWL3cnZppf',
    appleMusic: 'https://music.apple.com/us/album/running-home-single/1871975719',
    audiomack: 'https://audiomack.com/iyanaafrica/song/running-home',
    youtubeWatch: 'https://www.youtube.com/watch?v=gNQlxx2SIr4',
    embedUrl:
      'https://www.youtube.com/embed/gNQlxx2SIr4?autoplay=1',
  },
]
