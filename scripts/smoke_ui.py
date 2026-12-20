"""Drive the running EduSaathi app with headless Chrome and capture real screenshots.

Usage (server must be running on http://127.0.0.1:3000):
    python3 scripts/smoke_ui.py

The script registers a new student, walks the real user flow (dashboard, AI
tutor with follow-ups and Hindi, learning path, courses, lesson completion,
quiz, analytics, profile, mobile view), then logs in as the demo admin and
captures every admin tab. It records console errors and horizontal overflow.
"""
from __future__ import annotations

import json
import sys
import time
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "screenshots"
SHOTS.mkdir(exist_ok=True)
BASE = "http://127.0.0.1:3000"
CHROME = "/usr/bin/google-chrome"
DESKTOP = {"width": 1440, "height": 900}
MOBILE = {"width": 390, "height": 844}


def wait_for_server(timeout: float = 40.0):
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(BASE + "/api/health", timeout=2) as r:
                if r.status == 200:
                    return
        except Exception:
            time.sleep(0.4)
    raise RuntimeError("EduSaathi server is not responding on " + BASE)


def main() -> int:
    wait_for_server()
    report = {"pages": [], "console_errors": [], "overflows": [], "failures": []}
    console_errors: list[str] = []

    def check(cond: bool, message: str):
        if not cond:
            raise AssertionError(message)

    def overflow_px(page) -> int:
        return page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME, headless=True, args=["--no-sandbox"])
        ctx = browser.new_context(viewport=DESKTOP, device_scale_factor=1)
        page = ctx.new_page()

        def on_console(msg):
            if msg.type == "error":
                text = msg.text
                if "fonts.googleapis.com" in text or "fonts.gstatic.com" in text:
                    return
                console_errors.append(text)

        page.on("console", on_console)
        page.on("pageerror", lambda e: console_errors.append(f"pageerror: {e}"))
        page.on("dialog", lambda d: d.accept())

        def clear_toasts():
            for _ in range(8):
                btns = page.locator('button[aria-label="Dismiss notification"]')
                if btns.count() == 0:
                    break
                try:
                    btns.first.click(timeout=800)
                except Exception:
                    break
                page.wait_for_timeout(120)

        def shot(name: str, full: bool = False):
            clear_toasts()
            try:
                page.evaluate("window.scrollTo(0, 0)")
            except Exception:
                pass
            page.wait_for_timeout(400)
            page.screenshot(path=str(SHOTS / name), full_page=full)
            print("saved", name)

        def settle(ms: int = 400):
            page.wait_for_timeout(ms)
            try:
                page.evaluate("document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true")
            except Exception:
                pass

        def mark(name: str, *, full: bool = False, overflow_check: bool = True):
            settle()
            if page.locator(".recharts-surface").count() > 0:
                page.wait_for_timeout(700)  # charts render without animation; small settle for layout
            if overflow_check:
                ov = overflow_px(page)
                if ov > 1:
                    report["overflows"].append({"page": name, "overflow_px": ov})
            shot(name, full=full)
            report["pages"].append(name)

        # ---------------- Landing ----------------
        page.goto(BASE + "/")
        page.get_by_text("Learn Smarter, Grow Faster").first.wait_for(timeout=15000)
        page.get_by_role("heading", name="Learn Smarter").first.wait_for(timeout=8000)
        mark("01-landing.png")

        # ---------------- Register a fresh student ----------------
        page.goto(BASE + "/register")
        page.wait_for_selector("#name")
        mark("02-register.png")
        unique = str(int(time.time()))[-7:]
        page.fill("#name", "Riya Kapoor")
        page.fill("#email", f"riya.kapoor.{unique}@edusaathi.app")
        page.fill("#password", "Student@12345")
        page.fill("#confirm", "Student@12345")
        page.click('button[type="submit"]')
        page.wait_for_url("**/dashboard", timeout=15000)
        page.get_by_text("You have not enrolled in a course yet").wait_for(timeout=15000)
        mark("03-new-user-dashboard.png", full=True)

        # Log out of the fresh account
        page.get_by_role("button", name="Log out").first.click()
        page.wait_for_url("**/login", timeout=10000)

        # ---------------- Login (demo student) ----------------
        page.wait_for_selector("#email")
        mark("04-login.png")
        ov = overflow_px(page)
        check(ov <= 1, f"login page overflows horizontally by {ov}px")
        page.locator("button", has_text="Student: demo@edusaathi.app").click()
        page.click('button[type="submit"]')
        page.wait_for_url("**/dashboard", timeout=15000)
        page.get_by_text("Weekly learning progress").wait_for(timeout=20000)
        page.wait_for_selector(".recharts-surface", timeout=10000)
        check(page.locator(".recharts-surface").count() >= 1, "dashboard chart did not render")
        mark("05-dashboard.png", full=True)

        # ---------------- AI Tutor ----------------
        page.get_by_role("link", name="AI Tutor", exact=True).click()
        page.wait_for_selector("#tutor-input", timeout=15000)
        page.get_by_text("EduSaathi AI Tutor").first.wait_for(timeout=10000)

        def ask(question: str, expect_substring: str | None = None):
            before = page.locator('[data-role="assistant"]').count()
            page.fill("#tutor-input", question)
            page.keyboard.press("Enter")
            page.wait_for_function(
                "(n) => document.querySelectorAll('[data-role=\"assistant\"]').length > n",
                arg=before,
                timeout=25000,
            )
            reply = page.locator('[data-role="assistant"]').last.inner_text()
            if expect_substring:
                check(expect_substring.lower() in reply.lower(), f"tutor reply for '{question}' missing '{expect_substring}': {reply[:200]}")
            return reply

        reply1 = ask("Explain machine learning", "Machine learning")
        check("Demo tutor" in reply1, "assistant message is not labelled as Demo tutor")
        settle(500)
        mark("06-tutor.png")

        reply2 = ask("Show me an example", "example")
        check(len(reply2) > 40, "follow-up reply too short")
        settle(500)
        mark("07-tutor-followup.png")

        # switch tutor language to Hindi and ask a topic question
        page.locator("button", has_text="हिंदी").first.click()
        page.wait_for_timeout(800)
        reply_hi = ask("Photosynthesis", "प्रकाश")
        check(any("\u0900" <= ch <= "\u097F" for ch in reply_hi), "Hindi reply contains no Devanagari text")
        settle(500)
        mark("08-tutor-hindi.png")
        # switch back to English for the rest of the session
        page.locator("button", has_text="English").first.click()
        page.wait_for_timeout(600)

        # ---------------- Learning path ----------------
        page.goto(BASE + "/learning-path")
        page.get_by_text("Personalized Learning Path").first.wait_for(timeout=15000)
        page.get_by_text("Your weekly study timetable").wait_for(timeout=15000)
        page.get_by_text("Recommended learning topics").wait_for(timeout=15000)
        today_card = page.locator('div.rounded-2xl:has(span:text-is("Today"))').first
        check(today_card.count() == 1, "timetable does not highlight today's weekday")
        weekday = time.strftime("%A")
        check(weekday in today_card.inner_text(), f"timetable marks the wrong day as today (expected {weekday})")
        mark("09-learning-path.png", full=True)

        # ---------------- Courses ----------------
        page.goto(BASE + "/courses")
        page.get_by_text("Courses & Study Materials").first.wait_for(timeout=15000)
        page.get_by_text("Programming Fundamentals").first.wait_for(timeout=15000)
        mark("10-courses.png", full=True)

        # ---------------- Course detail + lesson completion ----------------
        page.goto(BASE + "/courses/programming-fundamentals")
        page.get_by_text("Chapters & lessons").first.wait_for(timeout=15000)
        complete_btn = page.get_by_role("button", name="Mark as complete")
        complete_btn.wait_for(timeout=15000)
        complete_btn.click()
        page.get_by_role("button", name="Mark as not complete").wait_for(timeout=15000)
        page.get_by_text("Lesson notes").first.wait_for(timeout=10000)
        mark("11-course-detail.png", full=True)

        # ---------------- Quiz ----------------
        page.goto(BASE + "/quiz")
        page.get_by_text("Start a new quiz").first.wait_for(timeout=15000)
        page.select_option("#quiz-course", "programming-fundamentals")
        page.wait_for_timeout(300)
        page.select_option("#quiz-topic", index=1)
        page.select_option("#quiz-count", "3")
        page.locator("section button", has_text="Start quiz").click()
        page.get_by_text("Submit answers").wait_for(timeout=15000)

        fieldsets = page.locator("fieldset")
        n = fieldsets.count()
        check(n >= 1, "quiz has no questions")
        for i in range(n):
            fieldsets.nth(i).locator("label").nth(1).click()
        settle(300)
        mark("12-quiz-question.png", full=True)
        page.get_by_text("Submit answers").click()
        page.get_by_text("Review your answers").wait_for(timeout=15000)
        page.get_by_text("Why:").first.wait_for(timeout=10000)
        mark("13-quiz-results.png", full=True)

        # ---------------- Analytics ----------------
        page.goto(BASE + "/analytics")
        page.get_by_text("Student Progress Analytics").first.wait_for(timeout=15000)
        page.get_by_role("heading", name="Learning improvement over time").wait_for(timeout=15000)
        page.get_by_role("heading", name="Subject-wise performance").wait_for(timeout=15000)
        page.wait_for_selector(".recharts-surface", timeout=10000)
        check(page.locator(".recharts-surface").count() >= 2, "analytics charts did not render")
        mark("14-analytics.png", full=True)

        # ---------------- Profile ----------------
        page.goto(BASE + "/profile")
        page.wait_for_selector("#profile-name", timeout=15000)
        page.get_by_text("Account details").first.wait_for(timeout=10000)
        mark("15-profile.png", full=True)

        # ---------------- Mobile view ----------------
        page.set_viewport_size(MOBILE)
        page.goto(BASE + "/dashboard")
        page.get_by_text("Weekly learning progress").wait_for(timeout=15000)
        settle(500)
        ov_mobile = overflow_px(page)
        if ov_mobile > 1:
            report["overflows"].append({"page": "20-mobile-dashboard.png", "overflow_px": ov_mobile})
        shot("20-mobile-dashboard.png")
        report["pages"].append("20-mobile-dashboard.png")
        page.set_viewport_size(DESKTOP)

        # ---------------- Forgot password ----------------
        page.get_by_role("button", name="Log out").first.click()
        page.wait_for_url("**/login", timeout=10000)
        page.goto(BASE + "/forgot-password")
        page.wait_for_selector("#email", timeout=10000)
        mark("21-forgot-password.png")

        # ---------------- Admin ----------------
        page.goto(BASE + "/login")
        page.wait_for_selector("#email")
        page.locator("button", has_text="Admin: admin@edusaathi.app").click()
        page.click('button[type="submit"]')
        page.wait_for_url("**/admin", timeout=15000)
        page.get_by_text("Admin Dashboard").first.wait_for(timeout=15000)
        page.get_by_text("Course performance").wait_for(timeout=15000)
        page.wait_for_selector(".recharts-surface", timeout=10000)
        mark("16-admin-overview.png", full=True)

        page.get_by_role("button", name="Students").click()
        page.get_by_text("Students (").first.wait_for(timeout=10000)
        mark("17-admin-students.png", full=True)

        page.get_by_role("button", name="Courses & Lessons").click()
        page.get_by_text("Add a new course").wait_for(timeout=10000)
        mark("18-admin-courses.png", full=True)

        page.get_by_role("button", name="Question Bank").click()
        page.get_by_text("Add a quiz question").wait_for(timeout=10000)
        mark("19-admin-questions.png", full=True)

        browser.close()

    report["console_errors"] = console_errors
    (SHOTS / "smoke-report.json").write_text(json.dumps(report, indent=2))
    print("\nPages captured:", len(report["pages"]))
    for o in report["overflows"]:
        print("OVERFLOW:", o)
    if console_errors:
        print("CONSOLE ERRORS:")
        for e in console_errors:
            print(" -", e)
    ok = not console_errors and not report["overflows"]
    print("\nRESULT:", "PASS" if ok else "FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:  # noqa: BLE001
        print("SMOKE FAILED:", exc)
        sys.exit(1)
