# Crea la versione per gli store (bambini) dal BeBo di BEDO: toglie le cose dell'ufficio.
import re,sys
s=open('/home/claude/web/index.html').read()
def rep(a,b):
    global s
    assert s.count(a)==1,a; s=s.replace(a,b)
rep('<h3>Ufficio (per provare gli avvisi)</h3><div class="tasti" id="s-ufficio"></div>','<div class="tasti" id="s-ufficio" hidden></div>')
rep('c.fillText("SICURCALOR",x,yb-h*.82);','')
rep('"Buonotl finito: cualli!",','')
rep('"Bedotl ci guarda: lavoriamo!",','')
rep('<p>il robottino di BedoMax</p>','<p>il robottino da accudire</p>')
# nome per gli store: BeBotl (BEDO 21/12/2026, dopo la ricerca dei marchi)
# (dal 21/12 il nome BeBotl e' gia' nel sorgente)
s=re.sub(r'BeBo(?![A-Za-z])','BeBotl',s)
s=re.sub(r'Versione \d+ del (\d\d/\d\d/\d{4})',r'Versione store '+(sys.argv[1] if len(sys.argv)>1 else '1')+r' del \1',s)
open('/home/claude/store/index.html','w').write(s)
print('ok store')
