import copy
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

from generate_b03 import generate, serialized
from validate_fixtures import load_fixtures, validate_fixture_set


class FixtureTests(unittest.TestCase):
    def setUp(self):
        self.fixtures = load_fixtures()

    def test_canonical_fixture_set(self):
        self.assertEqual(validate_fixture_set(self.fixtures), [])

    def test_b03_generator_matches_materialized_inputs(self):
        self.assertEqual(serialized(generate(self.fixtures["B03"])), serialized(self.fixtures["B03_positions"]))

    def test_negative_b01_missing_frame(self):
        data = copy.deepcopy(self.fixtures)
        data["B01"]["frameRange"]["endExclusive"] = 149
        self.assertTrue(validate_fixture_set(data))

    def test_negative_b01_out_of_bounds_geometry(self):
        data = copy.deepcopy(self.fixtures)
        data["B01"]["morph"]["from"][0] = 1921
        self.assertTrue(validate_fixture_set(data))

    def test_negative_b03_seed_mismatch(self):
        data = copy.deepcopy(self.fixtures)
        data["B03"]["seed"] = 710
        self.assertTrue(validate_fixture_set(data))

    def test_negative_b03_particle_count(self):
        data = copy.deepcopy(self.fixtures)
        data["B03_positions"]["positionsByCount"]["1000"].pop()
        self.assertTrue(validate_fixture_set(data))

    def test_negative_b04_invalid_overlap(self):
        data = copy.deepcopy(self.fixtures)
        data["B04"]["shots"][2]["startFrame"] = 211
        self.assertTrue(validate_fixture_set(data))

    def test_negative_b02_diacritic_changed(self):
        data = copy.deepcopy(self.fixtures)
        data["B02"]["words"][0]["text"] = "ACAO"
        self.assertTrue(validate_fixture_set(data))


if __name__ == "__main__":
    unittest.main()
