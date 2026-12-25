#!/bin/sh
# il numero di versione deve essere lo stesso in sw.js, nell'app (libretto) e nei sorgenti
cd "$(dirname "$0")/.." || exit 1
a=$(sed -n 's/^const VERSIONE="bebo-\([0-9]*\)".*/\1/p' sw.js)
for f in index.html sorgente/sorgente-index.html; do b=$(grep -oE "Versione [0-9]+ del" "$f" | grep -oE '[0-9]+' | sort -u)
[ -n "$a" ] && [ "$a" = "$b" ] || { echo "NO: sw.js $a, $f $b"; exit 1; }; done
b=$(sed -n '1s/.*versione \([0-9]*\).*/\1/p' sorgente/LEGGIMI.md); [ "$a" = "$b" ] || { echo "NO: LEGGIMI $b"; exit 1; }
echo "OK versione $a"
