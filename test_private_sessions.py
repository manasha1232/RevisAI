import os
import asyncio
from app.services.session_manager import PrivateSessionManager
from app.schemas.private_session import PrivateSessionCreateRequest
from app.config import settings

def test_private_session_lifecycle():
    print("=" * 60)
    print("TESTING REVISAI PRIVATE SESSION LIFECYCLE")
    print("=" * 60)

    # 1. Create Private Session
    req = PrivateSessionCreateRequest(
        duration_minutes=60,
        domain="Computer Science / AI",
        analysis_depth="Comprehensive Academic Audit"
    )
    meta = PrivateSessionManager.create_session(req)
    token = meta.token
    session_id = meta.session_id
    display_id = meta.display_id
    print(f"[TEST 1] Session Created: {display_id}")
    print(f" -> Token (unguessable): {token[:12]}...")
    print(f" -> Ephemeral URL: {meta.session_url}")
    print(f" -> Remaining seconds: {meta.remaining_seconds}s")
    print(f" -> Sandbox Allocation: {meta.resource_allocation['isolation_container']}")

    session_dir = os.path.join(settings.PRIVATE_SESSIONS_DIR, session_id)
    assert os.path.exists(session_dir), "Ephemeral session folder must exist on disk"

    # 2. Upload and evaluate manuscript in isolated session
    print("\n[TEST 2] Processing Manuscript in Ephemeral Sandbox...")
    dummy_pdf_bytes = b"%PDF-1.5 Isolated Academic Manuscript Test Body For Private Evaluation"
    eval_res = PrivateSessionManager.process_manuscript(token, dummy_pdf_bytes, "unpublished_novel_architecture.pdf")
    print(f" -> Evaluated Title: {eval_res['title']}")
    print(f" -> Findings extracted: {len(eval_res['findings'])}")
    print(f" -> Reviewer personas: {len(eval_res['reviewers'])}")
    print(f" -> Readiness Score: {eval_res['readiness']['overall_score']}/100")

    # 3. Ask Follow-up Review Question
    print("\n[TEST 3] Asking Follow-up Review Question in Private Mode...")
    q_resp = PrivateSessionManager.answer_review_question(token, "What is the percentage-point gain over the baseline?")
    print(f" -> Q: {q_resp.question}")
    print(f" -> Answer: {q_resp.answer}")
    print(f" -> Supporting Sections: {q_resp.supporting_sections}")

    # 4. Generate Ephemeral Reports (PDF & DOCX)
    print("\n[TEST 4] Generating Ephemeral Reports (PDF & DOCX)...")
    pdf_info = PrivateSessionManager.generate_ephemeral_report(token, "pdf")
    docx_info = PrivateSessionManager.generate_ephemeral_report(token, "docx")
    print(f" -> Ephemeral PDF: {pdf_info['url']}")
    print(f" -> Ephemeral DOCX: {docx_info['url']}")
    pdf_disk = os.path.join(session_dir, "reports", pdf_info['filename'])
    docx_disk = os.path.join(session_dir, "reports", docx_info['filename'])
    assert os.path.exists(pdf_disk), "PDF report must exist in ephemeral folder before termination"
    assert os.path.exists(docx_disk), "DOCX report must exist in ephemeral folder before termination"

    # 5. Extend Session
    print("\n[TEST 5] Testing Session Extension (+30m)...")
    success, msg, extended_meta = PrivateSessionManager.extend_session(token, 30)
    print(f" -> Extension Success: {success} ({msg})")
    print(f" -> New duration: {extended_meta.duration_minutes} minutes")

    # 6. Terminate & Destroy Session
    print("\n[TEST 6] Terminating and Shredding Ephemeral Session...")
    cleanup_report = PrivateSessionManager.terminate_session(token, reason="Automated test termination")
    print(f" -> Files destroyed: {cleanup_report.files_destroyed_count}")
    print(f" -> Bytes wiped: {cleanup_report.bytes_wiped} bytes")
    print(f" -> Ephemeral directory purged: {cleanup_report.ephemeral_directory_purged}")
    print(f" -> Token revoked: {cleanup_report.tokens_revoked}")
    print(f" -> Guarantee: {cleanup_report.guarantee_statement}")

    # Verify directory is wiped
    assert not os.path.exists(session_dir), "Ephemeral folder MUST be completely deleted from disk!"

    # 7. Check that token is now rejected
    expired_check = PrivateSessionManager.get_session_by_token(token)
    assert expired_check is None, "Token must be completely invalid after termination"
    print("\n[TEST 7] Verified: Expired/Terminated token is rejected.")

    print("\n" + "=" * 60)
    print("ALL REVISAI PRIVATE SESSION TESTS PASSED WITH 100% SUCCESS!")
    print("=" * 60)

if __name__ == "__main__":
    test_private_session_lifecycle()
