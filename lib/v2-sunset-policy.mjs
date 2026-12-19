export const CLAUDE_MOVE_FROZEN_SINCE = '2026-10-05';
export const SUNSET_WINDOW_DAYS = 180;

/**
 * Evaluates the Batch 11 180-day Sunset Criteria for the feature-frozen `dsh-claude-move` wizard.
 */
export function evaluateClaudeMoveSunset({
  frozenSinceIso = CLAUDE_MOVE_FROZEN_SINCE,
  nowIso = new Date().toISOString(),
  monthlyActiveImports = 0,
  minActiveThreshold = 50,
  nativeImporterAvailable = false,
} = {}) {
  const daysFrozen = Math.max(
    0,
    Math.floor((Date.parse(nowIso) - Date.parse(frozenSinceIso)) / (24 * 60 * 60 * 1000)),
  );
  const windowElapsed = daysFrozen >= SUNSET_WINDOW_DAYS;
  const shouldArchive =
    nativeImporterAvailable || (windowElapsed && monthlyActiveImports < minActiveThreshold);

  return {
    frozenSince: frozenSinceIso,
    daysFrozen,
    sunsetWindowDays: SUNSET_WINDOW_DAYS,
    shouldArchive,
    recommendation: shouldArchive
      ? 'archive_with_migration_notice'
      : 'maintain_compat_patches_only',
  };
}
