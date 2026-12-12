// Use the individual jackets from local captures, keeping all other UI in the DOM.
function jacket(file: string, width: number, height: number, size: number, x: number, y: number) {
  const left = (x / (width - size)) * 100
  const top = (y / (height - size)) * 100
  return `url(${file}) ${left}% ${top}% / ${(width / size) * 100}% auto no-repeat`
}

export interface Song {
  title: string
  subtitle: string
  cover: string
  artist?: string
  version?: string
  remaster?: boolean
  dual?: boolean
  special?: boolean
  standard?: boolean
  rating?: string
  constant?: string
  badge?: string
}

export const maimai: Song[] = [
  ["Aegisfortia", "100.5556%", "333", "14.8", "FC", "お月さま交響曲", "CiRCLE+ (廻)"],
  ["ATLAS RUSH", "100.5002%", "330", "14.7", "SYNC", "kanone", "PRiSM+ (彩)"],
  ["Break The Speakers", "100.6432%", "330", "14.7", "SYNC", "DJ Myosuke", "CiRCLE+ (廻)"],
  ["LAMIA", "100.6486%", "330", "14.7", "SYNC", "BlackY", "FESTiVAL+ (祝)"],
  ["ガラテアの螺旋", "100.5082%", "330", "14.7", "FC", "sasakure.UK", "ORANGE+ (暁)"],
  ["零號車輛", "100.6238%", "330", "14.7", "FC", "seatrus", "CiRCLE (丸)"],
].map(([title, subtitle, rating, constant, badge, artist, version], i) => ({
  title,
  artist,
  version,
  subtitle,
  rating,
  constant,
  badge,
  standard: title === "ガラテアの螺旋",
  remaster: title === "ガラテアの螺旋",
  cover: jacket("/maimaid/score-query-screenshot.jpg", 460, 999, 58, 34, 436 + i * 96.5),
}))

export const maimaiOld: Song[] = [
  ["PANDORA PARADOXXX", "100.5198%", "335", "14.9", "3", "削除", "FiNALE (輝)"],
  ["QZKago Requiem", "100.5743%", "333", "14.8", "6", "t+pazolite", "FiNALE (輝)"],
  ["系ぎて", "100.5510%", "330", "14.7", "4", "rintaro soma", "BUDDiES (双)"],
  ["VIIIbit Explorer", "100.6204%", "330", "14.7", "9", "Lime", "FESTiVAL (祭)"],
].map(([title, subtitle, rating, constant, cover, artist, version], i) => ({
  title,
  artist,
  version,
  subtitle,
  rating,
  constant,
  badge: "FC",
  standard: i < 2,
  remaster: i < 3,
  dual: title === "VIIIbit Explorer",
  cover: `url(/maimaid/cover-${cover}.jpg) center / cover`,
}))

export const catalog: Song[] = [
  ["星界のプレアデス", "Snail's House"],
  ["[両] サドマミホリック", "ビートまりお（COOL&CREATE）"],
  ["[両] アージェントシンメトリー", "Sta feat.b"],
  ["Zitronectar", "Reku Mochizuki"],
  ["The Cursed Doll", "清風明月（Drop×葉月ゆら）"],
  ["PEACE BREAKER", "Omnipotenx"],
  ["oboro", "ヒゲドライバー"],
  ["[止] 黒塗り世界宛て書簡", "フロクロ"],
  ["風呂入るプロファイル", "もちうつね"],
  ["[敷] 熱異常", "いよわ"],
  ["雑魚", "柊マグネタイト"],
  ["幕を下ろそう、パレードへ", "海茶、多良レイト"],
  ["奇々解体", "MURASAKI / かたたかな"],
  ["命スクリプト", "原口沙輔 feat. ななひら"],
].map(([title, subtitle], i) => ({
  title,
  subtitle,
  special: title.startsWith("["),
  cover:
    i < 7
      ? jacket("/chunithmd/catalog-light.jpg", 1216, 2640, 154, 90, 688 + i * 250)
      : jacket("/chunithmd/song-catalog.jpg", 460, 999, 58, 34, 258 + (i - 7) * 94.5),
}))

const chuniTop = [
  ["零號車輛", "1,007,521", "17.20", "15.2", "BRAVE"],
  ["E.V.E", "1,008,267", "17.07", "15.0", "CLEAR"],
  ["勦滅", "1,008,941", "17.04", "14.9", "ABSOLUTE"],
].map(([title, subtitle, rating, constant, badge], i) => ({
  title,
  subtitle,
  rating,
  constant,
  badge,
  cover: jacket("/chunithmd/best-table.png", 460, 999, 58, 57, 648 + i * 105),
}))

export const newScores: Song[] = [
  ...chuniTop,
  { ...catalog[6], subtitle: "1,008,233", rating: "16.87", constant: "14.8", badge: "CLEAR" },
  { ...catalog[11], subtitle: "1,007,712", rating: "15.72", constant: "13.7", badge: "BRAVE" },
  { ...catalog[8], subtitle: "1,007,845", rating: "14.93", constant: "12.9", badge: "CLEAR" },
]

export const oldScores: Song[] = [
  { ...catalog[5], subtitle: "1,009,511", rating: "17.45", constant: "15.3", badge: "CLEAR" },
  { ...catalog[4], subtitle: "1,009,203", rating: "17.35", constant: "15.2", badge: "BRAVE" },
  { ...catalog[3], subtitle: "1,008,561", rating: "17.10", constant: "15.0", badge: "CLEAR" },
  { ...catalog[0], subtitle: "1,008,134", rating: "16.96", constant: "14.9", badge: "ABSOLUTE" },
  { ...catalog[13], subtitle: "1,008,245", rating: "16.87", constant: "14.8", badge: "BRAVE" },
  { ...catalog[12], subtitle: "1,007,533", rating: "16.70", constant: "14.7", badge: "CLEAR" },
]
