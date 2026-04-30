import os
import subprocess

directory = r"c:\Users\abish_pnsgm5q\Desktop\nanmugaiv2\src\assets"

files = [
    "IMG_4015 2.MOV",
    "IMG_5930.MOV",
    "IMG_7827.mov",
    "VID_20251115_110901980 2.MP4",
    "VID_20251115_111854030.MP4"
]

for file in files:
    input_path = os.path.join(directory, file)
    name, ext = os.path.splitext(file)
    output_path = os.path.join(directory, f"{name}_opt.mp4")
    
    if not os.path.exists(input_path):
        print(f"File not found: {input_path}")
        continue
        
    cmd = [
        "ffmpeg", "-y", "-i", input_path,
        "-vf", "scale=-2:640",  # Resize to 640p height, keep aspect ratio
        "-vcodec", "libx264", "-crf", "28",  # Compress significantly
        "-preset", "fast",
        "-an",  # Remove audio since they function as display GIFs
        output_path
    ]
    print(f"Compressing {file}...")
    subprocess.run(cmd)

print("All done!")
