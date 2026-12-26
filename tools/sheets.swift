// Project sheets, step 1: every page of the jury PDF as one picture.
// swift tools/sheets.swift <sheets.pdf> <folder>   A page that is a single JPEG is taken out untouched, any other page is drawn 5477 pixels wide.
import Foundation; import PDFKit; import AppKit
let url = URL(fileURLWithPath: CommandLine.arguments[1]), out = CommandLine.arguments[2], count = PDFDocument(url: url)!.pageCount
DispatchQueue.concurrentPerform(iterations: count) { n in autoreleasepool {
  let doc = PDFDocument(url: url)!, p = doc.page(at: n)!, d = p.pageRef!.dictionary!; var res: CGPDFDictionaryRef?, xo: CGPDFDictionaryRef?, text = ""
  var c: CGPDFStreamRef?, a: CGPDFArrayRef?, f = CGPDFDataFormat.raw; let add = { (s: CGPDFStreamRef) in if let x = CGPDFStreamCopyData(s, &f) { text += String(decoding: x as Data, as: UTF8.self) + " " } }
  if CGPDFDictionaryGetStream(d, "Contents", &c) { add(c!) } else if CGPDFDictionaryGetArray(d, "Contents", &a) { for i in 0..<CGPDFArrayGetCount(a!) { var s: CGPDFStreamRef?; if CGPDFArrayGetStream(a!, i, &s) { add(s!) } } }
  let w = text.split(whereSeparator: { $0.isWhitespace }).map(String.init), at = w.firstIndex(of: "Do"), one = w.count <= 12 && w.filter({ $0 == "Do" }).count == 1; var s: CGPDFStreamRef?
  if one, let at, CGPDFDictionaryGetDictionary(d, "Resources", &res), CGPDFDictionaryGetDictionary(res!, "XObject", &xo), CGPDFDictionaryGetStream(xo!, String(w[at - 1].dropFirst()), &s), let x = CGPDFStreamCopyData(s!, &f), f == .jpegEncoded { try! (x as Data).write(to: URL(fileURLWithPath: "\(out)/\(n + 1).jpg")); print("page", n + 1, "picture taken out"); return }
  let b = p.bounds(for: .cropBox), W = 5477, H = Int((b.height * CGFloat(W) / b.width).rounded()), g = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!; g.setFillColor(CGColor(gray: 1, alpha: 1)); g.fill(CGRect(x: 0, y: 0, width: W, height: H)); g.interpolationQuality = .high; g.scaleBy(x: CGFloat(W) / b.width, y: CGFloat(H) / b.height); g.translateBy(x: -b.minX, y: -b.minY); p.draw(with: .cropBox, to: g)
  try! NSBitmapImageRep(cgImage: g.makeImage()!).representation(using: .jpeg, properties: [.compressionFactor: 0.95])!.write(to: URL(fileURLWithPath: "\(out)/\(n + 1).jpg")); print("page", n + 1, "drawn") } }
