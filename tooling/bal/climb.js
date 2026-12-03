/* Steady climb (Dec 2026): one visible ramp for every hero, Act I fight 1 through Act III fight 4 */
SCL.length=0;SCL.push([-6,0,0],[-4,0,0],[0,0,0],[2,0,0], [5,0,0],[7,0,0],[12,0,0],[14,0,0], [3,1,0],[6,1,0],[10,1,0],[13,1,0]);
/* elites and bosses are each act's peaks: extra on top of their usual scaling */
const CLIMB={elite:{1:[4,1,0],2:[0,1,0],3:[11,0,0]},boss:{1:[4,0,0],2:[6,0,0],3:[1,0,0]},fin:[10,1,0]};
function climbX(){const a=G.a3?3:G.a2?2:1;return G.boss?(G.fin?CLIMB.fin:CLIMB.boss[a]):G.elt?CLIMB.elite[a]:0}
/* boss life after the boss pass */
{const B=n=>BOSS.find(x=>x.n.startsWith(n));
 B('Jörmungandr').l+=4;B('The Bull Demon').l+=10;B('The Six-Eared').l+=3;B('The Wild Hunt').l-=3;
 B('Charybdis').l-=5;B('Hrungnir').l-=5;B('Sekhmet').l-=4;
 B('Abaddon').l-=4;B('Ahriman').l+=5;}
