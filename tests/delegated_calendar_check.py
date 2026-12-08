"""Live read-only checks against a temporary delegate and fictional leave fixtures.

Set CALENDAR_TEST_URL, CALENDAR_TEST_KEY, CALENDAR_TEST_SESSION,
CALENDAR_TEST_EMPLOYEE_IDS (JSON list), CALENDAR_TEST_MONTH, and
CALENDAR_TEST_ACTIVE (1/0). Provision/deactivate only temporary fixtures externally.
"""
import json
import os
import unittest
import requests


class DelegatedCalendarTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open(os.environ['CALENDAR_TEST_SESSION']) as source:
            payload = json.load(source)
        session = payload.get('session', payload)
        assert session['user']['email'].startswith('agent-test+')
        cls.base = os.environ['CALENDAR_TEST_URL'] + '/rest/v1/'
        cls.headers = {'apikey': os.environ['CALENDAR_TEST_KEY'], 'Authorization': 'Bearer ' + session['access_token']}
        cls.ids = json.loads(os.environ['CALENDAR_TEST_EMPLOYEE_IDS'])
        cls.active = os.environ['CALENDAR_TEST_ACTIVE'] == '1'
        response = requests.post(cls.base + 'rpc/get_delegated_leave_calendar', headers=cls.headers,
                                 json={'_month': os.environ['CALENDAR_TEST_MONTH']}, timeout=30)
        response.raise_for_status()
        cls.calendar = response.json()

    def test_only_active_inherited_teams_are_returned(self):
        self.assertEqual({leave['employee_id'] for leave in self.calendar['leaves']}, set(self.ids) if self.active else set())
        self.assertEqual(len(self.calendar['departments']), 2 if self.active else 0)

    def test_calendar_exposes_only_absence_fields(self):
        if not self.active:
            self.assertEqual(self.calendar['leaves'], [])
            return
        self.assertEqual(len(self.calendar['leaves']), 2)
        for leave in self.calendar['leaves']:
            self.assertEqual(set(leave), {'employee_id', 'employee_name', 'department', 'start_date', 'end_date', 'leave_type'})

    def test_calendar_does_not_grant_raw_personal_data_access(self):
        response = requests.get(self.base + 'employee_personal_data', headers=self.headers,
                                params={'id': 'eq.' + self.ids[0], 'select': 'id,cnp'}, timeout=30)
        response.raise_for_status()
        self.assertEqual(response.json(), [])


if __name__ == '__main__':
    unittest.main()