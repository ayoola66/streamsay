import test from 'node:test';
import assert from 'node:assert/strict';
import { hostDisplayName } from '../lib/tiktok.js';

test('the host name comes from where TikTok keeps it', () => {
  // Shape seen on a real live: the owner sits under data, not at the top.
  assert.equal(hostDisplayName({ data: { status: 2, owner: { nickname: 'MadamSureland', display_id: 'madamsureland0' } } }), 'MadamSureland');
  // Older or flat shape still works.
  assert.equal(hostDisplayName({ owner: { nickname: 'Coach AOG' } }), 'Coach AOG');
  // Other name fields, and spaces trimmed.
  assert.equal(hostDisplayName({ data: { owner: { display_name: '  Asian World Assembly ' } } }), 'Asian World Assembly');
  // Missing or odd data gives no name, never a crash.
  assert.equal(hostDisplayName(null), '');
  assert.equal(hostDisplayName({ data: { owner: { nickname: '   ' } } }), '');
  assert.equal(hostDisplayName({ data: { owner: { nickname: 42 } } }), '');
});
