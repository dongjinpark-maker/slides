# 찍은 그림을 한 장으로 모은다: tile.py 이름 [칸 폭] [열] [시작] [끝] [간격]
import sys, glob, os
from PIL import Image, ImageDraw
n=sys.argv[1]; w=int(sys.argv[2]) if len(sys.argv)>2 else 520; c=int(sys.argv[3]) if len(sys.argv)>3 else 3; a=int(sys.argv[4]) if len(sys.argv)>4 else 0; b=int(sys.argv[5]) if len(sys.argv)>5 else 999; st=int(sys.argv[6]) if len(sys.argv)>6 else 1
H=os.path.dirname(os.path.abspath(__file__))+'/..'; F=sorted(glob.glob(f'{H}/work/play/{n}/*.jpg'))[a:b:st]; I=[Image.open(f) for f in F]; h=int(w*I[0].height/I[0].width); R=(len(I)+c-1)//c; O=Image.new('RGB',(w*c,h*R)); d=ImageDraw.Draw(O)
for k,i in enumerate(I): O.paste(i.resize((w,h),Image.LANCZOS),((k%c)*w,(k//c)*h)); d.text(((k%c)*w+4,(k//c)*h+2),os.path.basename(F[k])[:-4],fill=(255,255,0))
O.save(f'{H}/work/play/{n}.jpg',quality=88); print(len(I),O.size)
