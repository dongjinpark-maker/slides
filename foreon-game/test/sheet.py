import sys,glob; from PIL import Image
f=sorted(glob.glob(sys.argv[1]+'/*.jpg')); c=int(sys.argv[3]) if len(sys.argv)>3 else 2; w=2000//c; a=[Image.open(x) for x in f]; h=round(w*a[0].height/a[0].width); im=Image.new('RGB',(c*w,-(-len(f)//c)*h)); [im.paste(x.resize((w,h),Image.LANCZOS),(i%c*w,i//c*h)) for i,x in enumerate(a)]; im.save(sys.argv[2],quality=88)
