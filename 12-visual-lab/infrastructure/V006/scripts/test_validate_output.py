from __future__ import annotations
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
VALIDATOR=ROOT/"scripts"/"validate_output.py"

class OutputGateTests(unittest.TestCase):
    def test_missing_video_fails_closed_and_emits_false(self)->None:
        with tempfile.TemporaryDirectory() as temp:
            output=Path(temp)/"github-output.txt"
            env={**os.environ,"V006_OUTPUT_DIR":str(Path(temp)/"outputs"),"GITHUB_OUTPUT":str(output)}
            result=subprocess.run([sys.executable,str(VALIDATOR)],capture_output=True,text=True,env=env)
            self.assertEqual(result.returncode,1)
            report=json.loads((Path(temp)/"outputs"/"validation.json").read_text(encoding="utf-8"))
            self.assertFalse(report["valid"])
            self.assertIn("missing main video",report["errors"][0])
            self.assertEqual(output.read_text(encoding="utf-8"),"valid=false\n")

    def test_proposal_upload_requires_job_success_and_explicit_pass(self)->None:
        proposal=(ROOT/"ci"/"workflow-proposal.yml.example").read_text(encoding="utf-8")
        self.assertIn("if: ${{ success() && steps.validate.outputs.valid == 'true' }}",proposal)
        self.assertIn("python3 -m unittest scripts.test_validate_output -v",proposal)
        self.assertIn("python3 scripts/validate_output.py",proposal)
        active=ROOT.parents[2]/".github"/"workflows"/"lab-v006-preview.yml"
        if active.exists():
            reviewed=active.read_text(encoding="utf-8")
            self.assertIn("if: ${{ success() && steps.validate.outputs.valid == 'true' && steps.guard.outcome == 'success' }}",reviewed)
            self.assertIn("python3 scripts/validate_output.py",reviewed)
            self.assertIn("python3 scripts/guard_preview_artifact.py",reviewed)
            self.assertIn("persist-credentials: false",reviewed)
            self.assertIn("refs/heads/main",reviewed)
            self.assertIn("if-no-files-found: error",reviewed)

if __name__=="__main__":unittest.main()
