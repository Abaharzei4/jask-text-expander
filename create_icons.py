from PIL import Image, ImageDraw
import os

os.chdir(r'c:\xampp\htdocs\lab\ex firefox')
os.makedirs('icons', exist_ok=True)

# Create 48x48 icon
img48 = Image.new('RGB', (48, 48), color='#4ECDC4')
draw48 = ImageDraw.Draw(img48)
draw48.rectangle([(8, 5), (40, 43)], outline='white', width=2)
draw48.line([(12, 15), (36, 15)], fill='white', width=1)
draw48.line([(12, 22), (36, 22)], fill='white', width=1)
draw48.line([(12, 29), (36, 29)], fill='white', width=1)
img48.save('icons/icon-48.png')

# Create 96x96 icon
img96 = Image.new('RGB', (96, 96), color='#4ECDC4')
draw96 = ImageDraw.Draw(img96)
draw96.rectangle([(16, 10), (80, 86)], outline='white', width=3)
draw96.line([(24, 30), (72, 30)], fill='white', width=2)
draw96.line([(24, 44), (72, 44)], fill='white', width=2)
draw96.line([(24, 58), (72, 58)], fill='white', width=2)
img96.save('icons/icon-96.png')

print('Icons created successfully!')
