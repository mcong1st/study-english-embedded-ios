import os
import sys
import time
import subprocess
from playwright.sync_api import sync_playwright

APP_DIR = '/home/antigravity/study-english-vn'
ART_DIR = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/079ffade-0cb1-4bba-b2d4-3c712a82d00d'

server = subprocess.Popen(
    ['python3', '-m', 'http.server', '8771', '--bind', '127.0.0.1'],
    cwd=APP_DIR,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL
)
time.sleep(1.0)

app_errors = []
def on_console(msg, prefix=''):
    if msg.type == 'error':
        txt = msg.text or ''
        # Ignore sandbox HTTPS proxy TLS cert errors for external Google/Firebase endpoints on local http.server
        if 'ERR_CERT_AUTHORITY_INVALID' in txt or 'Failed to load resource' in txt:
            return
        app_errors.append(f'{prefix}CONSOLE_ERR: {txt}')

try:
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # 1. Desktop 1440x900
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900})
        page = ctx.new_page()
        page.on('console', lambda m: on_console(m, 'DESK '))
        page.on('pageerror', lambda e: app_errors.append(f'DESK PAGEERROR: {e}'))

        page.goto('http://localhost:8771/', wait_until='networkidle')
        page.wait_for_timeout(450)
        assert 'Study Master' in page.title(), f'Unexpected title: {page.title()}'

        # A. Practice Center: 16 Calculators (with teaching guide & OVER8=0x2D5) + 12 Debugging Academy
        page.locator('#sidebar-nav [data-route="practice"]').click()
        page.wait_for_timeout(350)
        assert page.locator('[data-pc-calc]').count() == 16, 'Expected 16 calculators'
        page.locator('[data-pc-calc="uart-baud"]').click()
        page.wait_for_timeout(200)
        page.select_option('#pc-in-os', '8')
        page.wait_for_timeout(200)
        pc_txt = page.locator('#pc-panel').inner_text()
        assert '0x2D5' in pc_txt, f'Expected OVER8 BRR 0x2D5 in calculator output'
        assert 'Ví dụ giải mẫu' in pc_txt or 'Định nghĩa biến' in pc_txt
        page.screenshot(path=os.path.join(ART_DIR, 'desktop_v2_practice.png'), full_page=False)

        # Debugging Academy progressive unlock + possibleCauses + prevention
        page.locator('[data-pc-tab="debugging"]').click()
        page.wait_for_timeout(250)
        assert page.locator('[data-dbg-id]').count() == 12, 'Expected 12 debug cases'
        assert page.locator('#dbg-solution-box').count() == 0, 'Solution must NOT be spoiled upfront!'
        assert 'NGUYÊN NHÂN KHẢ DĨ' in page.locator('#pc-panel').inner_text().upper() or 'khả dĩ' in page.locator('#pc-panel').inner_text().lower()
        page.locator('#dbg-unlock-step').click()
        page.wait_for_timeout(150)
        page.locator('input[name="dbg-hyp"][value="0"]').check()
        page.locator('#dbg-check-btn').click()
        page.wait_for_timeout(200)
        assert page.locator('#dbg-feedback').count() == 1
        assert page.locator('#dbg-solution-box').count() == 0
        page.locator('input[name="dbg-hyp"][value="1"]').check()
        page.locator('#dbg-check-btn').click()
        page.wait_for_timeout(200)
        assert page.locator('#dbg-solution-box').count() == 1
        assert 'phòng ngừa' in page.locator('#dbg-solution-box').inner_text().lower()

        # B. Embedded Lesson Detail Page (e2-l10 CAN Bus): Mastery Card + Interactive Graded Check
        page.evaluate("() => window.LexiApp.navigate('embedded', { tab: 'roadmap', lessonId: 'e2-l10' })")
        page.wait_for_timeout(350)
        emb_txt = page.locator('#main-content').inner_text()
        assert 'Mục tiêu Năng lực Đầu ra' in emb_txt, 'Expected Mastery Card on Embedded lesson'
        page.locator('[data-lesson-sub="check"]').click()
        page.wait_for_timeout(200)
        page.locator('[data-mastery-pick="e2-l10"][data-mastery-opt="0"]').click()
        page.wait_for_timeout(200)
        assert 'Chính xác!' in page.locator('#main-content').inner_text()
        page.screenshot(path=os.path.join(ART_DIR, 'desktop_v21_lesson_mastery.png'), full_page=False)

        # C. PCB Level Detail Page (pcb-l6): Mastery Card + 4 enriched chapters
        page.evaluate("() => window.LexiApp.navigate('embedded', { tab: 'pcb', sub: 'levels' })")
        page.wait_for_timeout(300)
        page.locator('[data-pcb-lv="pcb-l6"]').click()
        page.wait_for_timeout(250)
        assert 'Mục tiêu Năng lực Đầu ra' in page.locator('#main-content').inner_text()
        assert page.locator('[data-pcb-chap="ch-4"]').count() == 1, 'Expected 4th enriched chapter on pcb-l6'

        # D. English x Engineering (15 topics + wordFamily + Datasheet Reading Note)
        page.locator('#sidebar-nav [data-route="tech-english"]').click()
        page.wait_for_timeout(300)
        assert page.locator('[data-ee-topic]').count() == 15, 'Expected 15 English x Engineering topics'
        ee_txt = page.locator('#main-content').inner_text()
        assert 'Collocations:' in ee_txt and 'Kỹ năng Đọc Datasheet' in ee_txt
        page.locator('#ee-mark-read').click()
        page.wait_for_timeout(150)

        # E. Skills Studio: Pronunciation 18 Minimal Pairs + Writing Outline & Analyzer
        page.locator('[data-ws="english"]').first.click()
        page.wait_for_timeout(200)
        page.locator('#sidebar-nav [data-route="skills"]').click()
        page.wait_for_timeout(300)
        page.locator('[data-sk-tab="pronunciation"]').click()
        page.wait_for_timeout(250)
        assert page.locator('[data-pr-done]').count() == 24, 'Expected 18 minimal pairs + 6 connected speech'
        page.locator('[data-sk-tab="writing-lab"]').click()
        page.wait_for_timeout(250)
        page.fill('#wl-editor', 'Despite of very big challenges, engineers should explain me why clean power matters. However, systematic testing works.')
        page.click('#wl-analyze-btn')
        page.wait_for_timeout(200)
        assert 'despite of' in page.locator('#skills-panel').inner_text().lower()

        # F. Academy Project Center: verify 16 projects + Capstone 2S LiPo / TB6612FNG / 8 Decisions + 30 Exercises
        page.locator('#sidebar-nav [data-route="academy"]').click()
        page.wait_for_timeout(300)
        page.locator('[data-ac-tab="exercises"]').click()
        page.wait_for_timeout(250)
        assert page.locator('[data-ex-idx]').count() == 30, 'Expected 30 L1-L7 exercises'
        page.locator('[data-ac-tab="projects"]').click()
        page.wait_for_timeout(250)
        assert page.locator('[data-pidx]').count() == 16, 'Expected 16 projects in Project Center'
        cap_txt = page.locator('#main-content').inner_text()
        assert 'TB6612FNG' in cap_txt and '2S LiPo' in cap_txt and '8 Quyết định Thiết kế' in cap_txt
        page.screenshot(path=os.path.join(ART_DIR, 'desktop_v21_capstone.png'), full_page=False)

        # G. Competency Analytics (21 Skills)
        page.locator('#sidebar-nav [data-route="analytics"]').click()
        page.wait_for_timeout(300)
        an_txt = page.locator('#main-content').inner_text()
        assert 'English Academy (7 kỹ năng)' in an_txt and 'Embedded Systems Academy (7 kỹ năng)' in an_txt and 'PCB Design Academy (7 kỹ năng)' in an_txt
        page.screenshot(path=os.path.join(ART_DIR, 'desktop_v2_analytics.png'), full_page=False)

        # H. Error Notebook (9 categories + debugging mistake captured)
        page.locator('#sidebar-nav [data-route="mistakes"]').click()
        page.wait_for_timeout(300)
        opt_count = page.locator('#mv-category option').count()
        assert opt_count == 10, f'Expected All + 9 categories (10 options), got {opt_count}'

        desk_ov = page.evaluate('() => document.documentElement.scrollWidth - window.innerWidth')
        print('DESKTOP_OVERFLOW_PX:', desk_ov)
        assert desk_ov <= 1, f'Desktop overflow {desk_ov}px'

        # 2. iPhone 390x844
        mctx = browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        mpage = mctx.new_page()
        mpage.on('console', lambda m: on_console(m, 'MOB '))
        mpage.on('pageerror', lambda e: app_errors.append(f'MOB PAGEERROR: {e}'))

        mpage.goto('http://localhost:8771/', wait_until='networkidle')
        mpage.wait_for_timeout(400)
        mpage.evaluate("() => window.LexiApp.navigate('embedded', { tab: 'roadmap', lessonId: 'e2-l10' })")
        mpage.wait_for_timeout(350)
        mob_ov = mpage.evaluate('() => document.documentElement.scrollWidth - window.innerWidth')
        print('MOBILE_OVERFLOW_PX:', mob_ov)
        assert mob_ov <= 1, f'Mobile overflow {mob_ov}px'
        mpage.screenshot(path=os.path.join(ART_DIR, 'iphone_v21_lesson.png'), full_page=False)

        browser.close()
finally:
    server.terminate()

if app_errors:
    print('APP_ERRORS:', app_errors)
    sys.exit(1)
print('ALL_V21_E2E_REGRESSION_PASSED_0_ERRORS_0PX_OVERFLOW')
