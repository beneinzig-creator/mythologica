# patch_forgeitems (Dec 2026, Ben: the Dwarven Forge's items showed a whole flavour sentence in the small type line under
# the art, e.g. "A shield hammered from a single sheet, without a seam." on the Dwarf-Forged Shield; it should just say
# "Item"). Every item in the Forge's deck now reads "Item" there. The Dwarf Bomber, a dwarf creature with the same problem,
# reads "Dwarf" like the Forge's other dwarves.
out = out[:out.rindex("</script>")] + r"""
try{(function(){const dk=(typeof DECKS!='undefined'&&DECKS['The Dwarven Forge'])||null;
 const ids=['dshld','dhelm','dmjol','dkeg','ffire','drpn'].concat(dk&&dk.d?String(dk.d).split(',').map(x=>x.split(':')[0]):[]);
 ids.forEach(id=>{if(D[id]&&D[id][2]=='A')LORE[id]='Item'});
 if(D.dbomb)LORE.dbomb='Dwarf';})()}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
