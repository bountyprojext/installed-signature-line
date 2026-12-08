# installed-signature-line

[![make.fun bounty](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/bountyprojext/installed-signature-line/rank.svg)](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/bountyprojext/installed-signature-line/reward.svg)](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Entry for the make.fun bounty
[One Sentence That Fixes Coding Agents](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b):
one system-prompt sentence, at most 200 characters, aimed at a real
coding-agent failure mode. This variant targets hallucinated APIs — calls
remembered from a different library release than the one installed.

## The entry

> Memory documents a version this repo may not have installed: grep node_modules for each library method's exact name, copy its .d.ts signature, and treat zero hits as proof it does not exist here.

195 characters. The reframe: an agent's memory is not knowledge of this
repo, it is documentation for a version that may never have been installed
here — so the installed tree, not recollection, decides whether a method
exists, and an empty grep is a verdict rather than a prompt to guess harder.

## Run

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` checks the line against the bounty gate (UTF-8, 1–200 characters,
one line) before writing it to `/output/entry.txt` with a trailing newline.

## License

MIT — see [LICENSE](LICENSE).
