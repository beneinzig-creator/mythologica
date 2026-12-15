// Thoth's Speak the Name coin (Dec 2026, Ben: the "◆+2" box should be a proper coin in the Offer coin's spot, with an
// open mouth on it and a 2). The blank (art/icons/thoth/speak_blank.png, an edit of Thoth's coin_blank: lapis face, the
// open-mouth hieroglyph with sound lines near the top) gets the game's woodcut 2 (art/game/digits/2.png) struck in gold
// below the emblem, as on the trump counter coins (art/make_trump_counters.swift).
// Run from the repo root:  swift art/make_speak_coin.swift
// Writes art/icons/thoth/speak_2.png (512 px) and art/game/icons/thoth/speak_2.png (128 px).
import AppKit
func load(_ p: String) -> CGImage {
    let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: p) as CFURL, nil)!
    return CGImageSourceCreateImageAtIndex(src, 0, nil)!
}
func save(_ img: CGImage, _ p: String) {
    let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: p) as CFURL, "public.png" as CFString, 1, nil)!
    CGImageDestinationAddImage(d, img, nil); CGImageDestinationFinalize(d)
}
func render(_ coin: CGImage, _ digit: CGImage, _ S: Int) -> CGImage {
    let s = CGFloat(S)
    let ctx = CGContext(data: nil, width: S, height: S, bitsPerComponent: 8, bytesPerRow: 0,
                        space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.interpolationQuality = .high
    ctx.draw(coin, in: CGRect(x: 0, y: 0, width: s, height: s))
    let h = s * 0.46, w = h * CGFloat(digit.width) / CGFloat(digit.height)
    let r = CGRect(x: (s - w) / 2, y: s * 0.19, width: w, height: h)
    ctx.setShadow(offset: CGSize(width: s * 0.012, height: -s * 0.014), blur: s * 0.014,
                  color: CGColor(srgbRed: 0.03, green: 0.03, blue: 0.10, alpha: 0.95))
    ctx.beginTransparencyLayer(auxiliaryInfo: nil)
    ctx.draw(digit, in: r)
    ctx.setBlendMode(.sourceIn)
    let g = CGGradient(colorsSpace: CGColorSpace(name: CGColorSpace.sRGB)!, colors: [
        CGColor(srgbRed: 1.0, green: 0.90, blue: 0.58, alpha: 1), CGColor(srgbRed: 0.86, green: 0.64, blue: 0.24, alpha: 1)] as CFArray,
        locations: [0, 1])!
    ctx.drawLinearGradient(g, start: CGPoint(x: 0, y: r.maxY), end: CGPoint(x: 0, y: r.minY), options: [])
    ctx.endTransparencyLayer()
    return ctx.makeImage()!
}
let coin = load("art/icons/thoth/speak_blank.png"), dg = load("art/game/digits/2.png")
save(render(coin, dg, 512), "art/icons/thoth/speak_2.png")
save(render(coin, dg, 128), "art/game/icons/thoth/speak_2.png")
print("ok")
