# prints each picture into the run's log as text, so nothing is kept as a file
import base64, glob, os
for f in sorted(glob.glob('out/*.jpg')):
    n = os.path.basename(f); s = base64.b64encode(open(f, 'rb').read()).decode()
    print('IMGSTART', n, len(s))
    for i in range(0, len(s), 6000): print('IMG', n, s[i:i + 6000])
