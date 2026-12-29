// The plain gold coin of the Buried Treasure cards (Bag of Old Coins, Locked Chest): the bare middle of the souls coin, its
// clean lower half mirrored over the emblem. Run from the repo root before make_counter_stacks.swift.
import AppKit
let src = CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(URL(fileURLWithPath: "art/icons/counter/souls_blank.png") as CFURL, nil)!, 0, nil)!
let R: CGFloat = 344, cx: CGFloat = 510, cy: CGFloat = 1024 - 481, S = 512
let c = CGContext(data: nil, width: S, height: S, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
let k = CGFloat(S) / (2 * R)
c.interpolationQuality = .high
c.addEllipse(in: CGRect(x: 0, y: 0, width: S, height: S)); c.clip()
let r = CGRect(x: -(cx - R) * k, y: -(cy - R) * k, width: 1024 * k, height: 1024 * k)
c.saveGState(); c.clip(to: CGRect(x: 0, y: 0, width: S, height: S / 2)); c.draw(src, in: r); c.restoreGState()
c.saveGState(); c.translateBy(x: CGFloat(S), y: CGFloat(S)); c.scaleBy(x: -1, y: -1); c.clip(to: CGRect(x: 0, y: 0, width: S, height: S / 2)); c.draw(src, in: r); c.restoreGState()
let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: "art/icons/counter/hoard_face.png") as CFURL, "public.png" as CFString, 1, nil)!
CGImageDestinationAddImage(d, c.makeImage()!, nil); CGImageDestinationFinalize(d)
