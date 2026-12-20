"""Render the EduSaathi project report HTML to an A4 PDF with headless Chrome (Playwright)."""
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
SRC = HERE / "edusaathi-project-report.html"
OUT = HERE / "EduSaathi Project Report.pdf"

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True, args=["--no-sandbox"])
    page = browser.new_page()
    page.goto(SRC.as_uri(), wait_until="networkidle")
    page.evaluate("document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true")
    page.wait_for_timeout(800)
    page.pdf(path=str(OUT), format="A4", print_background=True, prefer_css_page_size=True,
             margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
    browser.close()
print("wrote", OUT, OUT.stat().st_size, "bytes")
