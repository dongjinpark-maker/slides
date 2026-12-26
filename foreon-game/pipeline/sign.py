# 글자판: 동 번호, 이름표 → work/tx/sign.png + work/sign.json (uv 자리, 가로세로 비)
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from PIL import Image,ImageDraw,ImageFont; import json; from geo import H
F=os.path.expanduser('~/claude_work/tools/gamekit/src/fonts/'); W=2048
def font(sz,w=700,f='NotoSansKR[wght].ttf'):
    t=ImageFont.truetype(F+f,sz)
    if 'wght' in f: t.set_variation_by_axes([w])
    return t
ZN=json.load(open(H+'/ref/zone.json'))
IT=[(k,k,104,600) for k in sorted(ZN)]+[('FOREON','FOREON',150,500),('OLYMPIC PARK','OLYMPIC PARK',84,400),('tea','FOREON TEA HOUSE',84,500),('kids','어린이집',84,700),('fit','FITNESS',96,700),('gymk','체육관',96,700),('lib','중앙도서관',96,700),('school','위례초등학교',110,800),('school1','둔촌초등학교',110,800),('st','FOREON STATION 5',110,700),('st2','둔촌동역',110,800),('st9','둔촌오륜역',110,800),('P','P',150,800),('exit1','1',150,800),('horizon','HORIZON',120,300),('35','35F SKY LOUNGE',84,500),('ev','▲ 35층 스카이라운지',84,700),('cafe','COFFEE · TEA',84,600),
 ('hu','휴휴원',84,700),('jin','둔촌진경원',84,700),('mir','투영의 정원',84,700),('nat','네이처가든',84,700),('mos','모자이크가든',84,700),('mem','메모리얼가든',84,700),('man','만추원',84,700),('for','포레스트웨이가든',84,700),('str','스트림웨이가든',84,700),('ye','예원',84,700),('dang','당산나무',84,700),('map','단지 안내',84,700),('in','IN',84,800),('out','OUT',84,800),('gallery','포레온 플라자',84,700),('slow','천천히 SLOW',84,800)]
if __name__=='__main__':
    im=Image.new('L',(W,W),0); d=ImageDraw.Draw(im); x=y=8; rh=0; J={}
    for k,t,s,w in IT:
        f=font(s,w); b=d.textbbox((0,0),t,font=f); tw,th=b[2]-b[0]+12,b[3]-b[1]+12
        if x+tw>W-8: x=8; y+=rh+8; rh=0
        d.text((x+6-b[0],y+6-b[1]),t,font=f,fill=255); J[k]=[x/W,y/W,(x+tw)/W,(y+th)/W,tw/th]; x+=tw+8; rh=max(rh,th)
    print('높이',y+rh); im.save(H+'/work/tx/sign.png'); json.dump(J,open(H+'/work/sign.json','w'))
