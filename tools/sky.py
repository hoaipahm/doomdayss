import numpy as n
from scipy.ndimage import map_coordinates
from PIL import Image
rng=n.random.default_rng(123)
W,H=3000,1350
y,x=n.mgrid[0:H,0:W].astype('f')
x=(x-W/2)/1200
y=(H*.5-y)/1200-.167
r=n.hypot(x,y)
a=n.arctan2(y,x)
def noise(x,y,f):
 g=rng.standard_normal((256,256),dtype='f')
 return map_coordinates(g,[y*f+100,x*f+100],mode='wrap',order=1)
def fb(x,y,f,octs=8):
 return sum(noise(x,y,f*2**i)*.56**i for i in range(octs))
def sat(z):return n.clip(z,0,1)
def exp(v):return n.exp(-abs(v))
def smooth(q):return sat(q)**2*(3-2*sat(q))
w=fb(x,y,6)
v=fb(x+0.042*w,y*1.28+.054*w,6)
s=fb(x+.035*v,y*1.4+.029*v,10)
q=v*.42+s*.45+w*.2
lit=exp((y+.23)*6)*.84+1.13*exp((r-.112)*7)
lit*=1-.55*smooth((abs(x)-.32)*2)
rim=smooth((q+.98)*1.5)
turb=fb(n.cos(a),n.sin(a),4)
fire=exp((r-.112)*32)*(.85+turb*.29+w*.12)
lum=lit*(.13+.75*rim+.24*sat(s+.3)+.09*v)*(.84+.14*s)+fire
lum+=lit*(.1+.14*noise(x,y,18))*exp((y+.27)*13)
lum=n.maximum(.008,lum)
# the eclipsed disk and irregular corona
d=r-.108
cor=exp((d+.00095*turb)*315)*1.65+exp((d+.0014*turb)*85)*.49
lum=lum*smooth((d+.002)*500)+cor+.007
lum+=sat(-d*100)*(.018+.014*w)
lum+=rng.standard_normal(r.shape,dtype='f')*.011
rgb=n.stack([lum**2*.24+lum*.09,lum*.88,lum*.54+lum**2*.073],axis=2)
rgb=n.nan_to_num(rgb)
out=sat(rgb*.90)
out=out*255
Image.fromarray(out.astype('uint8')).save("assets/sky.jpg",quality=94)
