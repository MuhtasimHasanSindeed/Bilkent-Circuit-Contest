"""BCC Sans for the English videos (latin file only) and BCC Sans TR for the Turkish ones (latin + latin-ext: ğ ı İ ş).
Run from videos/src. `python3 mkfont.py` makes both, `python3 mkfont.py tr` only the Turkish pair."""
import sys, tempfile
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as inst
from fontTools.merge import Merger
F='../../vendor/fonts/'
def part(p,w):
    f=TTFont(F+f'atkinson-hyperlegible-next-{p}-wght-normal.woff2'); f=inst(f,{'wght':w}); f.flavor=None
    return f
def name(f,fam,n):
    ps=fam.replace(' ','')+'-'+n
    for r in f['name'].names:
        if r.nameID in(1,16): r.string=fam
        if r.nameID in(2,17): r.string=n
        if r.nameID==4: r.string=fam+' '+n
        if r.nameID==6: r.string=ps
        if r.nameID==3: r.string=ps
    f['OS/2'].usWeightClass=400 if n=='Regular' else 700
    f['OS/2'].fsSelection=64 if n=='Regular' else 32
    f['head'].macStyle=0 if n=='Regular' else 1
    f.save(f'/root/.fonts/{ps}.ttf')
for w,n in((450,'Regular'),(700,'Bold')):
    if sys.argv[1:]!=['tr']: name(part('latin',w),'BCC Sans',n)
    t=[]
    for p in('latin','latin-ext'):
        f=part(p,w)
        for x in('GSUB','GPOS','GDEF','STAT','HVAR','gasp','DSIG'):
            if x in f: del f[x]
        t.append(tempfile.mktemp('.ttf')); f.save(t[-1])
    f=Merger().merge(t); c=f.getBestCmap()
    assert all(ord(x) in c for x in 'çğıİöşüÇĞÖŞÜâ’')
    name(f,'BCC Sans TR',n)
