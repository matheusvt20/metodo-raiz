import AppKit
import CoreImage
import Vision

enum RemoveBackgroundError: Error {
  case invalidArguments
  case failedToLoadImage
  case missingMaskObservation
  case failedToCreateMask
  case failedToCreateOutput
  case failedToWriteImage
}

let arguments = CommandLine.arguments

guard arguments.count == 3 else {
  throw RemoveBackgroundError.invalidArguments
}

let inputURL = URL(fileURLWithPath: arguments[1])
let outputURL = URL(fileURLWithPath: arguments[2])

guard
  let sourceImage = NSImage(contentsOf: inputURL),
  let tiffData = sourceImage.tiffRepresentation,
  let bitmap = NSBitmapImageRep(data: tiffData),
  let cgImage = bitmap.cgImage
else {
  throw RemoveBackgroundError.failedToLoadImage
}

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
try handler.perform([request])

guard let observation = request.results?.first else {
  throw RemoveBackgroundError.missingMaskObservation
}

let maskBuffer = try observation.generateScaledMaskForImage(forInstances: observation.allInstances, from: handler)
let originalCI = CIImage(cgImage: cgImage)
let maskCI = CIImage(cvPixelBuffer: maskBuffer)

let transparentBackground = CIImage(
  color: .clear
).cropped(to: originalCI.extent)

guard
  let blendFilter = CIFilter(
    name: "CIBlendWithMask",
    parameters: [
      kCIInputImageKey: originalCI,
      kCIInputBackgroundImageKey: transparentBackground,
      kCIInputMaskImageKey: maskCI,
    ]
  ),
  let outputCI = blendFilter.outputImage
else {
  throw RemoveBackgroundError.failedToCreateMask
}

let ciContext = CIContext()
guard let outputCG = ciContext.createCGImage(outputCI, from: originalCI.extent) else {
  throw RemoveBackgroundError.failedToCreateOutput
}

let outputRep = NSBitmapImageRep(cgImage: outputCG)
outputRep.size = sourceImage.size

guard let pngData = outputRep.representation(using: .png, properties: [:]) else {
  throw RemoveBackgroundError.failedToWriteImage
}

try pngData.write(to: outputURL)
