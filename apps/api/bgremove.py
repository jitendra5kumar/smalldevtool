import sys
from PIL import Image, ImageOps
from rembg import new_session, remove

input_path = sys.argv[1]
output_path = sys.argv[2]

with Image.open(input_path) as img:
    img = ImageOps.exif_transpose(img)
    if max(img.size) > 1600:
        img.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    session = new_session("u2net")
    result = remove(img, session=session)
    result.save(output_path, format="PNG", compress_level=6)
