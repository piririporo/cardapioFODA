import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# New loader HTML to replace the old one
new_loader = '''<!-- LOADER -->
<div id="loader">
  <!-- Animated geometric grid background -->
  <div class="loader-grid"></div>

  <!-- Canvas for gold particles -->
  <canvas id="loader-canvas"></canvas>

  <!-- Cinematic top/bottom bars -->
  <div class="loader-bar loader-bar-top"></div>
  <div class="loader-bar loader-bar-bottom"></div>

  <!-- Rotating ornamental rings -->
  <div class="loader-ring loader-ring-1"></div>
  <div class="loader-ring loader-ring-2"></div>
  <div class="loader-ring loader-ring-3"></div>

  <!-- Main content group -->
  <div class="loader-content">
    <div class="loader-deco-line loader-deco-top"></div>

    <div class="loader-ornament">
      <svg viewBox="0 0 60 60" fill="none">
        <circle cx="30" cy="30" r="28" stroke="#c9a96e" stroke-width="0.5" stroke-dasharray="2 4"/>
        <circle cx="30" cy="30" r="18" stroke="#c9a96e" stroke-width="0.5"/>
        <path d="M30 12 L33 27 L30 30 L27 27 Z" fill="#c9a96e" opacity="0.7"/>
        <path d="M30 48 L33 33 L30 30 L27 33 Z" fill="#c9a96e" opacity="0.7"/>
        <path d="M12 30 L27 27 L30 30 L27 33 Z" fill="#c9a96e" opacity="0.7"/>
        <path d="M48 30 L33 27 L30 30 L33 33 Z" fill="#c9a96e" opacity="0.7"/>
        <circle cx="30" cy="30" r="3" fill="#c9a96e"/>
      </svg>
    </div>

    <div class="loader-title-wrap">
      <div class="loader-letters" id="loaderLetters"></div>
    </div>

    <div class="loader-tagline">L\'art de bien manger &middot; S&atilde;o Paulo &middot; 2004</div>

    <div class="loader-deco-line loader-deco-bottom"></div>

    <div class="loader-progress">
      <div class="loader-progress-bar" id="loaderProgressBar"></div>
    </div>
    <div class="loader-progress-label" id="loaderProgressLabel">Preparando sua experi&ecirc;ncia...</div>
  </div>

  <!-- Curtain panels for dramatic exit -->
  <div class="loader-curtain loader-curtain-left"></div>
  <div class="loader-curtain loader-curtain-right"></div>
</div>'''

# Use regex to find and replace the loader section
# Match from the comment before the loader div to the closing </div>
pattern = r'<!-- [^\-]*LOADER[^\-]* -->\s*<div id="loader">.*?</div>\s*(?=\n)'
replacement_done = False

# Simple string-based approach: find the loader div and replace it
comment_marker = '<!-- '
loader_div_start = '<div id="loader">'

# Find the loader comment line
lines = content.split('\n')
start_line = -1
end_line = -1
for i, line in enumerate(lines):
    if 'LOADER' in line and '<!--' in line:
        start_line = i
        break

if start_line >= 0:
    # Now find the closing div matching the loader div
    depth = 0
    found_loader = False
    for i in range(start_line, len(lines)):
        line = lines[i]
        depth += line.count('<div')
        depth -= line.count('</div>')
        if '<div id="loader">' in line:
            found_loader = True
        if found_loader and depth <= 0:
            end_line = i
            break
    
    print(f"Found loader: lines {start_line} to {end_line}")
    
    # Replace
    new_lines = lines[:start_line] + new_loader.split('\n') + lines[end_line+1:]
    new_content = '\n'.join(new_lines)
    
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print("SUCCESS: Loader replaced!")
else:
    print("ERROR: Could not find loader section")
