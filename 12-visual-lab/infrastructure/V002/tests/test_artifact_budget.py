import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from check_artifact_budget import upload_allowed, validate_bundle


class ArtifactBudgetTests(unittest.TestCase):
    def test_upload_guard_requires_every_success(self):
        self.assertTrue(upload_allowed("success", "success", True))
        for args in (("failure", "success", False), ("success", "failure", False),
                     ("skipped", "success", False), (None, "success", False),
                     ("success", None, False), ("success", "success", False)):
            self.assertFalse(upload_allowed(*args))

    def populate(self, root):
        (root / "environment.json").write_text("{}", encoding="utf-8")
        (root / "fixture-validation.json").write_text("{}", encoding="utf-8")

    def test_allowlist_passes(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d); self.populate(root)
            self.assertEqual(validate_bundle(root)["status"], "pass")

    def test_failed_inputs(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d); self.populate(root)
            (root / "video.mp4").write_bytes(b"x")
            self.assertEqual(validate_bundle(root)["status"], "fail")

    def test_size_limit_fails(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d); self.populate(root)
            self.assertEqual(validate_bundle(root, 1)["status"], "fail")

    def test_missing_file_fails(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d); (root / "environment.json").write_text("{}")
            self.assertEqual(validate_bundle(root)["status"], "fail")

    def test_directory_fails(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d); self.populate(root); (root / "nested").mkdir()
            self.assertEqual(validate_bundle(root)["status"], "fail")

    @unittest.skipUnless(hasattr(Path, "symlink_to"), "symlinks unsupported")
    def test_symlink_fails(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d); self.populate(root)
            target = root / "environment.json"
            target.unlink()
            try: target.symlink_to(root / "fixture-validation.json")
            except OSError: self.skipTest("symlink creation denied")
            self.assertEqual(validate_bundle(root)["status"], "fail")


if __name__ == "__main__": unittest.main()
