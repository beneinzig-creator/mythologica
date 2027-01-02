#!/bin/bash
# aitrace.sh <build.html> "<opponent>" <hero> [runs] : how the enemy AI pilots one opponent (Act I-II regular fights)
cd "$(dirname "$0")/../.."
SP=${SP:-/tmp}
FOE=$(printf '%s' "$2" | python3 -c 'import json,sys;print(json.dumps(sys.stdin.read()))')
P="const T=[...Object.values(CHARS),...(typeof A2O!="undefined"?Object.values(A2O):[])].flatMap(c=>c.en||[]).concat(typeof A2O!="undefined"?Object.values(A2O).flatMap(a=>a.el.map(i=>ELITES[i])):[]).concat(ELITES,BOSS).find(e=>e&&e.n==$FOE);if(!T.mt)T.mt=T.trump;for(const k in CHARS)CHARS[k].en=CHARS[k].en.map(()=>T);if(typeof A2O!="undefined")for(const k in A2O)A2O[k].en=A2O[k].en.map(()=>T);var hk=()=>{if(G&&G.log&&!G.log.hk){G.log.hk=1;G.log.push=function(m){if(G.e&&G.e.nm==$FOE)console.log('LOG '+m);return Array.prototype.push.call(this,m)}}};{const _x=endE;endE=function(){hk();try{if(G.e.nm==$FOE)console.log('ST '+G.turn+' '+G.e.mana+' '+cr(G.e).length+' '+G.e.hand.map(x=>x.id).join(','))}catch(e){}return _x.apply(this,arguments)}}{const _a=attackPlan;attackPlan=function(e,p){const r=_a.apply(this,arguments);try{if(e===G.e&&G.e.nm==$FOE){const rd=cr(e).filter(canAtk).filter(c=>pwr(c)>0);console.log('ATK '+rd.length+' '+(r&&r.S?r.S.length:0)+' '+cr(p).filter(b=>!b.tap).length)}}catch(x){}return r}}{const _t=thEnd;thEnd=function(){hk();return _t.apply(this,arguments)}}"
OUT=$SP/ait_$(echo "$2$3" | tr -cd 'a-zA-Z').txt
BOT=2 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$3 STOPACT=1 PATCH="$P" OUT=$SP/ait_trace.jsonl node bal/audit_2026-11/audit.js "$1" ${4:-3} > $OUT 2>&1
python3 - "$OUT" <<'EOF'
import sys,re,collections
L=open(sys.argv[1]).read().splitlines()
st=[l.split(' ',4) for l in L if l.startswith('ST ')]
plays=collections.Counter(re.sub(r'^LOG .*? plays (.*)\.$',r'\1',l) for l in L if ' plays ' in l and l.startswith('LOG'))
offers=collections.Counter(re.sub(r'^LOG .*? offers (.*) \(.*$',r'\1',l) for l in L if ' offers ' in l and l.startswith('LOG') and 'You offer' not in l)
held=collections.Counter(c for s in st for c in (s[4].split(',') if len(s)>4 and s[4] else []))
n=len(st)
A=[l.split() for l in L if l.startswith("ATK ")];hb=sum(1 for a in A if int(a[1])>0 and int(a[2])==0);pa=sum(int(a[2]) for a in A);pr=sum(int(a[1]) for a in A)
print(f"attack decisions {len(A)}; held back with ready attackers {hb}; attacked with {pa} of {pr} ready units")
print(f"enemy turns {n}; avg unspent mana {sum(int(s[2]) for s in st)/max(n,1):.2f}; avg army {sum(int(s[3]) for s in st)/max(n,1):.1f}; holds-position {sum(1 for l in L if 'holds position' in l)}")
print('plays:',', '.join(f'{k} {v}' for k,v in plays.most_common()))
print('offers:',', '.join(f'{k} {v}' for k,v in offers.most_common()))
print('held at end of turn (card-turns):',', '.join(f'{k} {v}' for k,v in held.most_common()))
EOF
