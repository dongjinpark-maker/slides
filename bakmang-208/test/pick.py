# 고른 그림만 크게 붙인다: pick.py 결과이름 폭 열 이름/번호...
import sys,glob,os
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))+'/..'; o,w,c=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); I=[]
for a in sys.argv[4:]:
    n,k=a.split('/'); I.append(Image.open(sorted(glob.glob(f'{H}/work/play/{n}/{int(k):03d}*.jpg'))[0]))
h=int(w*I[0].height/I[0].width); O=Image.new('RGB',(w*c,h*((len(I)+c-1)//c)))
for k,i in enumerate(I): O.paste(i.resize((w,h),Image.LANCZOS),((k%c)*w,(k//c)*h))
O.save(f'{H}/work/play/{o}.jpg',quality=90)
