import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))
from b01_state import frame_state, load_fixture, state_sha256, svg_frame, validate_svg

FIXTURE = load_fixture(HERE.parent / "V001" / "fixtures" / "B01.json")


class B01StateTests(unittest.TestCase):
    def test_endpoints_and_scaling(self):
        first = frame_state(FIXTURE, 0)
        last = frame_state(FIXTURE, 149)
        self.assertEqual(first["eased"], 0)
        self.assertEqual(last["eased"], 1)
        self.assertEqual(last["parallax"], {"background": -60, "midground": 120, "foreground": 240})
        self.assertEqual(first["morphPoints"], FIXTURE["morph"]["from"])
        self.assertEqual(last["morphPoints"], FIXTURE["morph"]["to"])
        self.assertEqual(first["scale"], 1 / 3)
        self.assertEqual(len(first["joints"]), 3)

    def test_arbitrary_order_repeats_exactly(self):
        for frame in (149, 0, 74, 37, 112):
            state = frame_state(FIXTURE, frame)
            self.assertEqual(state_sha256(state), state_sha256(frame_state(FIXTURE, frame)))
            self.assertEqual(svg_frame(FIXTURE, frame), svg_frame(FIXTURE, frame))
            validate_svg(svg_frame(FIXTURE, frame))

    def test_bad_frame_rejected(self):
        for frame in (-1, 150, 1.5, True, "37"):
            with self.assertRaises(ValueError):
                frame_state(FIXTURE, frame)

    def test_stroke_reveal_is_monotone(self):
        values = [frame_state(FIXTURE, f)["strokeReveal"] for f in range(150)]
        self.assertEqual(values[0], 0)
        self.assertEqual(values[-1], 1)
        self.assertEqual(values, sorted(values))


if __name__ == "__main__":
    unittest.main()
