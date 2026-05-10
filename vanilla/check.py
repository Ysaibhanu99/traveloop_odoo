import sys

with open('script.js', 'r', encoding='utf-8') as f:
    code = f.read()

lines = code.split('\n')
in_template = False
for i, line in enumerate(lines):
    for j, c in enumerate(line):
        if c == '`' and (j == 0 or line[j-1] != '\\'):
            in_template = not in_template
            print(f"Line {i+1}: backtick found. in_template={in_template}")

print(f"Final state: in_template={in_template}")
