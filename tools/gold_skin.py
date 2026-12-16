#!/usr/bin/env python3
"""Acabamento das skins douradas (o mesmo das douradas da v12: traços pretos intactos,
ouro reluzente com duas faixas de reflexo diagonais, brilho de relevo nas bordas, 720x514).
Uso (na raiz do repositório):
  python3 tools/gold_skin.py CHAVE_DA_ARTE saida.webp [chave_da_carta]
CHAVE_DA_ARTE é a chave da imagem no index.html (ex.: atlas, ou uma skin sk_...).
A chave da carta só liga os ajustes especiais (brobos, vrar, mago, etc.).
Use 'escura' quando a roupa da arte for escura e o ouro sair fechado demais."""
import base64,io,re,sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,binary_erosion,binary_dilation,label

def arte(key,html='index.html'):
    s=open(html,encoding='utf-8').read()
    m=re.search(r'["\']?\b%s\b["\']?\s*:\s*"data:image/\w+;base64,([^"]+)"'%re.escape(key),s)
    if not m:raise SystemExit('arte não encontrada: '+key)
    return Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGBA')

def lerp(c1,c2,t):return np.array(c1)[None,None,:]*(1-t[...,None])+np.array(c2)[None,None,:]*t[...,None]

def dourar(im,k='',S=2):
    a=np.array(im.resize((im.width*S,im.height*S),Image.LANCZOS)).astype(float)
    H,W=a.shape[:2]
    R,G,B=a[...,0],a[...,1],a[...,2]
    L=R*.299+G*.587+B*.114
    op=a[...,3]>128
    mx=np.maximum(np.maximum(R,G),B);mn=np.minimum(np.minimum(R,G),B)
    eye=(R>180)&(G<150)&(B<110)&(R-G>70) if k=='brobos' else np.zeros_like(op)
    deep=np.zeros((H,W))
    if (op&(L>=60)).sum()<1500 and k!='vrar':      # silhueta escura
        stroke=op&~binary_erosion(op,iterations=4*S)
    else:
        thr={'salamandra':28,'hipo':28,'mago':22,'magoe':30,'vrar':12}.get(k,60)
        stroke=op&(L<thr)&(((mx-mn)<45)|(k in ('mago','vrar')))
        thick=binary_dilation(binary_erosion(stroke,iterations=5*S),iterations=5*S)&stroke
        thick&=L>25                                 # preto de verdade nunca é tocado
        stroke=stroke&~thick
        if k=='cresciboca':
            deep=gaussian_filter((thick|(op&(L<110)&~stroke&(L>=60))).astype(float),0.8*S)
    # remove franja clara fora do contorno
    lab,_=label(~stroke)
    fora=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    franja=op&np.isin(lab,list(fora))&~binary_erosion(op,iterations=3*S)&(L>130)&~stroke
    a[...,3]=np.where(franja,0,a[...,3]);op=a[...,3]>128
    interior=op&~stroke
    # relevo de metal (luz de cima/esquerda)
    m=gaussian_filter(interior.astype(float),3.0*S)
    gy,gx=np.gradient(m)
    bevel=np.clip((-gx*0.7-gy*0.7)*9*S,-1,1)
    yy,xx=np.mgrid[0:H,0:W]
    base=np.clip(1-(xx/W*0.6+yy/H*0.9),0,1)
    # tom por região: escuro da arte = ouro fundo, claro = ouro claro
    Ls=gaussian_filter(L,0.8*S)
    if k=='magoe':Ls=np.minimum(Ls,175)
    if k=='vrar':Ls=np.clip(40+(Ls-10)*5,0,255)
    if k=='escura':Ls=np.clip(Ls+120,0,235)   # arte de roupa escura: mesmo amarelo das outras
    tone=np.clip((Ls-35)/200,0,1)**0.8
    gold=lerp((212,140,10),(255,228,105),np.clip(0.18+0.62*tone+0.20*base,0,1))
    # O BRILHO: duas faixas de reflexo diagonais
    d=xx/W*0.7+yy/H*0.9
    sh=np.clip(np.exp(-((d-0.62)/0.07)**2)*0.75+np.exp(-((d-0.30)/0.03)**2)*0.5,0,1)
    gold=gold*(1-sh[...,None])+np.array([255,250,200.])*sh[...,None]
    gold=gold+np.clip(bevel,0,1)[...,None]*np.array([40,45,60.])-np.clip(-bevel,0,1)[...,None]*np.array([30,40,15.])
    hl=np.clip((L-200)/55,0,1)*(0.0 if k=='magoe' else 0.25)
    gold=gold*(1-hl[...,None])+np.array([255,248,190.])*hl[...,None]
    def sm(mk):return np.clip(gaussian_filter(mk.astype(float),0.6*S),0,1)[...,None]
    def pinta(mk,cor):
        nonlocal gold
        t=sm(mk);gold=gold*(1-t)+cor*t
    if k in ('salamandra','hipo','cresciboca','guardi','magoe','vrar'):
        pinta(op&(R>190)&(G>160)&(B<140)&~stroke,np.array([255,240,150.]))
        if k=='cresciboca':pinta(op&(B>R+35)&(B>G+10)&(L>50)&~stroke,np.array([165,100,12.]))
        if k=='guardi':
            mag=op&(R>170)&(B>110)&(G<110)&~stroke
            pinta(mag,np.array([95,48,6.]))
            pinta(op&(R>190)&(B>150)&(G>130)&(G<215)&~mag&~stroke,np.array([255,236,140.]))
        if k=='vrar':pinta(op&(L>215)&~stroke,np.array([255,247,215.]))
        if k=='magoe':pinta(op&(G>R+40)&(G>B+40),a[...,:3])
    gold=gold*(1-0.12*deep[...,None])
    if k=='brobos':
        e=np.clip(gaussian_filter(eye.astype(float),0.7*S)*1.2,0,1)[...,None]
        gold=gold*(1-e)+lerp((15,140,255),(150,235,255),np.clip(0.5+bevel*0.5+sh*0.5,0,1))*e
    t=np.clip(gaussian_filter(stroke.astype(float),0.7*S),0,1)[...,None]
    out=np.clip(a[...,:3]*t+gold*(1-t),0,255)
    return Image.fromarray(np.dstack([out,a[...,3]]).astype(np.uint8),'RGBA')

if __name__=='__main__':
    if len(sys.argv)<3:raise SystemExit(__doc__)
    dourar(arte(sys.argv[1]),sys.argv[3] if len(sys.argv)>3 else sys.argv[1]).save(sys.argv[2],quality=95,method=6)
