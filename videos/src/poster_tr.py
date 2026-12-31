"""poster_tr.py id: cuts the Turkish poster at the moment that looks most like the English poster (drawing area only), with a steady caption."""
import subprocess, sys
import numpy as np
from PIL import Image
O, k = '../', sys.argv[1]
j = np.asarray(Image.open(O + k + '.jpg').convert('L').resize((320, 180), Image.BILINEAR)).astype(float)
b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{O}tr/{k}.mp4', '-vf', 'fps=5,scale=320:180:flags=bilinear', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(b, np.uint8).reshape(-1, 180, 320).astype(float)
e = ((a[:, 14:150] - j[14:150]) ** 2).mean((1, 2))
strip = np.maximum(a[:, 155:] - 40, 0).mean((1, 2))
steady = np.array([strip[i] > .3 and np.ptp(strip[max(i - 2, 0):i + 3]) < .05 for i in range(len(a))])
e = np.where(steady, e, 1e9)
c = np.nonzero(e < e.min() * 1.1 + .3)[0]
t = c[len(c) // 2] / 5
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', f'{O}tr/{k}.mp4', '-frames:v', '1', '-q:v', '4', f'{O}tr/{k}.jpg'], check=True)
print(f'  {k} poster at {t} s, difference {e.min():.1f}')
