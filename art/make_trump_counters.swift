// Trump counter coins (Dec 2026, Ben: "any of these trumps that have some kind of a count going should have a counter on
// them that's visible always"). Each counter has its own blank coin, in its realm's coin style with a small emblem of
// what is counted near the top (art/icons/counter/<name>_blank.png). The game's woodcut numeral (art/game/digits/N.png)
// is struck into the empty face below the emblem, as on the Offering coins (art/make_offer_coins.swift).
// Run from the repo root:  swift art/make_trump_counters.swift
// Writes art/icons/counter/<name>_N.png (512 px) and the game copies art/game/icons/counter/<name>_N.png (128 px).
import AppKit
let counters: [(String, Int, (CGFloat, CGFloat, CGFloat))] = [   // name, highest value, lip colour
    ("winter", 3, (0.94, 0.92, 0.86)), ("nails", 8, (0.94, 0.92, 0.86)), ("venom", 5, (1.0, 0.95, 0.74)),
    ("guilt", 2, (0.96, 0.86, 0.60)), ("rage", 4, (0.96, 0.86, 0.60)), ("blood", 4, (0.97, 0.95, 0.89)),
    ("dawn", 6, (0.97, 0.95, 0.89)), ("tower", 9, (0.90, 0.72, 0.66)), ("ledger", 9, (0.90, 0.72, 0.66)),
    ("heralds", 9, (0.90, 0.72, 0.66)), ("river", 9, (1.0, 0.95, 0.74)), ("souls", 9, (1.0, 0.95, 0.74)), ("pups", 2, (0.94, 0.92, 0.86)), ("corpses", 3, (0.94, 0.92, 0.86))]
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
    // a little smaller and lower than on the Offering coins, to keep the emblem at the top clear
    let h = s * 0.52, w = h * CGFloat(digit.width) / CGFloat(digit.height)
    let r = CGRect(x: (s - w) / 2, y: s * 0.17, width: w, height: h)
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
try? FileManager.default.createDirectory(atPath: "art/game/icons/counter", withIntermediateDirectories: true)
for (name, top, lip) in counters {
    let coin = load("art/icons/counter/\(name)_blank.png")
    for n in 0...top {
        let dg = load("art/game/digits/\(n).png")
        save(render(coin, dg, lip, 512), "art/icons/counter/\(name)_\(n).png")
        save(render(coin, dg, lip, 128), "art/game/icons/counter/\(name)_\(n).png")
    }
}
print("ok")
