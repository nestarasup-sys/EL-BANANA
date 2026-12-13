import unittest
from scripts.validate_dynamic import load_fixture, validate_dynamic

class DynamicTests(unittest.TestCase):
    def setUp(self):
        self.data, self.brief = load_fixture()
        self.shots = [s for seq in self.data["sequences"] for scene in seq["scenes"] for s in scene["shots"]]

    def test_fixture(self):
        self.assertEqual(self.data["durationInFrames"], 1800)
        self.assertEqual(len(self.shots), 12)
        self.assertEqual(sum(s["kind"] == "living" for s in self.shots), 2)
        self.assertEqual(validate_dynamic(self.data, self.brief), [])

    def test_exact_optional(self):
        self.brief.update(shotCountPolicy="exact", shotCount=12)
        self.assertEqual(validate_dynamic(self.data, self.brief), [])
        self.brief["shotCount"] = 30
        self.assertTrue(validate_dynamic(self.data, self.brief))

    def test_beat_gap(self):
        self.shots[3]["beats"][1]["startFrame"] += 1
        self.assertTrue(validate_dynamic(self.data, self.brief))

    def test_focus(self):
        self.shots[3]["beats"][0]["focusLayerId"] = "missing"
        self.assertTrue(validate_dynamic(self.data, self.brief))

    def test_layer_bounds(self):
        self.shots[3]["layers"][0]["endFrame"] += 1
        self.assertTrue(validate_dynamic(self.data, self.brief))

    def test_no_overlap(self):
        self.shots[3]["layers"] = [self.shots[3]["layers"][0]]
        self.assertTrue(validate_dynamic(self.data, self.brief))

    def test_duration(self):
        self.shots[-1]["durationInFrames"] += 1
        self.assertTrue(validate_dynamic(self.data, self.brief))
