# Skill Registry — cantera-nini-v2

**Source**: User skills at ~/.config/opencode/skills/
**Generated**: 2026-06-04
**Project skills**: none found
**Convention files**: none found

## Included Skills (non-SDD, non-shared)

### branch-pr
- **Trigger**: creating, opening, or preparing PRs for review
- **File**: `~/.config/opencode/skills/branch-pr/SKILL.md`
- **Rules**:
  - Every PR MUST link an approved issue — no exceptions
  - Every PR MUST have exactly one `type:*` label
  - Blank PRs without issue linkage blocked by GA
  - Branch name regex: `^(feat|fix|chore|docs|style|refactor|perf|test|build|ci|revert)\/[a-z0-9._-]+$`
  - Conventional commits required: `type(scope): description`
  - No `Co-Authored-By` trailers in commits
  - Run shellcheck on modified scripts before push
  - PR body: linked issue, PR type, summary, changes table, test plan, checklist

### chained-pr
- **Trigger**: PRs over 400 lines, stacked PRs, review slices
- **File**: `~/.config/opencode/skills/chained-pr/SKILL.md`
- **Rules**:
  - Split PRs over 400 changed lines unless `size:exception` accepted
  - Each PR ≤ ~60 min review budget
  - One deliverable work unit per PR; tests/docs with the unit
  - State start, end, prior deps, follow-up, and out-of-scope in every chained PR
  - Child PRs include dependency diagram with `📍` marking current PR
  - No mixing chain strategies after user chooses one
  - Follow SDD `delivery_strategy` when available

### cognitive-doc-design
- **Trigger**: writing guides, READMEs, RFCs, onboarding, architecture, or review-facing docs
- **File**: `~/.config/opencode/skills/cognitive-doc-design/SKILL.md`
- **Rules**:
  - Lead with the answer: decision/action first, context after
  - Progressive disclosure: happy path first, details/edges later
  - Chunking: group related info, keep flat lists short
  - Signposting: headings, labels, callouts, summaries
  - Recognition over recall: tables/checklists/examples over prose
  - Review empathy: reviewers must verify intent without reconstructing the story

### comment-writer
- **Trigger**: PR feedback, issue replies, reviews, Slack, or GitHub comments
- **File**: `~/.config/opencode/skills/comment-writer/SKILL.md`
- **Rules**:
  - Be useful fast: start with actionable point, don't recap the whole PR
  - Be warm and direct: sound like a thoughtful teammate
  - Keep to 1-3 short paragraphs or a tight bullet list
  - Explain why when asking for a change — give technical reason
  - Avoid pile-ons: comment on highest-value issue only
  - Match thread language; use Rioplatense voseo for Spanish (`podés`, `tenés`, `fijate`)
  - No em dashes — use commas, periods, or parentheses

### go-testing
- **Trigger**: Go tests, go test coverage, Bubbletea teatest, golden files
- **File**: `~/.config/opencode/skills/go-testing/SKILL.md`
- **Rules**:
  - Prefer table-driven tests with `t.Run(tt.name, ...)`
  - Test behavior and state transitions, not implementation trivia
  - Use `t.TempDir()` for filesystem tests
  - Keep integration tests skippable with `testing.Short()`
  - Bubbletea: test `Model.Update()` directly; use `teatest` only for interactive flows
  - Golden files must be deterministic; update only through repo `-update` path
  - Use small mocks/interfaces around system boundaries

### issue-creation
- **Trigger**: creating GitHub issues, bug reports, or feature requests
- **File**: `~/.config/opencode/skills/issue-creation/SKILL.md`
- **Rules**:
  - Blank issues disabled — MUST use template (bug_report.yml or feature_request.yml)
  - Every issue gets `status:needs-review` on creation
  - `status:approved` required before any PR can be opened
  - Questions go to Discussions, not issues
  - Search existing issues for duplicates before creating
  - Fill all required fields and check pre-flight checkboxes

### judgment-day
- **Trigger**: judgment day, dual review, adversarial review, juzgar
- **File**: `~/.config/opencode/skills/judgment-day/SKILL.md`
- **Rules**:
  - Launch two blind judges in parallel; never review code yourself
  - Wait for both judges before synthesis — no partial verdict
  - Classify warnings: `WARNING (real)` only if normal use triggers it; else downgrade to INFO
  - Ask before fixing Round 1 confirmed issues
  - Re-judge in parallel after any fix agent runs
  - Terminal states: `JUDGMENT: APPROVED` or `JUDGMENT: ESCALATED`
  - Max 2 fix iterations; ask user to continue after that
  - Resolve project skills before launching judge/fix agents

### skill-creator
- **Trigger**: new skills, agent instructions, documenting AI usage patterns
- **File**: `~/.config/opencode/skills/skill-creator/SKILL.md`
- **Rules**:
  - Frontmatter: name, description (1 line, ≤250 chars), license, metadata.author, metadata.version
  - Sections order: Activation Contract, Hard Rules, Decision Gates, Execution Steps, Output Contract, References
  - Body target: 180-450 tokens; hard max 1000
  - References must be local files
  - Supporting material in `assets/` or `references/`, not main skill body
  - No `Keywords` section; trigger words in `description` only
  - Register project skills in AGENTS.md

### work-unit-commits
- **Trigger**: implementation, commit splitting, chained PRs, keeping tests and docs with code
- **File**: `~/.config/opencode/skills/work-unit-commits/SKILL.md`
- **Rules**:
  - Commit by work unit: a commit = one deliverable behavior/fix/docs unit
  - Do NOT commit by file type (models, then services, then tests)
  - Keep tests with the code they verify — same commit
  - Keep docs with the user-visible change
  - Each commit must tell a story: reviewer understands why it exists
  - SDD workload guard: if >400-line forecast, slice into chained PRs before implementation
  - Confirm before commit: one purpose, repo works after, rollback safe, tests/docs included
