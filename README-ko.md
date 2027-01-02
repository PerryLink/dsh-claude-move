# dsh-claude-move

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness용 4개 소스 읽기 전용 마이그레이션 마법사 — Claude Code, Codex, OpenCode, Hermes의 세션, 메모리, 스킬을 이어서 대화할 수 있는 DSH 세션으로 안전하게 가져옵니다.**

> 유지보수 및 Timed-Sunset 안내: `dsh-claude-move`는 `2026-10-05`부터 기능 동결 상태이며 `2026-12-20`부터 `2027-06-18`(180일 전환 기간)까지 단계적 종료(Timed-Sunset) 기간에 있습니다. 지속적인 세션 동기화는 `dsh-session-sync`로, 외부 스킬 통합은 `dsh-skill-graft`로 이전하세요. 전환 기간 동안 호환성 대응과 버그 수정은 계속 제공됩니다.

### 설치 후 첫 시도

> `/move`를 입력해 4개 소스 읽기 전용 탐지를 시작하거나, `move_detect`를 호출해 가져올 수 있는 로컬 세션과 스킬 목록을 미리 확인하세요.

## 소개

`dsh-claude-move`는 Claude Code, Codex, OpenCode, Hermes 4개 로컬 에이전트에서 대화 이력, 메모리 조각, 스킬 정의, 프로젝트 지침을 스캔해 DeepSeek Harness(DSH)로 가져오는 마이그레이션 플러그인입니다. 가져온 대화는 원래 워크스페이스 컨텍스트를 유지한 채 네이티브 DSH 세션으로 이어서 진행할 수 있습니다.

기본적으로 복사 전용(copy-only), 명시적 승인(`requireApproval: true`), 멱등 원장(`move.json`) 세 가지 안전 원칙을 따릅니다.

## 빠른 시작

DeepSeek Harness Web 프로필에 플러그인을 설치합니다:

```bash
dsh plugin --profile web add dsh-claude-move
```

DSH 실행 후 채팅에서 `/move`를 입력해 마이그레이션 계획을 미리 보고 승인하세요:

```text
/move
```

가져오기 전 스캔만 원하면 Web UI 오른쪽 하단 플로팅 패널이나 `move_detect` / `move_preview` 도구를 사용할 수 있습니다.

## 핵심 기능

- **4개 소스 통합 탐지 및 가져오기**: Claude Code, Codex, OpenCode, Hermes의 세션 로그, 메모리, 스킬 디렉터리를 한 번에 인식합니다.
- **재개 가능한 세션 복원**: 원본 대화 기록을 네이티브 DSH 세션으로 변환해 `/resume-claude`로 바로 이어서 작업할 수 있습니다.
- **메모리 및 스킬 자동 매핑**: 장기 메모리를 DSH 시스템 프롬프트에 반영하고 호환 스킬을 DSH skills로 등록합니다.
- **규칙 및 설정 안전 변환**: `CLAUDE.md`를 초기 프롬프트로 매핑하고 `settings.json`은 읽기 전용 병합 제안만 생성합니다.
- **양방향 내보내기 및 멱등 재실행**: `move.json` 원장으로 중복 가져오기를 방지하며 `/claude-export`로 아카이브를 내보낼 수 있습니다.

## 동작 원리

![dsh-claude-move 4개 소스 마이그레이션 흐름](docs/assets/dsh-claude-move-flow-v5-light.svg)

1. **탐지(Detect)**: `scanConcurrency` 및 `maxTranscriptBytes` 한도 내에서 4개 로컬 소스 디렉터리를 스캔합니다.
2. **미리보기 및 승인(Preview & Approve)**: 마이그레이션 계획을 생성하고 `requireApproval: true` 조건에서 사용자 확인을 기다립니다.
3. **복사 및 원장 기록(Copy & Ledger)**: `workspaceMode`(`claudecode` 또는 `per-project`)에 따라 대상 DSH 워크스페이스에 기록하고 `move.json`에 해시를 저장합니다.

## 명령어, 도구 및 UI

| 진입 유형 | 이름 | 용도 |
| --- | --- | --- |
| 슬래시 명령 | `/move` | 4개 소스 대화형 마이그레이션 마법사 실행 |
| 슬래시 명령 | `/claude-import-all` | 탐지된 Claude Code 세션 및 자산 일괄 가져오기 |
| 슬래시 명령 | `/resume-claude` | 가져온 DSH 세션 목록 확인 및 재개 |
| 슬래시 명령 | `/claude-move-reset` | 로컬 `move.json` 원장 초기화 |
| 슬래시 명령 | `/claude-export` | 세션 및 마이그레이션 기록 내보내기 |
| 에이전트 도구 | `move_detect` / `move_preview` / `move_run` | 4개 소스 탐지, 계획 미리보기, 승인 기반 실행 |
| 에이전트 도구 | `claude_scan` / `import_claude` / `claude_export` | Claude Code 전용 스캔, 선택 가져오기, 내보내기 |
| Web UI | 플로팅 마이그레이션 패널 | DSH Web UI에서 탐지 결과와 진행률 시각화 |

자세한 스키마는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 구성

주요 설정 키(전체 항목은 [docs/configuration.md](docs/configuration.md) 참조):

- `workspaceMode`: 대상 워크스페이스 구성 방식(`claudecode` 또는 `per-project`).
- `requireApproval`: 기본값 `true`. 세션, 메모리, 스킬 쓰기 전 수동 승인을 요구합니다.
- `scanConcurrency`: 소스 디렉터리 스캔 시 최대 동시 작업 수.
- `maxTranscriptBytes`: 단일 원본 트랜스크립트 파일의 최대 읽기 바이트 한도.

## 보안 경계, 권한 및 알려진 제한

- **읽기 전용 소스 디렉터리**: 4개 소스 에이전트 디렉터리를 읽기만 하며 삭제하거나 수정하지 않습니다.
- **설정 자동 덮어쓰기 금지**: `settings.json`은 병합 제안만 출력하며 자동 적용하지 않습니다.
- **승인 게이트**: 기본적으로 `requireApproval: true`가 활성화되어 있습니다.
- **기능 동결 및 종료 일정**: `2026-10-05` 이후 새 기능 추가 없음. `2026-12-20`~`2027-06-18` 전환 기간 이후에는 `dsh-session-sync` 및 `dsh-skill-graft` 사용을 권장합니다.

## 호환성

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` 정렬)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **플러그인 ID**: Cordis ID `perrylink-claude-move`
- **OS**: Windows, macOS, Linux

## 확장 및 고급 설정

- **프로젝트별 격리**: 다중 저장소 환경에서는 `workspaceMode`를 `per-project`로 설정하세요.
- **증분 재실행 및 초기화**: `/move` 재실행 시 `move.json`에 따라 이미 가져온 항목을 건너뜁니다. 전체 재가져오기가 필요하면 `/claude-move-reset`을 먼저 실행하세요.
- **후속 플러그인 전환**: `/claude-export`로 백업 후 일상 동기화는 `dsh-session-sync`, 외부 스킬 관리는 `dsh-skill-graft`로 전환하세요.

## FAQ

**마이그레이션 중 기존 Claude Code / Codex / OpenCode / Hermes 데이터가 변경되나요?**
아니요. 복사 전용 방식이므로 원본 데이터는 그대로 유지됩니다.

**왜 `settings.json`이 자동 적용되지 않나요?**
에이전트 간 권한 모델 차이로 인한 의도치 않은 권한 상승을 막기 위해 병합 제안만 제공합니다.

**Timed-Sunset 기간에도 정상 사용할 수 있나요?**
예. `2027-06-18`까지 호환성 업데이트와 버그 수정이 계속 제공됩니다.

## 생태계 및 상호운용성

`dsh-claude-move`는 PerryLink DSH 플러그인 제품군에 속하며 `dsh-session-sync`, `dsh-skill-graft`, `dsh-memento`와 함께 사용할 수 있습니다. 전체 목록은 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
