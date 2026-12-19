#!/usr/bin/env python3
# python3 build.py -> dist/index.html + resino-box.zip. Compresses src/img/*.jpg (600x800 q70) and inlines everything.
import base64,io,glob,os,zipfile
from PIL import Image
d=os.path.dirname(os.path.abspath(__file__));os.chdir(d)
def b64(f,w):
    im=Image.open(f).convert('RGB')
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    o=io.BytesIO();im.save(o,'JPEG',quality=72,optimize=True,progressive=True)
    return 'data:image/jpeg;base64,'+base64.b64encode(o.getvalue()).decode()
fs=sorted(glob.glob('src/img/*.jpg'));hero=[f for f in fs if f.endswith('hero.jpg')];cats=[f for f in fs if os.path.basename(f).startswith(('cat','comm'))]
im={os.path.basename(f)[:-4]:b64(f,640) for f in fs if f not in hero+cats}
js="const IMG={hero:'%s',cat:[%s],comm:[%s],i:{%s}};"%(b64(hero[0],900) if hero else '',','.join("'%s'"%(b64('src/img/cat%d.jpg'%i,640) if os.path.exists('src/img/cat%d.jpg'%i) else '') for i in range(4)),','.join("'%s'"%(b64('src/img/comm%d.jpg'%i,640) if os.path.exists('src/img/comm%d.jpg'%i) else '') for i in range(6)),','.join("%s:'%s'"%(k,v) for k,v in im.items()))
h=open('src/app.html').read().replace('/*IMG*/',js).replace('/*PRODUCTS*/',open('src/products.js').read())
os.makedirs('dist',exist_ok=True);open('dist/index.html','w').write(h)
with zipfile.ZipFile('resino-box.zip','w',zipfile.ZIP_DEFLATED) as z:
    for r,_,F in os.walk('.'):
        for f in F:
            p=os.path.join(r,f)
            if not p.endswith('.zip') and '__pycache__' not in p: z.write(p,'resino-box/'+p[2:])
print(len(h)//1024,'KB')
