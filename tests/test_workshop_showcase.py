import json
import re
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "assets/images/workshop"
LOCALES = ("zh-Hant", "zh-Hans", "en")


class WorkshopShowcaseTests(unittest.TestCase):
    def test_gallery_and_steam_items(self):
        html = (ROOT / "creator-json.html").read_text(encoding="utf-8")
        home = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="creator-json.html#workshop-pets"', home)
        self.assertIn('id="workshop-pets"', html)
        self.assertIn("https://steamcommunity.com/app/5069160/workshop/", html)
        script = (ROOT / "assets/js/workshop.js").read_text(encoding="utf-8")
        pets, _ = json.JSONDecoder().raw_decode(script.split("const pets = ", 1)[1])
        self.assertEqual(len(pets), 12)
        self.assertEqual([pet["names"][0] for pet in pets[-2:]], ["午夜紅線", "月夜守密人"])
        self.assertIn(pets[10]["url"], html)
        self.assertEqual(html.count('class="ws-pick" aria-pressed="true"'), 1)
        self.assertIn("首波十款", html)
        for pet in pets[-2:]:
            self.assertIn(pet["names"][0], home)
            self.assertIn(pet["names"][0], html)
        self.assertEqual(html.count('class="ws-pick"'), len(pets))
        self.assertEqual(len({pet["url"] for pet in pets}), len(pets))
        for i, pet in enumerate(pets, 1):
            self.assertRegex(pet["url"], r"^https://steamcommunity\.com/sharedfiles/filedetails/\?id=\d+$")
            self.assertEqual(pet["key"], f"{i:02d}")
            for field in ("names", "actions", "lines"):
                self.assertEqual(len(pet[field]), len(LOCALES))
                self.assertTrue(all(pet[field]))
            for frame in range(1, 7):
                image = MEDIA / f"{i:02d}-{frame}.png"
                self.assertTrue(image.read_bytes().startswith(b"\x89PNG\r\n\x1a\n"))

    def test_film_and_subtitles(self):
        html = (ROOT / "creator-json.html").read_text(encoding="utf-8")
        clip = re.search(r"<video\b.*?</video>", html, re.S)[0]
        self.assertNotIn("autoplay", clip)
        self.assertIn("controls", clip)
        for filename in ("desktop-pet-workshop.mp4", "workshop-poster.png"):
            self.assertIn(filename, clip)
            self.assertTrue((MEDIA / filename).is_file())
        self.assertEqual(re.findall(r'srclang="([^"]+)"', clip), list(LOCALES))
        for locale in LOCALES:
            cues = (MEDIA / f"{locale}.vtt").read_text(encoding="utf-8")
            self.assertTrue(cues.startswith("WEBVTT\n\n"))
            self.assertEqual(cues.count(" --> "), 12)
            self.assertIn("KPI", cues)

    def test_pose_example_and_json_fragments(self):
        for locale in LOCALES:
            guide = (ROOT / f"docs/workshop-creator-json-guide.{locale}.md").read_text(encoding="utf-8")
            examples = re.findall(r"```json\n(.*?)\n```", guide, re.S)
            pose = json.loads(examples[0])["pose"]
            self.assertEqual(len(pose["animation_paths"]), 6)
            self.assertTrue(pose["bubble_texts"])
            self.assertEqual(set(pose["bubble_texts_i18n"]), set("zh zh_cn en ja fr de es ru pt ko".split()))
            self.assertIn("steam_published_file_id", guide)
            for example in examples:
                json.loads(example if example.startswith("{") else "{" + example + "}")
