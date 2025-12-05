export const recolorLottie = (data: any, targetColor: string) => {
  const hexToRgb01 = (hex: string) => {
    const num = parseInt(hex.replace('#', ''), 16)
    return [(num >> 16) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255]
  }

  const rgb = hexToRgb01(targetColor)

  const newData = JSON.parse(JSON.stringify(data))

  const walk = (obj: any) => {
    if (!obj || typeof obj !== 'object') return

    // fill color
    if (obj.c && Array.isArray(obj.c.k)) {
      obj.c.k = rgb
    }

    // stroke color
    if (obj.sc) {
      obj.sc = targetColor
    }

    Object.values(obj).forEach(walk)
  }

  walk(newData)
  return newData
}
