"""Read-only live regression checks; run with a CLI session for either peer or an unrelated account.

Requires CALENDAR_TEST_URL, CALENDAR_TEST_KEY and CALENDAR_TEST_SESSION.
"""
import json
import os
import unittest
import requests


PEERS = {
    'ebcea4c3-bed6-4960-bb27-4f43303094b3': 'Serviciul transfer tehnologic si mentenanta',
    '50c33275-d49f-48a4-a9f9-ad6f36b70d4b': 'Serviciul Administrativ',
}


class ReciprocalCalendarTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open(os.environ['CALENDAR_TEST_SESSION']) as source:
            payload = json.load(source)
        session = payload.get('session', payload)
        cls.user_id = session['user']['id']
        cls.base = os.environ['CALENDAR_TEST_URL'] + '/rest/v1/'
        cls.headers = {'apikey': os.environ['CALENDAR_TEST_KEY'],
                       'Authorization': 'Bearer ' + session['access_token']}
        response = requests.post(cls.base + 'rpc/get_delegated_leave_calendar', headers=cls.headers,
                                 json={'_month': '2026-12-01'}, timeout=30)
        response.raise_for_status()
        cls.calendar = response.json()

    def test_permanent_reciprocal_visibility_is_only_for_named_peers(self):
        if self.user_id in PEERS:
            self.assertIn(PEERS[self.user_id], self.calendar['departments'])
            self.assertTrue(any(row['department'] == PEERS[self.user_id] for row in self.calendar['leaves']))
        else:
            # Use an unrelated account without active delegations for the isolation check.
            self.assertEqual(self.calendar, {'departments': [], 'leaves': []})

    def test_only_minimal_absence_fields_are_exposed(self):
        for row in self.calendar['leaves']:
            self.assertEqual(set(row), {'employee_id', 'employee_name', 'department',
                                        'start_date', 'end_date', 'leave_type'})
            self.assertLessEqual(row['start_date'], '2026-12-31')
            self.assertGreaterEqual(row['end_date'], '2026-12-01')

    def test_anonymous_cannot_read_team_calendars(self):
        response = requests.post(self.base + 'rpc/get_delegated_leave_calendar',
                                 headers={'apikey': os.environ['CALENDAR_TEST_KEY']},
                                 json={'_month': '2026-12-01'}, timeout=30)
        self.assertIn(response.status_code, (401, 403))

    def test_exception_does_not_grant_peer_personal_data(self):
        if self.user_id not in PEERS:
            self.skipTest('Personal-data denial is checked with the two non-HR peer accounts.')
        row = next(row for row in self.calendar['leaves'] if row['department'] == PEERS[self.user_id])
        response = requests.get(self.base + 'employee_personal_data', headers=self.headers,
                                params={'id': 'eq.' + row['employee_id'], 'select': 'id,cnp'}, timeout=30)
        response.raise_for_status()
        self.assertEqual(response.json(), [])


if __name__ == '__main__':
    unittest.main()