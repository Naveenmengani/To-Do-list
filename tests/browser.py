"""Run against a fresh local instance using Chrome and Python Playwright."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def check(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 900})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(10000)
    page.goto("http://127.0.0.1:8090/")
    for task in ("Write a REST endpoint", "Review SQL joins", "Check invalid quantities"):
        page.get_by_label("New task").fill(task)
        page.get_by_role("button", name="Add task").click()
    page.get_by_role("checkbox").first.check()
    page.reload()
    expect(page.locator("#progress")).to_have_text("1 of 3 done")
    expect(page.get_by_role("checkbox").first).to_be_checked()
    assert page.locator("#task").evaluate("el => el.clientWidth >= 200")
    page.screenshot(path=f"previews/study-{width}.png", full_page=True)
    page.get_by_role("button", name="Done", exact=True).click()
    expect(page.locator("li")).to_have_count(1)
    page.get_by_role("button", name="Remove Write a REST endpoint").click()
    expect(page.locator("li")).to_have_count(0)
    page.get_by_role("button", name="Open", exact=True).click()
    expect(page.locator("li")).to_have_count(2)
    # Simulate two saved tasks sharing the same ID after an interrupted migration.
    page.evaluate("""localStorage.setItem('study-queue.v1', JSON.stringify([
        {id: 1, text: 'Read', done: false}, {id: 1, text: 'Write', done: false}
    ]))""")
    page.reload()
    page.get_by_role("checkbox", name="Read").check()
    expect(page.get_by_role("checkbox", name="Write")).not_to_be_checked()
    page.get_by_role("button", name="Remove Read").click()
    page.reload()
    expect(page.get_by_role("checkbox", name="Write")).to_have_count(1)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert not errors, errors
    page.close()
    print(f"Browser checks passed at {width}px")


with sync_playwright() as pw:
    Path("previews").mkdir(exist_ok=True)
    chrome = pw.chromium.launch(channel="chrome")
    try:
        for width in (1280, 375):
            check(chrome, width)
    finally:
        chrome.close()
