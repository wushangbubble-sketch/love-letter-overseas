"""
Love Letter Website — Automated Tests
=======================================
Covers Landing Page (index.html), Letter View Page (view.html),
and E2E flows. Desktop + Mobile viewports.
"""

import re, json, sys, os
from playwright.sync_api import sync_playwright, expect

BASE = "http://localhost:8080"
TEST_DIR = os.path.dirname(os.path.abspath(__file__))


# ============================================================
# Helpers
# ============================================================

def make_letter_url(lover_name, message, signature=""):
    """Generate a view.html URL with compressed data."""
    import urllib.parse
    try:
        sys.path.insert(0, os.path.join(TEST_DIR, "js"))
        # Use Node or inline JS approach - fall back to manual
        pass
    except:
        pass
    # We'll test this in the E2E test by extracting from the create flow
    return None


def check_a11y_heading(page, level, text):
    """Assert an h{level} element with given text exists."""
    els = page.locator(f"h{level}")
    texts = els.all_text_contents()
    return any(text in t for t in texts)


# ============================================================
# A. Landing Page — index.html
# ============================================================

class TestLandingPage:
    """Group A tests for index.html"""

    def __init__(self, page, is_mobile=False):
        self.p = page
        self.is_mobile = is_mobile

    def run_all(self):
        results = {}
        for name in sorted(dir(self)):
            if name.startswith("test_"):
                try:
                    getattr(self, name)()
                    results[name] = "PASS"
                except Exception as e:
                    results[name] = f"FAIL: {e}"
        return results

    # A1
    def test_nav_renders(self):
        nav = self.p.locator(".nav")
        expect(nav).to_be_visible()
        links = self.p.locator(".nav-links a")
        expect(links.first).to_be_visible()

    def test_nav_scrolled(self):
        self.p.evaluate("window.scrollTo(0, 100)")
        self.p.wait_for_timeout(400)
        expect(self.p.locator(".nav")).to_have_class(re.compile(r"scrolled"))

    def test_nav_open_letter_link(self):
        link = self.p.locator('.nav-links a.btn-primary')
        expect(link).to_be_visible()
        href = link.get_attribute("href")
        assert href and "view.html" in href

    # A2
    def test_hero_h1_renders(self):
        h1 = self.p.locator("h1")
        expect(h1).to_be_visible()
        text = h1.text_content()
        assert "Love Letter Maker" in text or "Digital Love Letter" in text

    def test_hero_cta_buttons(self):
        btns = self.p.locator(".hero-actions .btn")
        expect(btns).to_have_count(2)

    def test_hero_floating_hearts(self):
        hearts = self.p.locator(".floating-hearts span")
        assert hearts.count() == 6

    # A3
    def test_steps_count(self):
        steps = self.p.locator(".step-item")
        assert steps.count() == 4

    def test_step_labels(self):
        labels = self.p.locator(".step-item h3").all_text_contents()
        expected_substrings = ["Write", "Generate", "Share", "Open & Read"]
        for i, exp in enumerate(expected_substrings):
            assert exp.lower() in labels[i].lower(), f"Step {i+1}: expected '{exp}' in '{labels[i]}'"

    def test_step_icons_are_svg(self):
        # Step 2,3,4 should be SVGs (not HTML entities)
        icons = self.p.locator(".step-icon")
        for i in range(1, icons.count()):  # skip step 0 (pencil entity)
            html = icons.nth(i).inner_html()
            assert "<svg" in html, f"Step {i+1} icon should be SVG"

    def test_step_arrows(self):
        arrows = self.p.locator(".step-arrow svg")
        assert arrows.count() == 3

    # A4
    def test_feature_cards_count(self):
        cards = self.p.locator(".feature-card")
        assert cards.count() == 3

    def test_feature_cards_have_content(self):
        cards = self.p.locator(".feature-card")
        for i in range(cards.count()):
            title = cards.nth(i).locator("h3")
            expect(title).to_be_visible()
            assert len(title.text_content().strip()) > 0

    # A5
    def test_form_renders(self):
        expect(self.p.locator("#loverName")).to_be_visible()
        expect(self.p.locator("#loveMessage")).to_be_visible()
        expect(self.p.locator("#signature")).to_be_visible()
        expect(self.p.locator("#submitBtn")).to_be_visible()

    def test_char_counter_updates(self):
        ta = self.p.locator("#loveMessage")
        ta.fill("Hello")
        counter = self.p.locator("#charCount")
        assert counter.text_content() == "5"

    def test_form_empty_submit_shows_error(self):
        # Clear fields
        self.p.locator("#loverName").fill("")
        self.p.locator("#loveMessage").fill("")
        self.p.locator("#submitBtn").click()
        self.p.wait_for_timeout(500)
        # Error message should appear (a fixed positioned div)
        err = self.p.locator('div[style*="position: fixed"]')
        assert err.count() > 0

    def test_form_valid_submit(self):
        self.p.locator("#loverName").fill("TestUser")
        self.p.locator("#loveMessage").fill("I love you. This is a test message for verification.")
        self.p.locator("#signature").fill("Tester")
        self.p.locator("#submitBtn").click()
        self.p.wait_for_timeout(1500)
        # Result card should be visible
        result = self.p.locator("#resultCard")
        expect(result).to_be_visible()
        # Link should be populated
        link_input = self.p.locator("#resultLink")
        assert len(link_input.input_value().strip()) > 0

    def test_copy_button_renders(self):
        expect(self.p.locator("#copyBtn")).to_be_visible()

    def test_poster_generates(self):
        poster = self.p.locator("#posterPreview")
        expect(poster).to_be_visible()
        src = poster.get_attribute("src")
        assert src and src.startswith("data:image/png")

    # A6
    def test_history_empty_state(self):
        empty = self.p.locator("#historyEmpty")
        expect(empty).to_be_visible()

    def test_history_after_creation(self):
        items = self.p.locator(".history-item")
        assert items.count() >= 1
        first_to = items.first.locator(".history-item-to")
        assert "TestUser" in first_to.text_content()

    def test_history_has_actions(self):
        item = self.p.locator(".history-item").first
        btns = item.locator("button, a")
        assert btns.count() >= 2

    # A7
    def test_faq_count(self):
        items = self.p.locator(".faq-item")
        assert items.count() == 6

    def test_faq_has_questions(self):
        items = self.p.locator(".faq-item h3")
        for i in range(items.count()):
            assert len(items.nth(i).text_content().strip()) > 0

    # A8
    def test_title_tag(self):
        title = self.p.title()
        assert "Love Letter Maker" in title or "love letter maker" in title.lower()

    def test_meta_description(self):
        desc = self.p.locator('meta[name="description"]').get_attribute("content")
        assert desc and len(desc) > 20

    def test_json_ld_valid(self):
        script = self.p.locator('script[type="application/ld+json"]')
        raw = script.text_content()
        data = json.loads(raw)
        assert data["@type"] == "WebApplication"
        assert "featureList" in data
        assert len(data["featureList"]) >= 4

    def test_json_ld_has_keywords(self):
        script = self.p.locator('script[type="application/ld+json"]')
        raw = script.text_content()
        data = json.loads(raw)
        all_text = json.dumps(data).lower()
        for kw in ["love letter generator", "digital love letter", "love letter maker"]:
            assert kw in all_text, f"Keyword '{kw}' missing from JSON-LD"

    # A9
    def test_footer_renders(self):
        footer = self.p.locator("footer")
        expect(footer).to_be_visible()
        assert len(footer.text_content().strip()) > 0

    # A10
    def test_responsive_nav_hides_links(self):
        if self.is_mobile:
            links = self.p.locator(".nav-links a:not(.btn)")
            for i in range(links.count()):
                expect(links.nth(i)).not_to_be_visible()

    def test_responsive_steps_stack(self):
        if self.is_mobile:
            flow = self.p.locator(".steps-flow")
            # On mobile, flex-direction is column
            display = flow.evaluate("el => getComputedStyle(el).flexDirection")
            assert display == "column"


# ============================================================
# B. Letter View Page — view.html
# ============================================================

class TestViewPage:
    """Group B tests for view.html"""

    def __init__(self, page, is_mobile=False):
        self.p = page
        self.is_mobile = is_mobile

    def run_all(self):
        results = {}
        for name in sorted(dir(self)):
            if name.startswith("test_"):
                try:
                    getattr(self, name)()
                    results[name] = "PASS"
                except Exception as e:
                    results[name] = f"FAIL: {e}"
        return results

    # B1
    def test_loader_visible(self):
        expect(self.p.locator(".letter-loader")).to_be_visible()

    def test_loader_heart(self):
        expect(self.p.locator(".loader-heart")).to_be_visible()

    def test_loader_text(self):
        txt = self.p.locator(".loader-text")
        expect(txt).to_be_visible()
        assert len(txt.text_content().strip()) > 0

    def test_start_button_appears(self):
        self.p.wait_for_timeout(2000)
        btn = self.p.locator("#startBtn")
        expect(btn).to_be_visible()

    # B2
    def test_start_btn_reveals_letter(self):
        self.p.locator("#startBtn").click()
        self.p.wait_for_timeout(1500)
        expect(self.p.locator(".letter-loader")).to_have_class(re.compile(r"hidden"))
        expect(self.p.locator("#letterContainer")).to_have_class(re.compile(r"visible"))
        expect(self.p.locator(".letter-header h1")).to_be_visible()

    def test_typewriter_runs(self):
        # After clicking start, body gets text
        body = self.p.locator("#letterBody")
        self.p.wait_for_timeout(3000)
        text = body.text_content()
        assert len(text) > 0

    def test_fallback_message(self):
        body = self.p.locator("#letterBody")
        self.p.wait_for_timeout(5000)
        text = body.text_content()
        assert "heart" in text.lower() or "love" in text.lower()

    # B3
    def test_music_button_visible(self):
        expect(self.p.locator("#musicBtn")).to_be_visible()

    def test_music_button_toggle(self):
        btn = self.p.locator("#musicBtn")
        btn.click()
        self.p.wait_for_timeout(300)
        # Should toggle between muted/playing classes
        has_playing = self.p.locator("#musicBtn.playing").count() > 0
        has_muted = self.p.locator("#musicBtn.muted").count() > 0
        assert has_playing or has_muted

    # B4
    def test_petals_spawn(self):
        self.p.wait_for_timeout(2000)
        petals = self.p.locator(".petal")
        # Should have some petals after 2s
        assert petals.count() >= 1

    def test_petal_has_css_vars(self):
        self.p.wait_for_timeout(1000)
        petal = self.p.locator(".petal").first
        style = petal.get_attribute("style") or ""
        assert "--random-x" in style or "--random-rotate" in style or "--fall-height" in style

    # B5
    def test_create_link_visible(self):
        link = self.p.locator("#createLink")
        expect(link).to_be_visible()
        href = link.get_attribute("href")
        assert "index.html" in href

    # B6 (tested via E2E flow)

    # B7
    def test_responsive_music_btn(self):
        if self.is_mobile:
            btn = self.p.locator("#musicBtn")
            size = btn.evaluate("el => { const s = getComputedStyle(el); return {w: s.width, h: s.height} }")
            w = float(size["w"].replace("px", ""))
            assert w <= 42, f"Mobile music button too wide: {w}px"


# ============================================================
# C. Cross-Page E2E
# ============================================================

class TestE2E:
    """Group C E2E tests"""

    def __init__(self, p_ctx):
        self.ctx = p_ctx

    def run_all(self):
        results = {}
        for name in sorted(dir(self)):
            if name.startswith("test_"):
                try:
                    getattr(self, name)()
                    results[name] = "PASS"
                except Exception as e:
                    results[name] = f"FAIL: {e}"
        return results

    def test_create_share_view_flow(self):
        """C1: Create letter -> extract link -> open link -> verify content"""
        page = self.ctx.new_page()

        # Step 1: Create letter
        page.goto(f"{BASE}/index.html")
        page.wait_for_load_state("networkidle")
        page.locator("#loverName").fill("Darling")
        msg = "I love you. This is my letter to you."
        page.locator("#loveMessage").fill(msg)
        page.locator("#signature").fill("Me")
        page.locator("#submitBtn").click()
        page.wait_for_timeout(2000)

        # Step 2: Extract link
        link_input = page.locator("#resultLink")
        letter_url = link_input.input_value()
        assert "view.html?d=" in letter_url, f"Invalid letter URL: {letter_url}"

        # Step 3: Open the letter
        page.goto(letter_url)
        page.wait_for_load_state("networkidle")

        # Step 4: Verify content loads
        page.locator("#startBtn").click()
        page.wait_for_timeout(2000)

        # Wait for typewriter to type enough
        page.wait_for_timeout(4000)
        body = page.locator("#letterBody")
        text = body.text_content()
        assert "Darling" in page.locator("#letterTo").text_content()
        assert "love" in text.lower()

        page.close()

    def test_history_persists(self):
        """C2: Create letter, reload, verify history persists"""
        page = self.ctx.new_page()
        page.goto(f"{BASE}/index.html")
        page.wait_for_load_state("networkidle")

        # Clear existing history
        page.evaluate("localStorage.removeItem('love_letters_v1')")
        page.reload()
        page.wait_for_load_state("networkidle")

        # Create a letter
        page.locator("#loverName").fill("HistoryTest")
        page.locator("#loveMessage").fill("Test message for history persistence.")
        page.locator("#signature").fill("Tester")
        page.locator("#submitBtn").click()
        page.wait_for_timeout(2000)

        # Reload
        page.reload()
        page.wait_for_load_state("networkidle")

        # Verify history entry exists
        items = page.locator(".history-item")
        assert items.count() >= 1
        assert "HistoryTest" in items.first.locator(".history-item-to").text_content()

        page.close()


# ============================================================
# Test Runner
# ============================================================

def run_all_tests(browser_type="chromium"):
    all_results = {}
    with sync_playwright() as p:
        browser = getattr(p, browser_type).launch(headless=True)

        # --- Desktop tests ---
        ctx_d = browser.new_context(viewport={"width": 1280, "height": 720})
        page_d = ctx_d.new_page()
        page_d.goto(f"{BASE}/index.html")
        page_d.wait_for_load_state("networkidle")

        landing_d = TestLandingPage(page_d, is_mobile=False)
        all_results["Desktop-Landing"] = landing_d.run_all()

        # View page (desktop)
        page_d.goto(f"{BASE}/view.html")
        page_d.wait_for_load_state("networkidle")
        view_d = TestViewPage(page_d, is_mobile=False)
        all_results["Desktop-View"] = view_d.run_all()

        ctx_d.close()

        # --- Mobile tests ---
        ctx_m = browser.new_context(
            viewport={"width": 390, "height": 844},
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)"
        )
        page_m = ctx_m.new_page()
        page_m.goto(f"{BASE}/index.html")
        page_m.wait_for_load_state("networkidle")

        landing_m = TestLandingPage(page_m, is_mobile=True)
        all_results["Mobile-Landing"] = landing_m.run_all()

        page_m.goto(f"{BASE}/view.html")
        page_m.wait_for_load_state("networkidle")
        view_m = TestViewPage(page_m, is_mobile=True)
        all_results["Mobile-View"] = view_m.run_all()

        ctx_m.close()

        # --- E2E tests ---
        ctx_e = browser.new_context(viewport={"width": 1280, "height": 720})
        e2e = TestE2E(ctx_e)
        all_results["E2E"] = e2e.run_all()
        ctx_e.close()

        browser.close()

    return all_results


def print_results(results):
    passed = 0
    failed = 0
    print("=" * 70)
    print("  LOVE LETTER WEBSITE — TEST RESULTS")
    print("=" * 70)
    for group, tests in sorted(results.items()):
        print(f"\n  [{group}]")
        for test, status in sorted(tests.items()):
            if status == "PASS":
                print(f"    ✓ {test}")
                passed += 1
            else:
                print(f"    ✗ {test}: {status}")
                failed += 1
    print("\n" + "=" * 70)
    total = passed + failed
    print(f"  Total: {total}  |  Passed: {passed}  |  Failed: {failed}")
    if total > 0:
        print(f"  Pass rate: {passed/total*100:.1f}%")
    print("=" * 70)
    return failed == 0


if __name__ == "__main__":
    import time
    start = time.time()
    results = run_all_tests()
    elapsed = time.time() - start
    ok = print_results(results)
    print(f"\n  Duration: {elapsed:.1f}s")
    sys.exit(0 if ok else 1)
