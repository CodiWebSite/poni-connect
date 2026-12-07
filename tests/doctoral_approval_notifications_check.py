"""Live checks using only a temporary coordinator and a temporary approved profile.
Run with DOCTORAL_TEST_URL, DOCTORAL_TEST_API_KEY, DOCTORAL_COORDINATOR_SESSION,
DOCTORAL_APPROVAL_TEST_PROFILE and DOCTORAL_APPROVAL_TEST_STUDENT set.
"""
import json
import os
import unittest
import requests


class DoctoralApprovalNotificationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open(os.environ['DOCTORAL_COORDINATOR_SESSION']) as source:
            payload = json.load(source)
        session = payload.get('session', payload)
        assert session['user']['email'].startswith('agent-test+'), 'Temporary accounts only'
        cls.user_id = session['user']['id']
        cls.profile_id = os.environ['DOCTORAL_APPROVAL_TEST_PROFILE']
        cls.student_id = os.environ['DOCTORAL_APPROVAL_TEST_STUDENT']
        cls.base = os.environ['DOCTORAL_TEST_URL'] + '/rest/v1/'
        cls.headers = {'apikey': os.environ['DOCTORAL_TEST_API_KEY'], 'Authorization': 'Bearer ' + session['access_token']}
        response = requests.get(cls.base + 'notifications', headers=cls.headers, params={
            'related_type': 'eq.doctoral_approval', 'related_id': 'eq.' + cls.profile_id,
        }, timeout=30)
        response.raise_for_status()
        cls.notifications = response.json()

    def test_approval_delivers_once_despite_edits_and_reactivation(self):
        self.assertEqual(len(self.notifications), 1)

    def test_notification_targets_only_assigned_coordinator_and_profile(self):
        self.assertEqual(self.notifications[0]['user_id'], self.user_id)
        self.assertEqual(self.notifications[0]['related_id'], self.profile_id)
        self.assertEqual(self.notifications[0]['type'], 'success')
        self.assertFalse(self.notifications[0]['read'])

    def test_notification_reads_are_scoped_to_recipient(self):
        response = requests.get(self.base + 'notifications', headers=self.headers,
                                params={'user_id': 'eq.' + self.student_id}, timeout=30)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [])


if __name__ == '__main__':
    unittest.main()