from pathlib import Path
import re
root=Path(__file__).parent
p=root/'Большое-приключение.html'
s=p.read_text();code='/* STAGE_REPLAY_BEGIN */\n'+(root/'повтор-этапов.js').read_text()+'\n/* STAGE_REPLAY_END */'
s,n=re.subn(r'/\* STAGE_REPLAY_BEGIN \*/[\s\S]*?/\* STAGE_REPLAY_END \*/',lambda _:code,s,count=1)
assert n==1
p.write_text(s)
