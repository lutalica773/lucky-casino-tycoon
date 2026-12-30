import os
from PIL import Image, ImageDraw
os.makedirs('res/mipmap-xxxhdpi', exist_ok=True)
im=Image.new('RGB',(192,192),'#0b1020');d=ImageDraw.Draw(im)
d.rounded_rectangle((8,8,184,184),36,fill='#7a1020',outline='#ffd34a',width=6)
d.ellipse((46,46,146,146),fill='#ffd34a',outline='#b88a00',width=5)
d.ellipse((62,62,130,130),fill='#e8334a')
d.polygon([(96,70),(105,92),(128,92),(110,106),(117,128),(96,115),(75,128),(82,106),(64,92),(87,92)],fill='#fff3b0')
im.save('res/mipmap-xxxhdpi/ic_launcher.png')
