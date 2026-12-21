# patch_cursor (Ben, 2026-12-20): the mouse is the Hall's arrowhead in royal gold with a ruby; over anything you can click it shines. Art: art/cursor/cur.png.
_cu=lambda n,f:"-webkit-image-set(url('art/game/cursor/%s.png') 1x,url('art/game/cursor/%s2.png') 2x) 3 3,%s"%(n,n,f)
_ccss="html{--cud:"+_cu('gold','default')+";--cup:"+_cu('goldlit','pointer')+";cursor:var(--cud)}:where(button,label,select){cursor:var(--cud)}:where(button:not(:disabled),select,a[href]){cursor:var(--cup)}"
for _a,_b in (('cursor:pointer','cursor:var(--cup)'),('cursor:default','cursor:var(--cud)'),('cursor:help','cursor:var(--cup)')):
    assert _a in out;out=out.replace(_a,_b)
_i=out.index('</style>');out=out[:_i]+_ccss+out[_i:]
