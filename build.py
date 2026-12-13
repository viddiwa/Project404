s = open('dashboard.orig.html', encoding='utf-8').read()
css = open('snip.css', encoding='utf-8').read()
prof = open('snip_prof.html', encoding='utf-8').read()
html = open('snip.html', encoding='utf-8').read()
js = open('snip.js', encoding='utf-8').read()

def rep(old, new):
    global s
    assert s.count(old) == 1, (old, s.count(old))
    s = s.replace(old, new)

rep('</style>', css + '</style>')
# profile card goes right under the pet switcher, before the score card
rep('role="group" aria-label="เลือกสัตว์เลี้ยง"></div>\n', 'role="group" aria-label="เลือกสัตว์เลี้ยง"></div>\n\n' + prof)
# calendar + GPS go after the weekly chart
rep('  <p class="note">ข้อมูลตัวอย่างเพื่อการสาธิต ไม่ใช่คำแนะนำทางสัตวแพทย์</p>\n</main>',
    html + '  <p class="note">ข้อมูลตัวอย่างเพื่อการสาธิต ไม่ใช่คำแนะนำทางสัตวแพทย์</p>\n</main>')
# the old avatar/name row inside the score card is now redundant
rep('    <div class="who"><div class="av" id="av"></div><span id="species"></span></div>\n', '')
rep(' $("av").textContent=p.n.charAt(0);\n', '')
rep(' $("species").textContent=p.n+" · "+p.sp;\n', '')
rep('b.setAttribute("aria-pressed",i==cur)});\n}', 'b.setAttribute("aria-pressed",i==cur)});\n renderExtras();\n}')
rep('\nrender();\n</script>', '\n' + js + 'render();\n</script>')
# keep only 2 pets (dog + cat)
start = s.index(' {n:"เอไอ"')
end = s.index('\n', start)
s = s[:start - 1] + s[end:]
rep('r:[142,138,140,146,150,141,139]},\n];', 'r:[142,138,140,146,150,141,139]}\n];')
open('dashboard.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
