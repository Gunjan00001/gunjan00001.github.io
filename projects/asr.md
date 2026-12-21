# 1 Bit Speech Recognition · Gunjan Pal

Canonical: https://gunjan-portfolio-zeta.vercel.app/projects/asr.html
Repos: https://github.com/Gunjan00001/ASR_1bit (Approach A) and https://github.com/Gunjan00001/ASR-1-bit-qwen-R2T2-approach (Approach B)

In plain words: speech models are accurate but heavy. This project asks one question twice, with two model families: how small or how cheap can the weights get while the word error rate stays honest and usable?

## Approach A: Wav2Vec2 Conformer packed weight packs (v2.1.0)

* Baseline: FP32 1.93% WER on test clean with 2.37 GB of weights.
* Six deployable packs (~6.5 GB total, Git LFS plus v2.1.0 release assets, SHA 256 verified): ffn2bit clean accuracy winner 2.58% full test clean at 1.13 GB (about 52% smaller); ffn2bit_robust_v3 default profile 2.345% dev clean and 2.423% full test clean streaming (final equals offline); strategy_a sub 1 GB compression winner 2.74% (989 MB, about 58% smaller); strategy_a_robust 2.80%; ffn2bit_robust_v2 2.43%; ffn2bit_robust v1. Optional word LSTM (~76 MB) and trigram rescoring (2.49% full test clean) are opt in.
* Live path: raw microphone capture through AudioWorklet (browser AEC/NS/AGC disabled, channels downmixed, persisted microphone chooser), uploads decoded by soundfile or bundled PyAV, WebSocket streaming with HTTP fallback /app?transport=http, Silero VAD v6, request micro batching (default 8), opt in accurate partials (partial WER 10.94% to 7.80%). Serving cache of expanded layers is on by default: cached RTF 0.021/0.020; uncached path about 20x slower than FP32, no low bit speedup claimed.
* One command launch on macOS, Linux and Windows: ./start.sh, .\start.ps1 or python start.py creates the environment, verifies weights and serves /app and / on port 7860.

## Approach B: Qwen3 ASR near binary streaming research

* Goal: English streaming ASR with near binary {-1, +1} weight target and ternary fallback, built only from Qwen models, targeting R2T2 class streaming quality on CPU or edge. R2T2 is a benchmark bar only; no R2T2 code or weights are used.
* Base models: Qwen3 ASR 0.6B and 1.7B plus Qwen3 ForcedAligner 0.6B (Apache 2.0).
* Stage 0 gate passed (v0.2.0): fp16 streaming baselines reproduced on a T4 GPU with vLLM; anchors locked at 2.24 WER clean and 4.61 other at 320 ms, target +1.5 absolute (3.74 / 6.11).
* Stage 1 and 2 recovery: naive ternary QAT collapsed to around 100% WER; FFN warm start, attention rollout with a frozen pretrained teacher anchor and warm restart cosine cycles recovered the 0.6B ternary model to 7.52% best offline WER (7.63% final) on a 50 utterance evaluation after the full 28,539 utterance training cache. Binary reached 10.70% offline.
* Stage 4 streaming: forced aligner word timestamps define per chunk targets and an append only loop policy stabilises output. Promoted 0.6B ternary state reaches 11.55% clean / 18.98% other at 320 ms on a 50 utterance diagnostic with zero loops. Binary reaches 18.43% clean / 25.45% other streaming. The 1.7B ternary line best reaches 15.15% clean / 18.98% other at 320 ms.
* Gate status: fp16 offline references are 2.11% (0.6B) and 1.63% (1.7B), so the gap is quantization damage. Every ternary result sits above the 3.74 / 6.11 target, so the accuracy gate remains open and the research line is marked no go. The default branch stays at Stage 0 (v0.2.0); stage work lives on the research branch. Stage reports, configs and environment notes stay in artifacts and docs.

Source note: Approach B research numbers come from the Qwen repo research branch docs (CHANGELOG.md, docs/PROJECT_STATUS.md, docs/DEEPDIVE.md, docs/stage4_results.md).

## Reading

wav2vec 2.0 (https://arxiv.org/abs/2006.11477), Conformer (https://arxiv.org/abs/2005.08100), CTC (https://www.cs.toronto.edu/~graves/icml_2006.pdf), Quantization survey (https://arxiv.org/abs/2103.13630), BitNet b1.58 (https://arxiv.org/abs/2402.17764), Qwen3 Technical Report (https://arxiv.org/abs/2505.09388).
