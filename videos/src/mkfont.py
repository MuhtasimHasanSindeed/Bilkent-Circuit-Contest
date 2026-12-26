from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as inst
from fontTools.merge import Merger
F='../../vendor/fonts/'
for w,n in((450,'Regular'),(700,'Bold')):
    ps=[]
    for part in('latin','latin-ext'):
        f=TTFont(F+f'atkinson-hyperlegible-next-{part}-wght-normal.woff2'); f=inst(f,{'wght':w}); f.flavor=None
        if part=='latin':
            c=f.getBestCmap(); print({ch:ord(ch) in c for ch in 'Ωµτ√·×−→≈½ΔĞşı²²'})
        ps.append(f)
    f=ps[0]
    for r in f['name'].names:
        if r.nameID in(1,16): r.string='BCC Sans'
        if r.nameID in(2,17): r.string=n
        if r.nameID==4: r.string='BCC Sans '+n
        if r.nameID==6: r.string='BCCSans-'+n
    f['OS/2'].usWeightClass=400 if n=='Regular' else 700
    f['OS/2'].fsSelection=64 if n=='Regular' else 32
    f['head'].macStyle=0 if n=='Regular' else 1
    f.save(f'/root/.fonts/BCCSans-{n}.ttf')
