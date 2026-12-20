# Assembles REPORT.md from the audit summary (an.py --json) and the hand-written write-ups (wu_*.md).
import json,re,subprocess
subprocess.run('python3 an.py "data/full_*.jsonl" --json > summary.json',shell=True,check=True)
d=json.load(open('summary.json'))
N={'ody':'Odysseus','odin':'Odin','wukong':'Wukong','thoth':'Thoth'}
def line(o):
  x=d[o];a=x['ai'];h=x['hero'];A=x['act']
  return ('*%d%% player wins (n %d) · '%(round(100*x['win']),x['n'])+' · '.join('%s %d'%(N[k],round(100*h[k][0])) for k in N)+
   ' · Act I %d / Act II %d'%(round(100*A['1'][0]),round(100*A['2'][0]))+' · %.1f turns · life you lose when you win %.1f'%(x['turns'],x['lostWin'])+
   (' · %d%% of fights past 20 turns'%round(100*x['long']) if x['long']>=0.03 else '')+
   ' · AI holds back %d%% of turns, attacks with %d%% of its ready army*'%(round(100*a['holdback']),round(100*a['atkShare'])))
st=subprocess.run(['python3','../audit_2026-11/st.py','data/full_*.jsonl'],capture_output=True,text=True).stdout.strip().splitlines()
tbl=['| Stage | All | Odysseus | Odin | Wukong | Thoth |','|---|---|---|---|---|---|']
for l in st[1:]:
  p=l.split();tbl.append('| %s %s | %s%% | %s | %s | %s | %s |'%(p[0],p[1],p[2],p[4],p[5],p[6],p[7]))
out=[open('wu_head.md').read(),*tbl,"",open('wu_fuzz.md').read(),
 open('wu_cross.md').read().replace('# Cross-cutting findings','## Cross-cutting findings').replace('\n## ','\n### ')]
for f in ['wu_ody.md','wu_odin.md','wu_wukong.md','wu_thoth.md']:
  s=open(f).read()
  s=re.sub(r'<!--S:(.*?)-->',lambda m:line(m.group(1)),s)
  s=s.replace('\n## ','\n### ').replace('# ','## ',1)
  out.append(s)
out.append(open('wu_tail.md').read())
open('REPORT.md','w').write('\n'.join(out))
