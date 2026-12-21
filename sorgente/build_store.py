# Crea la versione per gli store. Dal 21/12/2026 (versione 44) le cose dell'ufficio non ci sono piu' nemmeno nel sorgente:
# qui cambia solo la scritta della versione, e si controlla che non sia rientrato niente dell'ufficio.
import re,sys
s=open('/home/claude/web/index.html').read()
for w in ['SICURCALOR','buono di lavoro','Buonotl','BedoMax<','Alessio','lavoriamo','egreteria','Operatore','ufficio','B.tel']:
    assert w not in s,'resto ufficio: '+w
s=re.sub(r'Versione \d+ del (\d\d/\d\d/\d{4})',r'Versione store '+(sys.argv[1] if len(sys.argv)>1 else '1')+r' del \1',s)
open('/home/claude/store/index.html','w').write(s)
print('ok store')
