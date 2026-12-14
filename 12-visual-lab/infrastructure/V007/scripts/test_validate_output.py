import tempfile
import unittest
from pathlib import Path

from scripts.validate_output import ALLOWED_VIDEOS, allowed_artifact

class ArtifactGateTests(unittest.TestCase):
    def test_exact_video_allowlist(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp)
            for name in ALLOWED_VIDEOS:
                self.assertTrue(allowed_artifact(output / name, output))
            self.assertFalse(allowed_artifact(output / "random.mp4", output))
            self.assertFalse(allowed_artifact(output / "../secret.mp4", output))
            self.assertFalse(allowed_artifact(output / "nested" / "v007-v0-signal-form.mp4", output))

    def test_sheet_and_validation_report_are_allowlisted(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp)
            self.assertTrue(allowed_artifact(output / "v007-contact-sheet.jpg", output))
            self.assertTrue(allowed_artifact(output / "validation.json", output))
            self.assertFalse(allowed_artifact(output / "not-validation.json", output))

if __name__ == "__main__":
    unittest.main()
