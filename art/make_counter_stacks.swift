// Trump counter stacks (Dec 2026, Ben: the numbered counter coins felt janky and looked like the Offering number;
// "a stack of tokens that has some verticality to it"). Each counter's blank coin (art/icons/counter/<name>_blank.png)
// is laid down at an angle: its face squashed into an ellipse, with a milled edge of real thickness below it. The game
// piles one of these per counter (patch_counterstacks.py), so a count of 4 reads as four coins stacked up.
// Run from the repo root:  swift art/make_counter_stacks.swift
// Writes art/game/icons/counter/<name>_tilt.png (W x H px, transparent).
import AppKit
let names = ["winter", "nails", "venom", "guilt", "rage", "blood", "dawn", "tower", "ledger", "heralds", "river", "souls", "pups", "corpses", "drowned", "guests", "hoard"]
// Since the number is gone, a coin may have a face of its own with its emblem big and in colour (<name>_face.png); it wins over the blank.
let W = 192, FACE = 0.56, THICK = 0.085          // face height and edge thickness, as fractions of the width
func load(_ p: String) -> CGImage {
    let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: p) as CFURL, nil)!
    return CGImageSourceCreateImageAtIndex(src, 0, nil)!
}
func save(_ img: CGImage, _ p: String) {
    let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: p) as CFURL, "public.png" as CFString, 1, nil)!
    CGImageDestinationAddImage(d, img, nil); CGImageDestinationFinalize(d)
}
let w = CGFloat(W), fh = (w * CGFloat(FACE)).rounded(), th = (w * CGFloat(THICK)).rounded()
let H = Int(fh + th)
for name in names {
    let face = "art/icons/counter/\(name)_face.png"
    let coin = load(FileManager.default.fileExists(atPath: face) ? face : "art/icons/counter/\(name)_blank.png")
    let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0,
                        space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.interpolationQuality = .high
    // the edge: the coin's own metal, smeared down through the thickness, then shaded like a cylinder
    let edge = CGRect(x: 0, y: 0, width: w, height: fh + th)
    ctx.saveGState()
    let path = CGMutablePath()
    path.addEllipse(in: CGRect(x: 0, y: 0, width: w, height: fh))
    path.addRect(CGRect(x: 0, y: fh / 2, width: w, height: th))
    path.addEllipse(in: CGRect(x: 0, y: th, width: w, height: fh))
    ctx.addPath(path); ctx.clip()
    var y: CGFloat = 0
    while y < th { ctx.draw(coin, in: CGRect(x: 0, y: y, width: w, height: fh)); y += 1 }
    let cs = CGColorSpace(name: CGColorSpace.sRGB)!
    let shade = CGGradient(colorsSpace: cs, colors: [
        CGColor(srgbRed: 0, green: 0, blue: 0, alpha: 0.78), CGColor(srgbRed: 0, green: 0, blue: 0, alpha: 0.30),
        CGColor(srgbRed: 1, green: 0.95, blue: 0.8, alpha: 0.10), CGColor(srgbRed: 0, green: 0, blue: 0, alpha: 0.35),
        CGColor(srgbRed: 0, green: 0, blue: 0, alpha: 0.82)] as CFArray, locations: [0, 0.18, 0.42, 0.75, 1])!
    ctx.drawLinearGradient(shade, start: CGPoint(x: 0, y: 0), end: CGPoint(x: w, y: 0), options: [])
    // milling: fine vertical grooves around the edge
    ctx.setStrokeColor(CGColor(srgbRed: 0, green: 0, blue: 0, alpha: 0.28)); ctx.setLineWidth(1)
    var a: CGFloat = 0.04
    while a < .pi - 0.04 {
        let x = w / 2 - cos(a) * w / 2, yb = fh / 2 - sin(a) * fh / 2
        ctx.move(to: CGPoint(x: x, y: yb)); ctx.addLine(to: CGPoint(x: x, y: yb + th)); a += 0.09
    }
    ctx.strokePath()
    ctx.restoreGState()
    _ = edge
    // the face, laid back, with a faint lip of light along its front edge
    ctx.saveGState()
    ctx.addEllipse(in: CGRect(x: 0, y: th, width: w, height: fh)); ctx.clip()
    ctx.draw(coin, in: CGRect(x: 0, y: th, width: w, height: fh))
    let sheen = CGGradient(colorsSpace: cs, colors: [CGColor(srgbRed: 1, green: 0.97, blue: 0.85, alpha: 0.18),
        CGColor(srgbRed: 1, green: 1, blue: 1, alpha: 0), CGColor(srgbRed: 0, green: 0, blue: 0, alpha: 0.18)] as CFArray,
        locations: [0, 0.5, 1])!
    ctx.drawLinearGradient(sheen, start: CGPoint(x: 0, y: th + fh), end: CGPoint(x: w, y: th), options: [])
    ctx.restoreGState()
    save(ctx.makeImage()!, "art/game/icons/counter/\(name)_tilt.png")
}
print("ok", W, H)
