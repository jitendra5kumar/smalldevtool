"""Cuts the subject out of a photo: bgremove.py <input> <output> [max side in pixels]

The extension of the output (.png or .webp) decides the format. Exit code 3: no subject found.
The model is IS-Net (general use, Apache 2.0). BGREMOVE_MODEL holds its path.
"""
import os
import sys

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageOps

MODEL = os.environ.get("BGREMOVE_MODEL", "/app/models/isnet-general-use.onnx")
MODEL_SIDE = 1024
NO_SUBJECT = 3


def find_subject(image):
    """How much each pixel belongs to the subject, from 0 to 1."""
    options = ort.SessionOptions()
    options.intra_op_num_threads = int(os.environ.get("OMP_NUM_THREADS", "2"))
    # Slightly slower, but needs far less memory.
    options.enable_cpu_mem_arena = False
    options.enable_mem_pattern = False
    session = ort.InferenceSession(MODEL, options, providers=["CPUExecutionProvider"])
    small = np.asarray(image.resize((MODEL_SIDE, MODEL_SIDE), Image.Resampling.LANCZOS), dtype=np.float32)
    small = small / max(small.max(), 1) - 0.5
    mask = session.run(None, {session.get_inputs()[0].name: small.transpose(2, 0, 1)[None]})[0].squeeze()
    if mask.max() < 0.5:
        sys.exit(NO_SUBJECT)
    mask = (mask - mask.min()) / (mask.max() - mask.min())
    full = np.asarray(Image.fromarray(mask).resize(image.size, Image.Resampling.BICUBIC))
    # Removes the faint haze around the subject and closes faint holes in it.
    return np.clip((full - 0.06) / 0.88, 0, 1)


def blur(values, radius):
    """Mean of the square around each pixel."""
    width = 2 * radius + 1
    for axis in (0, 1):
        pad = [(0, 0)] * values.ndim
        pad[axis] = (radius + 1, radius)
        total = np.cumsum(np.pad(values, pad, mode="edge"), axis=axis, dtype=np.float64)
        length = total.shape[axis]
        values = ((np.take(total, range(width, length), axis) - np.take(total, range(length - width), axis)) / width).astype(np.float32)
    return values


def clean_edges(image, alpha):
    """Edge pixels are a mix of subject and old background. Takes the background colour out of them."""
    scale = min(1, 800 / max(image.size))
    size = tuple(max(1, round(side * scale)) for side in image.size)
    small = np.asarray(image.resize(size, Image.Resampling.BOX), dtype=np.float32) / 255
    weight = np.asarray(Image.fromarray(alpha).resize(size, Image.Resampling.BOX))[..., None]
    radius = max(2, max(size) // 40)
    subject = blur(small * weight, radius) / (blur(weight, radius) + 1e-5)
    backdrop = blur(small * (1 - weight), radius) / (blur(1 - weight, radius) + 1e-5)

    pixels = np.asarray(image, dtype=np.float32) / 255
    result = np.empty(pixels.shape, dtype=np.uint8)
    for channel in range(3):
        near, far = (np.asarray(Image.fromarray(plane[..., channel]).resize(image.size, Image.Resampling.BILINEAR)) for plane in (subject, backdrop))
        colour = near + alpha * (pixels[..., channel] - alpha * near - (1 - alpha) * far)
        result[..., channel] = np.clip(colour, 0, 1) * 255 + 0.5
    result[alpha == 0] = 0
    return result


def main():
    source, target = sys.argv[1], sys.argv[2]
    max_side = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGBA")
    image.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)
    existing = np.asarray(image.getchannel("A"), dtype=np.float32) / 255
    backing = Image.new("RGBA", image.size, "white")
    backing.alpha_composite(image)
    image = backing.convert("RGB")

    alpha = (find_subject(image) * existing).astype(np.float32)
    pixels = np.dstack([clean_edges(image, alpha), (alpha * 255 + 0.5).astype(np.uint8)])
    result = Image.fromarray(pixels)
    if target.endswith(".webp"):
        result.save(target, quality=93, method=4)
    else:
        result.save(target, compress_level=6)


if __name__ == "__main__":
    main()
