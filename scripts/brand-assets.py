"""Render the existing code-drawn social card using the central CSS palette.
Logo files and all photographs are deliberately retained pending logo approval.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import re
source=Path('src/brand-tokens.css').read_text(encoding='utf-8-sig')
palette=dict(re.findall(r'--brand-([\w-]+):\s*(#[0-9A-Fa-f]{6})',source))
img=Image.new('RGB',(1200,630),palette['ivory'])
d=ImageDraw.Draw(img)
regular='C:/Windows/Fonts/arial.ttf'
bold='C:/Windows/Fonts/arialbd.ttf'
d.rectangle((65,65,75,77),fill=palette['orange'])
d.text((90,59),'DERAVIN GLOBAL LTD.',font=ImageFont.truetype(bold,20),fill=palette['burgundy'])
d.text((65,170),'Build your digital presence.',font=ImageFont.truetype(regular,65),fill=palette['deep-burgundy'])
d.text((65,260),'Unlock new opportunities.',font=ImageFont.truetype(regular,65),fill=palette['burgundy'])
d.line((65,440,1135,440),fill=palette['orange'],width=2)
d.text((65,485),'CLARITY.  VISIBILITY.  OPPORTUNITY.',font=ImageFont.truetype(regular,22),fill=palette['burgundy'])
img.save('public/deravin-social.png',optimize=True)
