# 가려진 면 버리기와 단계별 단순화 (chars.py 가 읽어 들인다)
def join(a,b): c=len(a['p']); r={k:np.concatenate([a[k],b[k]]) for k in('p','n','uv','bi','bw','m','t','f','ao')}; r['i']=np.concatenate([a['i'],b['i']+c]); return r
def sph(n): g=(1+5**.5)/2; k=np.arange(n); y=1-2*(k+.5)/n; r=np.sqrt(1-y*y); a=2*math.pi*k/g; return np.stack([r*np.cos(a),y,r*np.sin(a)],1)
def cull(o,nd=46):                                         # 어느 방향에서도 보이지 않는 면을 뺀다
    P,I=o['p'],o['i'].reshape(-1,3); lay=o['m'][:,0]; sh=(lay>=100)[I].any(1); t=BVHTree.FromPolygons([tuple(p) for p in P],[tuple(int(x) for x in q) for q in I[~sh]]); D=sph(nd); A,B,C=P[I[:,0]],P[I[:,1]],P[I[:,2]]; g=np.cross(B-A,C-A); ar=np.linalg.norm(g,axis=1); gn=g/np.maximum(ar,1e-12)[:,None]; keep=sh.copy(); rc=t.ray_cast
    for f in np.where(~sh)[0]:
        if ar[f]<1e-10: continue
        for w in((.34,.33,.33),(.8,.1,.1),(.1,.8,.1),(.1,.1,.8)):
            c=A[f]*w[0]+B[f]*w[1]+C[f]*w[2]; hit=False
            for d in D:
                s=gn[f]@d
                if abs(s)<.05: continue
                if rc(tuple(c+d*.0015+gn[f]*(.0006 if s>0 else -.0006)),tuple(d),.11)[0] is None: hit=True; break
            if hit: keep[f]=True; break
    I=I[keep]; v,j=np.unique(I,return_inverse=True); r={k:o[k][v] for k in('p','n','uv','bi','bw','m','t','f')}; r['i']=j.reshape(-1); print('가려진 면 제거',len(keep),'→',int(keep.sum())); return r
def decim(P,T,ratio):
    me=bpy.data.meshes.new('d'); me.from_pydata([tuple(p) for p in P],[],[tuple(int(x) for x in t) for t in T]); me.validate(); ob=bpy.data.objects.new('d',me); bpy.context.scene.collection.objects.link(ob); m=ob.modifiers.new('d','DECIMATE'); m.ratio=ratio; m.use_collapse_triangulate=True; e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles(); V=np.array([v.co[:] for v in e.vertices]); F=np.array([t.vertices[:] for t in e.loop_triangles]); bpy.data.objects.remove(ob); return V,F
def lods(o,targets=(4200,1000,260)):
    P,I=o['p'],o['i'].reshape(-1,3); I=I[~(o['m'][:,0]>=100)[I].any(1)]; key=np.round(P*2500).astype(int); _,fi,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1); T=inv[I]; ok=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,2]!=T[:,0]); T=T[ok]; I=I[ok]; WP=P[fi]; bv=BVHTree.FromPolygons([tuple(p) for p in P],[tuple(int(x) for x in q) for q in I]); out=[o]
    for li,tg in enumerate(targets):
        V,F=decim(WP,T,tg/len(T)); g=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); a=np.linalg.norm(g,axis=1); F=F[a>1e-9]; g=g[a>1e-9]; N=np.zeros_like(V); [np.add.at(N,F[:,i],g) for i in range(3)]; N=un(N); gn=un(g); cen=V[F].mean(1); D={k:[] for k in('p','n','uv','bi','bw','m','t','f','ao')}; idx={}; out_i=[]
        for f in range(len(F)):
            c0=cen[f]; h0=bv.find_nearest(tuple(c0)); src=I[h0[2]]; lay=o['m'][src[0]]
            for v in F[f]:
                x=V[v]; q=x*.72+c0*.28; h=bv.find_nearest(tuple(q)); s=I[h[2]]
                if o['m'][s[0],0]!=lay[0] or abs(o['m'][s[0],3]-lay[3])>.1: s=src
                A,B,C=P[s]; e1,e2,e=B-A,C-A,x-A; d11,d12,d22,b1,b2=e1@e1,e1@e2,e2@e2,e@e1,e@e2; de=d11*d22-d12*d12; b=(d22*b1-d12*b2)/de if de>1e-16 else 0.; c=(d11*b2-d12*b1)/de if de>1e-16 else 0.; w=np.array([1-b-c,b,c]); w=np.clip(w,-6,7); uv=w@o['uv'][s]; wc=np.clip(w,0,1); wc/=wc.sum(); nn=un(N[v]*.65+gn[f]*.35); k=(int(v),int(lay[0]),int(lay[3]*10),*(np.round(uv*14).astype(int) if li==0 else ()),*np.round(nn*(2.4 if li==0 else 1.4)).astype(int))
                if k not in idx:
                    idx[k]=len(D['p']); s2=I[bv.find_nearest(tuple(x))[2]]; aw={}
                    for z,y in zip(s2,(1/3,)*3):
                        for bb,ww in zip(o['bi'][z],o['bw'][z]): aw[int(bb)]=aw.get(int(bb),0)+ww*y
                    L=sorted(aw.items(),key=lambda e:-e[1])[:4]; L+=[(0,0.)]*(4-len(L)); zz=sum(e[1] for e in L); D['p'].append(x); D['n'].append(nn); D['uv'].append(uv); D['bi'].append([e[0] for e in L]); D['bw'].append([e[1]/zz for e in L]); D['m'].append(lay); D['t'].append(wc@o['t'][s]); D['f'].append(0); D['ao'].append(float(o['ao'][s].mean()))
                out_i.append(idx[k])
        r={k:np.array(v) for k,v in D.items()}; r['i']=np.array(out_i); out.append(r)
    return out
