import type { Product } from "./products"

// Matches ThemeUtils.ratingGradient (maimaid iOS) and PlayerRatingColors (chunithmd Android).
const maiPlates: [number, string, string][] = [
  [14500, "#f7ebb4", "#dcc25f"],
  [14000, "#ffe79b", "#e9a81a"],
  [13000, "#bfe6f7", "#6fa8c9"],
  [12000, "#f5b67f", "#c9612c"],
  [10000, "#d79bf7", "#9a34e0"],
  [7000, "#f98f8e", "#d93b41"],
  [4000, "#fbcb4a", "#e07c08"],
  [2000, "#a8f27c", "#52b92c"],
  [1000, "#8fe8f7", "#2fa6d8"],
  [0, "#e6faff", "#6fc0dc"],
]
const chuniColors: [number, string][] = [
  [13.25, "#c0c0c0"],
  [12, "#cd7f32"],
  [10, "#d084ff"],
  [7, "#ff5e5e"],
  [4, "#ff9500"],
  [0, "#46d246"],
]

export function ratingBrush(app: Product, rating: number, single = true) {
  if (app === "maimaid") {
    const plate = single ? rating * 50 : rating
    if (plate >= 16000)
      return "linear-gradient(116deg, #ff4fd8, #ffd84f, #6bff8f, #4fd8ff, #b44fff, #ff6fb5)"
    if (plate >= 15000)
      return "linear-gradient(116deg, #ff8a96, #ffc470, #fff27e, #8ff09b, #8fcfff, #be97ff, #ff97d8)"
    const [, light, mid] = maiPlates.find(([min]) => plate >= min) ?? maiPlates[maiPlates.length - 1]
    return `linear-gradient(${light}, ${mid})`
  }

  if (rating >= 16)
    return "linear-gradient(111deg, #ff5e5e, #ffba5e, #fff75e, #5eff5e, #5ebaff, #ba5eff, #ff5eba)"
  if (rating >= 15.25) return "linear-gradient(111deg, #d3d3d3, #fff, #d3d3d3)"
  if (rating >= 14.5) return "linear-gradient(#ffd700, #ffa500)"
  const color = chuniColors.find(([min]) => rating >= min)?.[1] ?? "#46d246"
  return `linear-gradient(${color}, ${color})`
}
