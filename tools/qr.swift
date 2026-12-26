// usage: swift tools/qr.swift <url> <outdir>   writes qr.svg and qr.png, then reads the picture back to check it
import CoreImage; import AppKit; import Vision
let u = CommandLine.arguments[1], d = CommandLine.arguments[2]
try! FileManager.default.createDirectory(atPath: d, withIntermediateDirectories: true)
let f = CIFilter(name: "CIQRCodeGenerator")!; f.setValue(u.data(using: .utf8)!, forKey: "inputMessage"); f.setValue("Q", forKey: "inputCorrectionLevel")
let im = f.outputImage!, cx = CIContext(), cg = cx.createCGImage(im, from: im.extent)!
let n = cg.width; var px = [UInt8](repeating: 0, count: n * n); let c = CGContext(data: &px, width: n, height: n, bitsPerComponent: 8, bytesPerRow: n, space: CGColorSpaceCreateDeviceGray(), bitmapInfo: 0)!; c.interpolationQuality = .none; c.draw(cg, in: CGRect(x: 0, y: 0, width: n, height: n))
let q = 4, on = { (x: Int, y: Int) in x >= 0 && y >= 0 && x < n && y < n && px[y * n + x] < 128 }
var x0 = n, y0 = n, x1 = 0, y1 = 0; for y in 0..<n { for x in 0..<n where on(x, y) { x0 = min(x0, x); y0 = min(y0, y); x1 = max(x1, x); y1 = max(y1, y) } }
let m = x1 - x0 + 1, t = m + q * 2; var p = ""; for y in 0..<m { for x in 0..<m where on(x + x0, y + y0) { p += "M\(x + q) \(y + q)h1v1h-1z" } }
try! "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(t) \(t)\" shape-rendering=\"crispEdges\"><path fill=\"#fff\" d=\"M0 0h\(t)v\(t)H0z\"/><path fill=\"#24272a\" d=\"\(p)\"/></svg>".write(toFile: d + "/qr.svg", atomically: true, encoding: .utf8)
let s = 40, W = t * s; let o = CGContext(data: nil, width: W, height: W, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!; o.setFillColor(.white); o.fill(CGRect(x: 0, y: 0, width: W, height: W)); o.setFillColor(CGColor(red: 0.141, green: 0.153, blue: 0.165, alpha: 1)); for y in 0..<m { for x in 0..<m where on(x + x0, y + y0) { o.fill(CGRect(x: (x + q) * s, y: W - (y + q + 1) * s, width: s, height: s)) } }
let g = o.makeImage()!; try! NSBitmapImageRep(cgImage: g).representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: d + "/qr.png"))
let r = VNDetectBarcodesRequest(); try! VNImageRequestHandler(url: URL(fileURLWithPath: d + "/qr.png")).perform([r]); print("modules", m, "reads back as", r.results?.first?.payloadStringValue ?? "NOTHING")
