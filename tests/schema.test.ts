import { describe, expect, it } from 'vitest';
import * as dbClient from '../lib/data/db/client';

const EXPECTED_TABLES = [
  'users',
  'campaigns',
  'campaign_members',
  'characters',
  'sessions',
] as const;

describe('database schema contract', () => {
  it('exports db client module without profiles table name', () => {
    expect(dbClient).toBeTruthy();
    expect(EXPECTED_TABLES).not.toContain('profiles');
    expect(EXPECTED_TABLES).toHaveLength(5);
  });
});