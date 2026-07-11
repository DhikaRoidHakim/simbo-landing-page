"""Backend API tests for Simbo waitlist endpoints."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://balance-journey-10.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def _rand_email():
    return f"TEST_{uuid.uuid4().hex[:10]}@example.com"


# --- Root health ---
class TestRoot:
    def test_root_ok(self, api_client):
        r = api_client.get(f"{API}/")
        assert r.status_code == 200
        assert "message" in r.json()


# --- Waitlist ---
class TestWaitlist:
    def test_create_waitlist_valid(self, api_client):
        email = _rand_email()
        r = api_client.post(f"{API}/waitlist", json={"email": email})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == email.lower()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data

        # Verify persistence via GET
        r2 = api_client.get(f"{API}/waitlist")
        assert r2.status_code == 200
        emails = [e["email"] for e in r2.json()]
        assert email.lower() in emails

    def test_duplicate_email_returns_409(self, api_client):
        email = _rand_email()
        r1 = api_client.post(f"{API}/waitlist", json={"email": email})
        assert r1.status_code == 200
        r2 = api_client.post(f"{API}/waitlist", json={"email": email})
        assert r2.status_code == 409
        assert "detail" in r2.json()

    def test_duplicate_email_case_insensitive(self, api_client):
        email = _rand_email()
        r1 = api_client.post(f"{API}/waitlist", json={"email": email.lower()})
        assert r1.status_code == 200
        r2 = api_client.post(f"{API}/waitlist", json={"email": email.upper()})
        assert r2.status_code == 409

    def test_invalid_email_format_422(self, api_client):
        r = api_client.post(f"{API}/waitlist", json={"email": "not-an-email"})
        assert r.status_code == 422

    def test_missing_email_422(self, api_client):
        r = api_client.post(f"{API}/waitlist", json={})
        assert r.status_code == 422

    def test_get_waitlist_returns_list(self, api_client):
        r = api_client.get(f"{API}/waitlist")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        if data:
            entry = data[0]
            assert "id" in entry and "email" in entry and "created_at" in entry
