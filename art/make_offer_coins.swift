// Numbered Offering coins (Dec 2026, Ben): each hero's blank coin (art/icons/<hero>/coin_blank.png, the coin
// repainted with an empty face) with the game's woodcut numeral (art/game/digits/N.png) struck into it:
// a dark recess with a light lip on its lower right, so the number reads at 14-20 px.
// Run from the repo root:  swift art/make_offer_coins.swift
// Writes art/icons/<hero>/offering_N.png (512 px) and the game copies art/game/icons/[<sub>/]offering_N.png (128 px).
import AppKit
let heroes: [(String, String, (CGFloat, CGFloat, CGFloat))] = [   // folder, game sub-folder, lip colour
    ("odysseus", "", (0.97, 0.95, 0.89)), ("odin", "odin/", (0.94, 0.92, 0.86)),
    ("wukong", "wukong/", (0.96, 0.86, 0.60)), ("thoth", "thoth/", (1.0, 0.95, 0.74))]
func load(_ p: String) -> CGImage {
    let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: p) as CFURL, nil)!
    return CGImageSourceCreateImageAtIndex(src, 0, nil)!
}
func save(_ img: CGImage, _ p: String) {
    let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: p) as CFURL, "public.png" as CFString, 1, nil)!
    CGImageDestinationAddImage(d, img, nil); CGImageDestinationFinalize(d)
}
func render(_ coin: CGImage, _ digit: CGImage, _ lip: (CGFloat, CGFloat, CGFloat), _ S: Int) -> CGImage {
    let s = CGFloat(S)
    let ctx = CGContext(data: nil, width: S, height: S, bitsPerComponent: 8, bytesPerRow: 0,
                        space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.interpolationQuality = .high
    ctx.draw(coin, in: CGRect(x: 0, y: 0, width: s, height: s))
    let h = s * 0.62, w = h * CGFloat(digit.width) / CGFloat(digit.height)
    let r = CGRect(x: (s - w) / 2, y: (s - h) / 2 - s * 0.005, width: w, height: h)
    // light lip below-right (the far wall of the recess catching the light)
    ctx.setShadow(offset: CGSize(width: s * 0.012, height: -s * 0.012), blur: s * 0.012,
                  color: CGColor(srgbRed: lip.0, green: lip.1, blue: lip.2, alpha: 0.95))
    ctx.beginTransparencyLayer(auxiliaryInfo: nil)
    ctx.draw(digit, in: r)
    ctx.setBlendMode(.sourceIn)
    ctx.setFillColor(CGColor(srgbRed: 0.075, green: 0.043, blue: 0.02, alpha: 0.94))
    ctx.fill(r.insetBy(dx: -4, dy: -4))
    ctx.endTransparencyLayer()
    return ctx.makeImage()!
}
for (folder, sub, lip) in heroes {
    let coin = load("art/icons/\(folder)/coin_blank.png")
    for n in 0...6 {
        let dg = load("art/game/digits/\(n).png")
        save(render(coin, dg, lip, 512), "art/icons/\(folder)/offering_\(n).png")
        save(render(coin, dg, lip, 128), "art/game/icons/\(sub)offering_\(n).png")
    }
}
print("ok")
