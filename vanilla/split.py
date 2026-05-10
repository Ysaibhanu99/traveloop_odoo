import os

src_file = 'd:/traveloop/vanilla/script.js'
out_dir = 'd:/traveloop/vanilla/js'
os.makedirs(out_dir, exist_ok=True)

with open(src_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

markers = [
    ('dashboard.js', 'function renderDashboard()'),
    ('discovery.js', 'function renderDiscovery()'),
    ('wizard.js', 'function renderWizard()'),
    ('profile.js', '// --- Profile Page Logic ---'),
    ('myTrips.js', 'function renderMyTrips()'),
    ('packing.js', '// --- Packing Module ---'),
    ('community.js', '// --- Community Module ---'),
    ('finance.js', '// --- Finance Module ---'),
    ('itinerary.js', '// --- Itinerary View Module ---'),
    ('auth.js', '// --- Auth Module ---'),
    ('admin.js', '// --- Admin Panel Module ---')
]

positions = []
for i, line in enumerate(lines):
    for filename, marker in markers:
        if line.startswith(marker):
            positions.append((i, filename))

positions.sort()

# Add the end of file marker (before "// Start app")
start_app_idx = len(lines)
for i, line in enumerate(lines):
    if line.startswith('// Start app'):
        start_app_idx = i
        break

core_lines = lines[:positions[0][0]] + lines[start_app_idx:]

for idx in range(len(positions)):
    start_idx, filename = positions[idx]
    end_idx = positions[idx+1][0] if idx + 1 < len(positions) else start_app_idx
    
    module_lines = lines[start_idx:end_idx]
    with open(os.path.join(out_dir, filename), 'w', encoding='utf-8') as mf:
        mf.writelines(module_lines)
    print(f"Created {filename} ({len(module_lines)} lines)")

with open(src_file, 'w', encoding='utf-8') as f:
    f.writelines(core_lines)
print("Updated script.js")
