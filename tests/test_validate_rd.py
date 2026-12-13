import copy
import json
import unittest
from pathlib import Path
from scripts.validate_rd import validate_storyboard

ROOT = Path(__file__).resolve().parents[1]

class StoryboardTests(unittest.TestCase):
    def setUp(self):
        self.brief = json.loads((ROOT / "06-specifications/examples/brief.json").read_text())
        self.story = json.loads((ROOT / "06-specifications/examples/storyboard-60s-25.json").read_text())

    def test_fixture(self):
        self.assertEqual(self.story["durationInFrames"], 1800)
        self.assertEqual(len(self.story["shots"]), 25)
        self.assertEqual(validate_storyboard(self.story, self.brief), [])

    def test_timing(self):
        self.story["shots"][1]["startFrame"] += 1
        self.assertTrue(validate_storyboard(self.story, self.brief))

    def test_duration(self):
        self.story["shots"][-1]["durationInFrames"] += 1
        self.assertTrue(validate_storyboard(self.story, self.brief))

    def test_duplicate_id(self):
        self.story["shots"][1]["id"] = self.story["shots"][0]["id"]
        self.assertTrue(validate_storyboard(self.story, self.brief))

    def test_invalid_family(self):
        self.story["shots"][0]["family"] = "video"
        self.assertTrue(validate_storyboard(self.story, self.brief))

    def test_duplicate_dna(self):
        self.story["shots"][1]["visualDNA"] = copy.deepcopy(self.story["shots"][0]["visualDNA"])
        self.assertTrue(validate_storyboard(self.story, self.brief))

    def test_negative_seed(self):
        self.story["shots"][0]["seed"] = -1
        self.assertTrue(validate_storyboard(self.story, self.brief))

if __name__ == "__main__":
    unittest.main()
