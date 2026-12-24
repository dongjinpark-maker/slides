# 음악 → assets/music. 전쟁 북과 뜯는 현 위에 신시사이저 저음을 얹는다. 악기는 장판에서 만든 것을 가져온다
import os, sys, concurrent.futures as cf
OLD=os.path.expanduser('~/claude_work/changban-2208/pipeline/music.py'); s=open(OLD).read(); s=s[:s.index('def explore():')]; exec(s.replace("os.path.dirname(__file__)+'/..'","os.path.dirname(os.path.abspath(sys.argv[0]))+'/..'").replace("os.path.dirname(os.path.abspath(__file__))","os.path.dirname(os.path.abspath(sys.argv[0]))"))
D=[(38,50,57,65),(34,46,53,62),(36,48,55,64),(33,45,52,60)]
def big(v=1.): return taiko(v,50,1.5)
def title():                                               # 낮은 신시 한 음과 느린 북, 현 한 줄
    q=Track(66,16,seed=5)
    for b in range(0,16,4): c=D[b//4]; q.put(pad(c[1:],16*q.b,520,2.5,b),b*4,.8,0,.6); q.put(sub(c[0],15.6*q.b),b*4,.6); [q.put(bass(c[0]+12,.24,420,.7),b*4+k*.5,.16,(-.4,.4)[k%2],.5) for k in range(32) if k%8 in(0,3,6)]
    for t,n,d in((2,74,3),(5,72,1),(6,69,4),(12,67,2),(14,69,3),(18,65,3),(21,67,1),(22,69,4),(28,72,2),(30,74,3),(34,77,3),(37,74,1),(38,72,4),(44,69,2),(46,67,2),(48,69,5),(56,62,4)): q.put(zheng(n,d*q.b+1.5,.5,2 if n in(67,72) else 0),t,.6,.15 if n>70 else -.2,.6)
    for b in range(0,64,8): q.put(big(.8),b,.55,0,.6); q.put(big(.5),b+1.5,.4,.1,.6)
    q.put(gong(6.),0,.4,0,.8); q.out('title')
def ride():                                                # 돌격: 말 달리는 셋잇단 북에 신시 저음이 따라붙는다
    q=Track(130,32,seed=7)
    for b in range(128):
        k=b//16; full=b>=32; c=D[(b//8)%4]
        for o,v in((0,1.),(1/3,.35),(2/3,.6)): q.put(tom(v*(.8 if full else .55),92 if o else 78),b+o,.55,(-.3,.0,.3)[int(o*3+.1)],.3)
        if b%4==0 or (full and b%4==2): q.put(big(1.),b,.75 if full else .5,0,.45)
        if full:
            for o in(0,1/3,2/3): q.put(bass(c[0]+(0 if o<.6 else 12),.13,620+260*(b%16)/16,1.,1.2),b+o,.30,0,.12)
            b%2==1 and q.put(snare(.7),b,.32,.1,.3)
    for b in range(0,128,8): c=D[(b//8)%4]; q.put(pad(c[1:]+(c[1]+12,),8*q.b,700 if b<32 else 1300,.5,b),b,.9,0,.5)
    H=[(32,74,3),(35,77,1),(36,79,2),(38,77,2),(40,74,4),(46,72,1),(47,74,1),(48,77,3),(51,79,1),(52,81,4),(56,79,4),(60,77,2),(62,74,2),(64,81,3),(67,84,1),(68,86,4),(72,84,2),(74,81,2),(76,79,4),(80,77,3),(83,79,1),(84,81,4),(88,79,2),(90,77,2),(92,74,4),(96,86,4),(100,84,4),(104,81,4),(108,79,4),(112,81,8),(120,79,4),(124,77,4)]
    for t,n,d in H: q.put(flute(n-12,d*q.b,.8,slide=-1.5),t,.55,.1,.7); q.put(saw_(n-12,d*q.b),t,.26,-.1,.5)
    q.out('ride')
def saw_(n,d): t=T(d+.2); y=saw(hz(n)*(1+.004*np.sin(2*np.pi*5*t)),d+.2,24)+saw(hz(n)*1.006,d+.2,24); return lp(y,2200)*np.clip(t/.04,0,1)*np.clip((d+.2-t)/.2,0,1)*.4
def fight():                                               # 걸어서 싸울 때: 무거운 네 박 북과 톱니 저음
    q=Track(118,32,seed=9); P=[0,.75,1.5,2,2.75,3.25]
    for bar in range(32):
        c=D[(bar//2)%4]; b=bar*4; hot=bar>=8
        for o in P: q.put(big(1. if o in(0,2) else .6),b+o,.7,0,.4)
        for k in range(8): q.put(tom(.5 if k%2 else .3,130-10*(k%3)),b+k*.5,.4,.5-.14*k,.3)
        for k in range(8): (hot or k%4==0) and q.put(bass(c[0]+(12 if k in(3,6) else 0),.20,520+60*(bar%8),1.,1.3),b+k*.5,.32,0,.10)
        hot and [q.put(snare(.8),b+o,.38,.05,.3) for o in(1,3)]; bar%2==0 and q.put(pad(c[1:],8*q.b,900,.4,bar),b,.75,0,.5)
        if bar%8==7: [q.put(tom(.7+.1*k,80+18*k),b+2+k*.25,.6,-.4+.1*k,.4) for k in range(8)]
    for r in(8,24):
        for t,n,d in((0,69,1.5),(1.5,72,.5),(2,74,2),(4,72,1),(5,69,1),(6,67,2),(8,69,1.5),(9.5,65,.5),(10,67,2),(12,62,3),(16,74,1.5),(17.5,77,.5),(18,79,2),(20,77,1),(21,74,1),(22,72,2),(24,74,1),(25,72,1),(26,69,2),(28,67,1),(29,69,3)): q.put(zheng(n,d*q.b+.8,.75),r*4+t,.62,-.2,.4); q.put(saw_(n-12,d*q.b),r*4+t,.24,.2,.4)
    for t,n,d in((64,81,6),(72,79,4),(76,77,4),(80,74,8),(88,77,4),(92,79,4)): q.put(flute(n,d*q.b,.5,slide=-1),t,.5,.25,.8)
    q.out('fight')
def boss():
    q=Track(142,32,seed=11); E=[(38,50,57,63),(39,51,58,63),(36,48,55,63),(33,45,52,61)]
    for bar in range(32):
        c=E[(bar//2)%4]; b=bar*4
        for o,v in((0,1.),(1,.5),(1.5,.8),(2.5,1.),(3.5,.6)): q.put(big(v),b+o,.7,0,.35)
        for k in range(16): q.put(bass(c[0]+(12 if k%8 in(3,6,7) else 0),.10,700+500*np.sin(bar*.4),1.1,1.5),b+k*.25,.27,0,.08); k%2 and q.put(hat(.8),b+k*.25,.3,.3,.1)
        [q.put(snare(1.),b+o,.45,0,.3) for o in(1,3)]; bar%2==0 and q.put(pad(c[1:],8*q.b,1200,.2,bar),b,.8,0,.4)
        if bar%4==3: [q.put(tom(.8,70+14*k),b+3+k*.25,.7,-.3+.2*k,.4) for k in range(4)]
    for r in(4,20):
        for t,n,d in((0,74,1),(1,75,1),(2,74,1),(3,69,1),(4,70,2),(6,69,2),(8,67,1),(9,69,1),(10,70,1),(11,72,1),(12,74,4),(16,79,1),(17,77,1),(18,75,1),(19,74,1),(20,75,2),(22,72,2),(24,74,1),(25,70,1),(26,69,2),(28,66,2),(30,69,2),(32,74,8)): q.put(saw_(n-12,d*q.b),r*4+t,.34,.1,.4); q.put(zheng(n,d*q.b+.5,.8),r*4+t,.5,-.3,.4)
    q.out('boss')
def end():
    q=Track(72,16,seed=13)
    for b in range(0,16,2): c=[(38,50,57,62),(34,46,53,62),(41,53,57,60),(36,48,55,64)][b//2%4]; q.put(pad(c[1:],8*q.b,1100,1.2,b),b*4,.95,0,.6); q.put(sub(c[0],7.7*q.b),b*4,.6); q.put(big(.9),b*4,.6,0,.6); q.put(big(.5),b*4+3,.4,0,.6)
    for r in(0,32):
        for t,n,d in((0,74,3),(3,77,1),(4,79,3),(7,81,1),(8,84,4),(12,81,2),(14,79,2),(16,77,3),(19,79,1),(20,81,3),(23,79,1),(24,77,2),(26,74,2),(28,72,1),(29,74,3)): q.put(flute(n-(0 if r else 12),d*q.b,.7,slide=-1),r+t,.55,.1,.8); q.put(zheng(n-12,d*q.b+1.2,.5),r+t,.5,-.2,.5)
    q.out('end')
F_={k:globals()[k] for k in('title','ride','fight','boss','end')}
def go(n): F_[n]()
if __name__=='__main__':
    with cf.ProcessPoolExecutor(5) as e: list(e.map(go,sys.argv[1:] or list(F_)))
