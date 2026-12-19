import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateClaudeMoveSunset } from '../lib/v2-sunset-policy.mjs';

test('evaluateClaudeMoveSunset triggers archive when 180d elapsed below threshold or native importer exists', () => {
  const keep = evaluateClaudeMoveSunset({
    frozenSinceIso: '2026-10-05',
    nowIso: '2026-12-18',
    monthlyActiveImports: 120,
    nativeImporterAvailable: false,
  });
  assert.equal(keep.shouldArchive, false);

  const archiveByAge = evaluateClaudeMoveSunset({
    frozenSinceIso: '2026-10-05',
    nowIso: '2027-05-01',
    monthlyActiveImports: 10,
    nativeImporterAvailable: false,
  });
  assert.equal(archiveByAge.shouldArchive, true);

  const archiveByNative = evaluateClaudeMoveSunset({
    frozenSinceIso: '2026-10-05',
    nowIso: '2026-12-18',
    monthlyActiveImports: 500,
    nativeImporterAvailable: true,
  });
  assert.equal(archiveByNative.shouldArchive, true);
});
