from __future__ import annotations
import json,os,subprocess,sys,tempfile,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

class ArtifactGateTests(unittest.TestCase):
    def test_failed_video_validation_blocks_guard_and_no_upload_condition_is_possible(self):
        with tempfile.TemporaryDirectory(prefix='v008-fail-closed-') as temp:
            env={**os.environ,'V008_OUTPUT_DIR':temp}
            validate=subprocess.run([sys.executable,str(ROOT/'scripts'/'validate_output.py')],cwd=ROOT,env=env,capture_output=True,text=True)
            self.assertNotEqual(validate.returncode,0)
            report=json.loads((Path(temp)/'validation.json').read_text(encoding='utf8'))
            self.assertFalse(report['valid'])
            guard=subprocess.run([sys.executable,str(ROOT/'scripts'/'guard-artifacts.py')],cwd=ROOT,env=env,capture_output=True,text=True)
            self.assertNotEqual(guard.returncode,0)
            self.assertIn('validation did not pass',guard.stdout)
        workflow=(ROOT/'ci'/'workflow-proposal.yml.example').read_text(encoding='utf8')
        self.assertIn("steps.validate.outputs.valid == 'true'",workflow)
        self.assertIn('if-no-files-found: error',workflow)
        self.assertEqual(workflow.count('--sequence --image-sequence-pattern='),3)
        self.assertIn("--frames='540-599' --sequence",workflow)
        self.assertLess(workflow.index('name: Make contact sheets'),workflow.index('name: Upload only after'))

    def test_only_exact_files_can_reach_artifact_guard(self):
        with tempfile.TemporaryDirectory(prefix='v008-allowlist-') as temp:
            out=Path(temp)
            allow={'v008-v0-living-shot.mp4','v008-v1-fixed-camera.mp4','v008-v2-reduced-secondary.mp4','v008-camera-gallery.mp4','v008-choreo-gallery.mp4','v008-living-contact.jpg','v008-lab002-contact.jpg','v008-lab006-contact.jpg','validation.json','state-hash.json','repeated-stills.json'}
            for name in allow:(out/name).write_bytes(b'x')
            (out/'validation.json').write_text(json.dumps({'valid':False}),encoding='utf8')
            (out/'unreviewed.txt').write_text('do not upload',encoding='utf8')
            env={**os.environ,'V008_OUTPUT_DIR':temp}
            result=subprocess.run([sys.executable,str(ROOT/'scripts'/'guard-artifacts.py')],cwd=ROOT,env=env,capture_output=True,text=True)
            self.assertNotEqual(result.returncode,0)
            self.assertIn('allowlist mismatch',result.stdout)

if __name__=='__main__':unittest.main(verbosity=2)
