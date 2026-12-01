import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const units = process.argv.slice(2);
const directory = mkdtempSync(join(tmpdir(), "codex-units-"));

function snapshot() {
  // 임시 인덱스에서 현재 파일을 비교해 기존 미커밋 변경을 이번 단위의 diff에서 제외한다.
  const options = {
    env: { ...process.env, GIT_INDEX_FILE: join(directory, "index") },
    encoding: "utf8",
  };
  execFileSync("git", ["read-tree", "HEAD"], options);
  execFileSync("git", ["add", "-A"], options);
  return execFileSync("git", ["write-tree"], options).trim();
}

function codex(sandbox, prompt, args = []) {
  execFileSync(
    "codex",
    [
      "exec",
      "--ephemeral",
      "--sandbox",
      sandbox,
      "-c",
      "agents.enabled=false",
      ...args,
      "-",
    ],
    {
      input: prompt,
      stdio: ["pipe", "inherit", "inherit"],
    },
  );
}

try {
  if (!units.length || units.some((unit) => !unit.trim())) {
    throw new Error(
      '사용법: pnpm units "첫 단위와 완료 조건" "다음 단위와 완료 조건"',
    );
  }
  process.chdir(
    execFileSync("git", ["rev-parse", "--show-toplevel"], {
      encoding: "utf8",
    }).trim(),
  );
  let before = snapshot();
  for (const [index, unit] of units.entries()) {
    console.log("단위 %d 구현: %s", index + 1, unit);
    codex(
      "workspace-write",
      [
        "현재 단위만 구현하고 완료 조건을 검증하세요. 기존 사용자 변경을 보존하고 커밋과 스테이징은 하지 마세요.",
        unit,
      ].join("\n"),
    );

    const after = snapshot();
    const result = join(directory, `review-${index}.txt`);
    console.log("단위 %d 리뷰", index + 1);
    codex(
      "read-only",
      [
        "이 단위의 완료 조건, 회귀, 프로젝트 지침을 검토하세요. 필요한 주변 코드도 읽으세요.",
        unit,
        `이번 단위의 변경은 git diff ${before} ${after} 로 확인하세요.`,
        "수정이 필요하거나 검증할 수 없으면 이유를 쓰세요. 통과하면 최종 응답에 '통과' 두 글자만 쓰세요.",
      ].join("\n"),
      ["--output-last-message", result],
    );

    const verdict = readFileSync(result, "utf8").trim();
    if (verdict !== "통과")
      throw new Error(`단위 ${index + 1} 리뷰 중단: ${verdict || "응답 없음"}`);
    if (snapshot() !== after)
      throw new Error("리뷰 중 파일이 변경되어 중단합니다.");
    console.log("단위 %d 통과", index + 1);
    before = after;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  rmSync(directory, { recursive: true, force: true });
}
