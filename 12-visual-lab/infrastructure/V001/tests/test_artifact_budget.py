import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))

from check_artifact_budget import validate_bundle


class ArtifactBudgetTests(unittest.TestCase):
    def test_allowlisted_reports_fit(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "environment.json").write_text("{}", encoding="utf-8")
            (root / "fixture-validation.json").write_text("{}", encoding="utf-8")
            self.assertEqual(validate_bundle(root)["status"], "pass")

    def test_unexpected_file_is_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            for name in ("environment.json", "fixture-validation.json"):
                (root / name).write_text("{}", encoding="utf-8")
            (root / "video.mp4").write_bytes(b"not an artifact")
            self.assertEqual(validate_bundle(root)["status"], "fail")

    def test_size_limit_is_enforced(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "environment.json").write_text("12345", encoding="utf-8")
            (root / "fixture-validation.json").write_text("{}", encoding="utf-8")
            self.assertEqual(validate_bundle(root, max_bytes=4)["status"], "fail")


if __name__ == "__main__":
    unittest.main()
