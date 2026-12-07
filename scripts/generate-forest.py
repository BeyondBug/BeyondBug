import random,math,pathlib
out=pathlib.Path(__file__).resolve().parent.parent / 'public' / 'forest'
for layer,count,color,seed in [('distant',24,'#1d3b2c',7),('midground',14,'#0c2018',12),('foreground',7,'#030a07',19)]:
 r=random.Random(seed); paths=[]
 def branch(x,y,length,angle,width,depth):
  ex=x+math.sin(angle)*length; ey=y-math.cos(angle)*length
  bend=r.uniform(-15,15)
  paths.append(f'<path d="M{x:.0f} {y:.0f} Q{(x+ex)/2+bend:.0f} {(y+ey)/2:.0f} {ex:.0f} {ey:.0f}" stroke-width="{width:.1f}"/>')
  if depth>0:
   branch(ex,ey,length*r.uniform(.59,.78),angle+r.uniform(-.12,.12),width*.65,depth-1)
   for side in [-1,1]:
    branch(ex,ey,length*r.uniform(.4,.67),angle+side*r.uniform(.4,.85),width*.5,depth-1)
 for i in range(count):
  x=(i+.3)*1600/count+r.uniform(-70,70)
  if layer=='foreground' and 430<x<1170:continue
  h=r.uniform(170,310) if layer=='distant' else r.uniform(250,390)
  branch(x,1040,h,r.uniform(-.15,.15),r.uniform(8,18) if layer=='distant' else r.uniform(22,43),4)
 out.joinpath(layer+'.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1100" preserveAspectRatio="xMidYMax slice">'+f'<g fill="none" stroke="{color}" stroke-linecap="round">'+''.join(paths)+'</g></svg>')
# original ferns in foreground, without raster downloads
paths=[]
for side in [-1,1]:
 for i in range(10):
  x=800+side*(320+i*54); y=1050; tipx=x-side*100; tipy=820-i%3*70
  paths.append(f'<path d="M{x} {y} Q{x-side*15} {tipy+30} {tipx} {tipy}" fill="none" stroke="#142d1e" stroke-width="3"/>')
  for j in range(14):
   t=j/14; cx=x+(tipx-x)*t; cy=y+(tipy-y)*t
   for s in [-1,1]:
    dx=s*math.sin(t*math.pi)*48
    paths.append(f'<path d="M{cx} {cy} Q{cx+dx} {cy-30} {cx+dx*1.25} {cy-18} Q{cx+dx} {cy+7} {cx} {cy}" fill="#10291c"/>')
out.joinpath('ferns.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1100" preserveAspectRatio="xMidYMax slice">'+''.join(paths)+'</svg>')
