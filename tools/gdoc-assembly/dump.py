"""Dump the cleaned text of a deliverable for review."""
import sys, re
import mdparse as m


def fmt(runs):
    out = []
    for t, s in runs:
        if 'code' in s:
            t = '`' + t + '`'
        if 'b' in s:
            t = '**' + t + '**'
        if 'i' in s:
            t = '_' + t + '_'
        for x in s:
            if isinstance(x, tuple) and x[0] == 'url':
                t = '[' + t + '](' + x[1] + ')'
            if isinstance(x, tuple) and x[0] == 'fl':
                t = '{' + t + '→' + x[1] + '}'
        out.append(t)
    return ''.join(out)


f = sys.argv[1]
shift = 0 if '/' not in f else 1
for b in m.parse_file(f, shift):
    if b['type'] == 'heading':
        print('\n' + 'H%d ' % b['level'] + fmt(b['runs']) + (' [FH:%s]' % b['finding'] if b['finding'] else ''))
    elif b['type'] == 'para':
        print(fmt(b['runs']))
    elif b['type'] == 'li':
        print('  ' * b['level'] + ('1. ' if b['ordered'] else '- ') + fmt(b['runs']))
    elif b['type'] == 'table':
        for r in b['rows']:
            print('| ' + ' | '.join(fmt(c) for c in r) + ' |')
    elif b['type'] == 'image':
        print('[IMAGE ' + b['file'] + ']')
# artifacts
txt = open('/dev/null').read()
