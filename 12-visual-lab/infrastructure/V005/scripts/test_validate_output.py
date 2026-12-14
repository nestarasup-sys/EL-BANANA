from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
VALIDATOR = ROOT / "scripts" / "validate_output.py"


class ValidatorGateTests(unittest.TestCase):
    def test_missing_video_fails_closed_and_emits_false(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            out_dir = Path(temp) / "outputs"
            output_file = Path(temp) / "github-output.txt"
            env = {**os.environ, "GITHUB_OUTPUT": str(output_file)}
            result = subprocess.run(
                [sys.executable, str(VALIDATOR), "--out-dir", str(out_dir)],
                capture_output=True,
                text=True,
                env=env,
            )
            self.assertEqual(result.returncode, 1)
            report = json.loads((out_dir / "validation.json").read_text(encoding="utf-8"))
            self.assertFalse(report["pass"])
            self.assertTrue(any("missing video" in error for error in report["errors"]))
            self.assertEqual(output_file.read_text(encoding="utf-8"), "pass=false\n")

    def test_video_argument_cannot_escape_output_directory(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            out_dir = Path(temp) / "outputs"
            out_dir.mkdir()
            outside = Path(temp) / "outside.mp4"
            outside.write_bytes(b"not a video")
            result = subprocess.run(
                [sys.executable, str(VALIDATOR), "--out-dir", str(out_dir), "--video", "../outside.mp4"],
                capture_output=True,
                text=True,
            )
            self.assertEqual(result.returncode, 1)
            report = json.loads((out_dir / "validation.json").read_text(encoding="utf-8"))
            self.assertFalse(report["pass"])
            self.assertIn("video path must remain inside the output directory", report["errors"])

    def test_proposal_upload_requires_success_and_explicit_validator_pass(self) -> None:
        proposal = (ROOT / "ci" / "workflow-proposal.yml.example").read_text(encoding="utf-8")
        self.assertIn("if: ${{ success() && steps.validate.outputs.pass == 'true' }}", proposal)
        self.assertIn("python3 -m unittest scripts.test_validate_output -v", proposal)
        self.assertIn("node --experimental-strip-types scripts/state-hash.mjs > outputs/state-hash.json", proposal)


if __name__ == "__main__":
    unittest.main()
