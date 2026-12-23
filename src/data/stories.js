import photoSizes from './photoSizes.json'

// cover: photo number shown in the gallery. focus: what to keep in frame when it is cropped.
// wide: landscape photo that replaces an upright cover where it fills a desktop screen.
export const stories = [
  { slug: 'charles-fiona-wedding', title: 'Charles & Fiona', cover: 8, focus: '50% 30%', wide: 10 },
  { slug: 'cp-ct-wedding', title: 'CP & CT', cover: 4, focus: '36% 50%' },
  { slug: 'song-fong-hui-hoon-wedding', title: 'Song Fong & Hui Hoon', cover: 6, focus: '72% 50%' },
  { slug: 'zack-yih-wedding', title: 'Zack & Yih', cover: 12 },
  { slug: 'keng-long-alice-wedding', title: 'Keng Long & Alice', cover: 4, focus: '58% 50%' },
  { slug: 'anyau-zen-wedding', title: 'An Yau & Zen', cover: 6, focus: '42% 50%' },
  { slug: 'vince-carmen-wedding', title: 'Vince & Carmen', cover: 7, focus: '50% 30%', wide: 13 },
  { slug: 'vincent-ploy-wedding', title: 'Vincent & Ploy', cover: 5, focus: '42% 50%' },
  { slug: 'ken-cherry', title: 'Ken & Cherry', cover: 6 },
  { slug: 'chan-hwen-wedding', title: 'Chan & Hwen', cover: 5 },
  { slug: 'orcas-christina-wedding', title: 'Orcas & Christina', cover: 7, focus: '35% 50%' },
  { slug: 'cy-ying-shing-wedding', title: 'Chie Yee & Ying Shing', cover: 7, focus: '50% 25%', wide: 9 },
  { slug: 'wedding', folder: 'yin-xuan-yong-shen-wedding', title: 'Yin Xuan & Yong Shen', cover: 3, focus: '70% 50%' },
  { slug: 'kelvin-shi-yun-wedding', title: 'Kelvin & Shi Yun', cover: 3, focus: '50% 50%' },
  { slug: 'ping-fiona-wedding', title: 'Ping & Fiona', cover: 3, focus: '62% 50%' },
  { slug: 'boon-chien-xie-pre-wedding', title: 'Boon Chien & Xie', cover: 6, focus: '40% 50%', portrait: true },
  { slug: 'kelvin-rom', title: 'Kelvin R.O.M', cover: 6, wide: 2, portrait: true },
  { slug: 'proposal-by-terry', title: 'Proposal by Terry', cover: 3, focus: '35% 50%', portrait: true },
  { slug: 'tan-stacy-rom', title: 'Tan & Stacy R.O.M', cover: 4, focus: '60% 50%', portrait: true },
  { slug: 'friends-portrait', title: 'Portrait', cover: 1, portrait: true },
  { slug: 'charity-event-atkulai', title: 'Charity Event', cover: 1, focus: '62% 50%', portrait: true },
].map((story) => ({ folder: story.slug, ...story }))

export function getPhoto(folder, number) {
  const [width, height] = photoSizes[folder][number - 1]
  const base = `/web/${folder}/${String(number).padStart(2, '0')}`
  return {
    src: `${base}-1600.webp`,
    srcSet: [800, 1200, 1600].map((w) => `${base}-${w}.webp ${w}w`).join(', '),
    width,
    height,
  }
}

export function getPhotos(folder) {
  return photoSizes[folder].map((_, i) => getPhoto(folder, i + 1))
}
