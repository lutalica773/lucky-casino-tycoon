#!/usr/bin/env python3
"""Add a gift code to game/codes.json. Only its hash is stored, so never write the code itself in a commit.
usage: tools/new_code.py CODE --until 2027-01-31T22:59:59Z [--chips 20] [--cash 15] [--boost 10]   (cash and boost in minutes)
"""
import argparse, hashlib, json, pathlib, re
from datetime import datetime, timezone

a = argparse.ArgumentParser()
a.add_argument('code'); a.add_argument('--until', required=True)
for k in ('chips', 'cash', 'boost'): a.add_argument('--' + k, type=int, default=0)
a = a.parse_args()
code = re.sub('[^A-Z0-9]', '', a.code.upper())
end = datetime.strptime(a.until, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=timezone.utc)
if not 4 <= len(code) <= 24: raise SystemExit('The code needs 4 to 24 letters or numbers.')
if end <= datetime.now(timezone.utc): raise SystemExit('The end time has already passed.')
if not 0 < a.chips + a.cash + a.boost or a.chips > 500 or a.cash > 480 or a.boost > 240 or min(a.chips, a.cash, a.boost) < 0:
    raise SystemExit('Limits: chips 500, cash 480 min, boost 240 min, and at least one gift.')
h = hashlib.pbkdf2_hmac('sha256', code.encode(), b'lucky-casino-tycoon', 150000, 16).hex()
f = pathlib.Path(__file__).resolve().parent.parent / 'game/codes.json'
q = json.loads(f.read_text())
if any(x['h'] == h for x in q['codes']): raise SystemExit('This code already exists.')
q['codes'].append({'h': h, 'until': a.until, 'chips': a.chips, 'cash': a.cash, 'boost': a.boost})
q['n'] += 1
f.write_text(json.dumps(q, indent=1) + '\n')
print('Added. Players can use it a few minutes after you push to main.')
