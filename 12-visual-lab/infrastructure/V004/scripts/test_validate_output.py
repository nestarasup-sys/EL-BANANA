import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
import subprocess

sys.path.insert(0, str(Path(__file__).parent))
import validate_output


class OutputValidationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name) / "outputs"
        (self.root / "frames").mkdir(parents=True)
        (self.root / "v004-motion.mp4").write_bytes(b"synthetic-video")
        (self.root / "contact-sheet.png").write_bytes(b"synthetic-contact-sheet")
        for name in ("frame-001.png", "frame-002.png", "frame-003.png"):
            (self.root / "frames" / name).write_bytes(b"synthetic-frame")
        (self.root / "state-hash.json").write_text(json.dumps({"stateOnly": True, "frameCount": 360, "timelineStateSha256": "a" * 64}), encoding="utf-8")
        self.probe = {"streams": [{"codec_type": "video", "width": 640, "height": 360, "avg_frame_rate": "30/1", "nb_frames": "360", "nb_read_frames": "360"}], "format": {"duration": "12.000000"}}

    def tearDown(self):
        self.temp.cleanup()

    def fake_run(self, command):
        if command[0] == "ffprobe":
            return subprocess.CompletedProcess(command, 0, json.dumps(self.probe), "")
        return subprocess.CompletedProcess(command, 0, "", "")

    def test_valid_fixture_writes_hash_manifest(self):
        with patch.object(validate_output, "_run", side_effect=self.fake_run):
            result = validate_output.validate(self.root)
        self.assertEqual(result["manifest"]["decodedFrames"], 360)
        self.assertEqual(result["manifest"]["width"], 640)
        self.assertIsNone(result["manifest"]["pixelSha256"])
        self.assertTrue((self.root / "manifest.json").is_file())

    def test_wrong_frame_count_fails_closed(self):
        self.probe["streams"][0]["nb_read_frames"] = "359"
        with patch.object(validate_output, "_run", side_effect=self.fake_run):
            with self.assertRaisesRegex(validate_output.ValidationError, "360 decoded frames"):
                validate_output.validate(self.root)
        self.assertFalse((self.root / "manifest.json").exists())

    def test_video_budget_failure_fails_closed(self):
        with patch.object(validate_output, "VIDEO_LIMIT", 10), patch.object(validate_output, "_run", side_effect=self.fake_run):
            with self.assertRaisesRegex(validate_output.ValidationError, "video must be non-empty"):
                validate_output.validate(self.root)
        self.assertFalse((self.root / "manifest.json").exists())

    def test_total_artifact_budget_failure_fails_closed(self):
        with patch.object(validate_output, "ARTIFACT_LIMIT", 100), patch.object(validate_output, "_run", side_effect=self.fake_run):
            with self.assertRaisesRegex(validate_output.ValidationError, "artifact payload"):
                validate_output.validate(self.root)
        self.assertFalse((self.root / "manifest.json").exists())

    def test_unexpected_file_fails_closed(self):
        (self.root / "secret.txt").write_text("not an artifact", encoding="utf-8")
        with patch.object(validate_output, "_run", side_effect=self.fake_run):
            with self.assertRaisesRegex(validate_output.ValidationError, "unexpected artifact paths"):
                validate_output.validate(self.root)

    def test_audio_stream_fails_closed(self):
        self.probe["streams"].append({"codec_type": "audio"})
        with patch.object(validate_output, "_run", side_effect=self.fake_run):
            with self.assertRaisesRegex(validate_output.ValidationError, "audio streams"):
                validate_output.validate(self.root)

    def test_inactive_workflow_upload_requires_success_and_validation_pass(self):
        proposal = Path(__file__).parents[1] / "render-proposal.yml"
        self.assertNotIn(".github/workflows", proposal.as_posix())
        text = proposal.read_text(encoding="utf-8")
        upload_step = text.split("- name: Upload only after every validation passed", 1)[1]
        self.assertIn("if: ${{ success() && steps.validate.outputs.pass == 'true' }}", upload_step)
        self.assertNotIn("always()", upload_step)


if __name__ == "__main__":
    unittest.main()
