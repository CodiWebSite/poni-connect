import { describe, expect, it } from 'vitest';
import { getNotificationRoute } from './notificationRoutes';

describe('Doctoral approval notification destination', () => {
  it('opens the approved student in the coordinator workspace', () => {
    expect(getNotificationRoute({ related_type: 'doctoral_approval', related_id: 'approved-student' })).toBe('/doctoral/coordonator?profile=approved-student');
  });
  it('keeps missing-profile notices inside the coordinator workspace', () => {
    expect(getNotificationRoute({ related_type: 'doctoral_approval', related_id: null })).toBe('/doctoral/coordonator');
  });
});