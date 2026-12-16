#!/usr/bin/env python3
"""Publica a v13 na main (rodar da raiz do clone; precisa de push na main).
1) parte do index.html/game-exe.html da release-v13; 2) desliga DT_PREVIEW e NAT_PREVIEW;
3) injeta no index.html o bloco ONLINE (CF_DB + PeerJS) copiado do index.html da main (o game-exe.html já o contém);
4) mantém tudo o mais da main (pasta brawl etc.), troca só index.html, game-exe.html, sw.js; 5) commit + push.
Uso: python3 tools/release-v13.py --dry | --publicar   (--dry: monta em /tmp/v13-release sem dar push; sem argumento ou com argumento desconhecido não faz nada)"""
import re,subprocess,sys,os,shutil
DRY='--dry' in sys.argv
PUB='--publicar' in sys.argv
# trava: só publica na main com --publicar (e só com ordem explícita do Thiago); qualquer outro argumento ou nenhum = erro
if not DRY and not PUB:
    raise SystemExit('Nada feito. Use --dry para montar sem publicar, ou --publicar para publicar de verdade na main (só com ordem explícita).')
if DRY and PUB:
    raise SystemExit('Use só um: --dry ou --publicar.')
extra=[a for a in sys.argv[1:] if a not in ('--dry','--publicar')]
if extra:
    raise SystemExit('Argumento desconhecido: '+' '.join(extra)+' (nada foi feito).')
def sh(*a,cwd=None,check=True):
    r=subprocess.run(a,cwd=cwd,capture_output=True,text=True)
    if check and r.returncode:raise SystemExit(f'ERRO: {" ".join(a)}\n{r.stdout}{r.stderr}')
    return r.stdout.strip()
root=sh('git','rev-parse','--show-toplevel')
sh('git','fetch','origin','+refs/heads/main:refs/remotes/origin/main','+refs/heads/release-v13:refs/remotes/origin/release-v13',cwd=root)
W='/tmp/v13-release'
if os.path.exists(W):
    sh('git','worktree','remove','--force',W,cwd=root,check=False);shutil.rmtree(W,ignore_errors=True)
sh('git','worktree','prune',cwd=root)
sh('git','worktree','add','--detach',W,'origin/main',cwd=root)
def show(ref,f):return subprocess.run(['git','show',f'{ref}:{f}'],cwd=root,capture_output=True,text=True,check=True).stdout
idx=show('origin/release-v13','index.html');exe=show('origin/release-v13','game-exe.html');sw=show('origin/release-v13','sw.js')
main_idx=show('origin/main','index.html')
# bloco online da main
m=re.search(r'<script>window\.CF_DB="[^"]+";.*?</script>\n?',main_idx,re.S)
assert m,'bloco online não encontrado na main'
ONLINE=m.group(0);assert 'window.Peer=' in ONLINE and len(ONLINE)>50000
def flags(s):
    for k in ('DT_PREVIEW','NAT_PREVIEW'):
        s,n=re.subn(rf'{k}=true',f'{k}=false',s);assert n==1,(k,n)
    return s
idx=flags(idx);exe=flags(exe)
assert 'window.CF_DB=' not in idx
anchor='<script>(()=>{var Xe=e=>e/2**32|0'
assert idx.count(anchor)==1,'âncora do index não encontrada'
idx=idx.replace(anchor,ONLINE+anchor)
assert 'window.CF_DB=' in exe,'game-exe.html sem bloco online'
for f,c in (('index.html',idx),('game-exe.html',exe),('sw.js',sw)):
    open(os.path.join(W,f),'w',encoding='utf-8',newline='').write(c)
# teste de fumaça (opcional se houver playwright)
try:
    from playwright.sync_api import sync_playwright
    import datetime
    with sync_playwright() as pw:
        b=pw.chromium.launch();errs=[]
        pg=b.new_page();pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        pg.clock.set_fixed_time(datetime.datetime(2026,12,19,9,5,tzinfo=datetime.timezone.utc))
        pg.goto('file://'+W+'/index.html');pg.wait_for_timeout(3000)
        ok=pg.evaluate("typeof PF==='object'&&typeof CF==='object'&&PF.NAT_PREVIEW===false&&PF.dtOpen()===true&&PF.natOpen()===false")
        print('fumaça: ok=',ok,'erros=',errs)
        if not ok or errs:raise SystemExit('FALHOU no teste de fumaça; nada foi publicado')
except ImportError:print('playwright ausente: pulando teste de fumaça')
if DRY:print('dry-run pronto em',W);raise SystemExit(0)
sh('git','add','-A',cwd=W)
if not sh('git','status','--porcelain',cwd=W):raise SystemExit('nada a publicar (main já igual)')
sh('git','-c','user.name=Claude','-c','user.email=noreply@anthropic.com','commit','-qm','Publica atualização 13',cwd=W)
sh('git','push','origin','HEAD:main',cwd=W)
print('v13 publicada na main:',sh('git','rev-parse','--short','HEAD',cwd=W))
