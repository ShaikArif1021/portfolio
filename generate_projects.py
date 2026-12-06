import os
import math
from PIL import Image, ImageDraw, ImageFont

os.makedirs('public/images/projects', exist_ok=True)

projects = [
    {
        'file': 'aurastudio.jpg',
        'title': 'AURA STUDIO // AI CANVAS',
        'category': 'Generative AI & Interactive Web Experience',
        'tag': 'React.js • Node.js • Express • MongoDB • Tailwind',
        'accent': '#a3e635', # lime green
        'metric': '99.4% REALTIME SYNC',
        'features': [
            'Dynamic Prompt-driven Vector Canvas',
            'Real-time Multi-agent Generation Flow',
            'Optimized Asset Caching & Token Management'
        ]
    },
    {
        'file': 'nexusflow.jpg',
        'title': 'NEXUS FLOW // COLLABORATIVE OS',
        'category': 'Distributed Workflow & Realtime State Engine',
        'tag': 'React • Express • Node.js • Socket.io • MongoDB',
        'accent': '#38bdf8', # electric cyan
        'metric': '< 25ms WEBSOCKET LATENCY',
        'features': [
            'Bi-directional Event Streaming Pipeline',
            'Conflict-free Replicated Workspace Engine',
            'JWT Secure RBAC & Team Spaces'
        ]
    },
    {
        'file': 'devpulse.jpg',
        'title': 'DEV PULSE // CODE INTELLIGENCE',
        'category': 'Developer Analytics & Telemetry Platform',
        'tag': 'Python • SQL • FastAPI • React • Modern Charts',
        'accent': '#84cc16', # lime green
        'metric': '10M+ DATA POINTS INDEXED',
        'features': [
            'Automated Code Quality & Velocity Forecaster',
            'SQL Query Execution Profiler & Plan Visualizer',
            'Realtime Webhook Ingestion Engine'
        ]
    },
    {
        'file': 'cinematic_commerce.jpg',
        'title': 'KINETIC // CINEMATIC COMMERCE',
        'category': 'Editorial E-Commerce & Interactive 3D Showcase',
        'tag': 'Next.js • React • Node • MongoDB • GSAP Animations',
        'accent': '#f43f5e', # rose
        'metric': '60 FPS SCROLL RENDERING',
        'features': [
            'Micro-interactions & Smooth Cart Drawer',
            'Dynamic Catalog Indexing & Faceted Search',
            'Interactive Product Configurator'
        ]
    }
]

for p in projects:
    w, h = 1200, 750
    img = Image.new('RGB', (w, h), color='#07080a')
    draw = ImageDraw.Draw(img)

    # Subtle ambient gradient / grid
    for x in range(0, w, 40):
        draw.line([(x, 0), (x, h)], fill='#101217', width=1)
    for y in range(0, h, 40):
        draw.line([(0, y), (w, y)], fill='#101217', width=1)

    # Outer browser window frame
    draw.rounded_rectangle([(30, 30), (w - 30, h - 30)], radius=16, fill='#0d0f14', outline='#1f242e', width=1)

    # Window header bar
    draw.rectangle([(30, 30), (w - 30, 85)], fill='#13161f')
    draw.line([(30, 85), (w - 30, 85)], fill='#1f242e', width=1)

    # Traffic light dots
    draw.ellipse([(55, 52), (67, 64)], fill='#ef4444')
    draw.ellipse([(77, 52), (89, 64)], fill='#eab308')
    draw.ellipse([(99, 52), (111, 64)], fill='#22c55e')

    # URL bar
    url_text = f"https://{p['file'].replace('.jpg', '')}.arif.dev"
    draw.rounded_rectangle([(140, 48), (w - 140, 72)], radius=6, fill='#090a0e', outline='#232834', width=1)
    draw.text((160, 52), url_text, fill='#64748b')

    # Content layout
    # Left mini navigation sidebar
    draw.rectangle([(30, 85), (220, h - 30)], fill='#0b0d12')
    draw.line([(220, 85), (220, h - 30)], fill='#1a1f29', width=1)

    for i in range(6):
        active = (i == 0)
        draw.rounded_rectangle([(50, 115 + i * 42), (200, 143 + i * 42)], radius=6, fill='#1e2330' if active else '#11141b')

    # Main showcase panel
    draw.rounded_rectangle([(245, 110), (w - 55, 360)], radius=12, fill='#11141c', outline='#242a38', width=1)
    # Accent bar on left of panel
    draw.rectangle([(245, 110), (252, 360)], fill=p['accent'])

    # Title & tags
    draw.text((280, 135), p['title'], fill='#ffffff')
    draw.text((280, 175), p['category'], fill='#94a3b8')
    draw.text((280, 210), p['tag'], fill=p['accent'])

    # Metric pill
    draw.rounded_rectangle([(w - 290, 135), (w - 80, 168)], radius=16, fill='#171d26', outline=p['accent'], width=1)
    draw.text((w - 275, 144), p['metric'], fill='#ffffff')

    # Features
    for idx, feat in enumerate(p['features']):
        draw.text((290, 255 + idx * 28), f"//  {feat}", fill='#e2e8f0')

    # Lower split dashboard widgets
    # Widget 1: Graph visualization
    draw.rounded_rectangle([(245, 385), (710, h - 55)], radius=10, fill='#0f121a', outline='#1f242e', width=1)
    draw.text((270, 405), "SYSTEM TELEMETRY // REALTIME STREAM", fill='#64748b')

    # Graph bars
    for b_idx in range(18):
        bx = 275 + b_idx * 23
        bh = 45 + int(40 * (math.sin(b_idx * 0.45) + 1.2))
        bar_color = p['accent'] if b_idx in (7, 8, 14, 15) else '#1e2535'
        draw.rectangle([(bx, 670 - bh), (bx + 14, 670)], fill=bar_color)

    # Widget 2: Module status
    draw.rounded_rectangle([(735, 385), (w - 55, h - 55)], radius=10, fill='#0f121a', outline='#1f242e', width=1)
    draw.text((760, 405), "ARCHITECTURE SPECIFICATIONS", fill='#64748b')

    specs = [
        ("CORE ROUTER", "HTTP/2 REST + WebSockets"),
        ("DATABASE", "MongoDB Cluster + Indexes"),
        ("PERFORMANCE", "Lighthouse 98+ Optimized"),
        ("SECURITY", "Encrypted Headers & Strict CORS")
    ]
    for s_idx, (k, v) in enumerate(specs):
        y_pos = 445 + s_idx * 55
        draw.rounded_rectangle([(760, y_pos), (w - 80, y_pos + 42)], radius=6, fill='#151822', outline='#242a36', width=1)
        draw.text((775, y_pos + 7), k, fill='#94a3b8')
        draw.text((775, y_pos + 23), v, fill='#f1f5f9')

    out_file = os.path.join('public/images/projects', p['file'])
    img.save(out_file, quality=94)
    print("Saved:", out_file)

print("All project previews generated successfully!")
