import unittest
from pathlib import Path

WORKFLOW = Path(__file__).resolve().parents[1] / "workflow-proposal.yml"


class WorkflowGuardTests(unittest.TestCase):
    def test_proposal_is_inactive_and_upload_is_fail_closed(self):
        text = WORKFLOW.read_text(encoding="utf-8")
        upload = text.split("- name: Upload validated reports only", 1)[1]
        condition = upload.split("uses:", 1)[0]
        self.assertIn("id: budget_check", text)
        self.assertIn("steps.validation.outcome == 'success'", condition)
        self.assertIn("steps.budget_check.outcome == 'success'", condition)
        self.assertIn("success()", condition)
        self.assertNotIn("always()", condition)
        self.assertIn("if-no-files-found: error", upload)
        self.assertIn("INACTIVE PROPOSAL", text)


if __name__ == "__main__":
    unittest.main()
