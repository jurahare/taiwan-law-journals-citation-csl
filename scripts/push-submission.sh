#!/usr/bin/env bash
# 將 submission/ 提交至 fork 的分支，由 .github/workflows/submit.yml 呼叫。
#
#   push-submission.sh <上游網址> <fork 網址>
#
# 環境變數：UPSTREAM、FORK（擁有者/名稱）、BRANCH、REF。分支已存在時接續提交、不強制推送，以保留
# 上游 CI 或審查者在 PR 上的提交；不存在時由上游的 main 開始。
set -euo pipefail

root=$PWD
name=$(basename "$(find submission -mindepth 1 -maxdepth 1 -type d)")

git clone --quiet --no-checkout "$1" styles
cd styles
# 只取出這個樣式的目錄
git sparse-checkout set --no-cone "/src/$name/"
git remote add fork "$2"
if git ls-remote --exit-code --heads fork "$BRANCH" > /dev/null; then
  git fetch --quiet fork "$BRANCH"
  git checkout --quiet -B "$BRANCH" FETCH_HEAD
  verb=更新
else
  git checkout --quiet -B "$BRANCH" origin/HEAD
  verb=新增
fi
if git cat-file -e "origin/HEAD:src/$name" 2> /dev/null; then
  verb=更新
fi

mkdir -p "src/$name"
cp "$root/submission/$name/"* "src/$name/"
git add "src/$name"
if git diff --cached --quiet; then
  echo "::notice::樣式沒有變更，不需推送。"
  exit 0
fi

title="${verb}${name}樣式"
git -c user.name="github-actions[bot]" \
  -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
  commit --quiet -m "$title" -m "由 jurahare/taiwan-law-journals-citation-csl（$REF）自動產生。"
git push --quiet fork "$BRANCH"

encode() { jq -sRr @uri; }
compare="https://github.com/$UPSTREAM/compare/main...${FORK%%/*}:${FORK#*/}:$BRANCH?expand=1"
compare+="&title=$(printf '%s' "$title" | encode)&body=$(encode < "$root/csl/.github/zotero-chinese-pr.md")"
{
  echo "已推送「$title」至 \`$FORK\` 的 \`$BRANCH\` 分支。"
  echo
  echo "尚未開 PR 時，請由[這個連結]($compare)開啟；PR 仍開啟時會自動更新，不需另外處理。"
} >> "${GITHUB_STEP_SUMMARY:-/dev/stdout}"
