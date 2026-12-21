# 3D Scene Change Detection · Gunjan Pal

Canonical: https://gunjan-portfolio-zeta.vercel.app/projects/scene-change-3d.html
Repo: https://github.com/Gunjan00001/Humanoid

In plain words: film a room with your phone, change something in it, film it again. This system builds one 3D model of the room and tells you what moved, what appeared and what left.

## Method

* Two phone clips of the same small indoor or tabletop space go into VGGT 1B, which produces camera information, depth maps and point clouds per clip.
* Both clips align into one shared 3D coordinate frame.
* DINOv2 large region features match objects across time (stayed, moved, new, missing).
* Qwen3 VL 32B Instruct (8B fallback) names matched objects and a template writes a short sentence. SAM 2 masks are optional and off by default.
* Each change record carries type (moved, added or removed), label, sentence and 3D location, which a 3D viewer anchors in space.
* One command runs the pipeline locally or on a cluster where it submits and polls its own GPU job.

## Results (frozen v1.0.0)

* 10 of 14 true changes found across six development scenes (71.4% recall, 4 extras); 2 of 5 on a held out pair.
* SceneDiff external benchmark: 0.0000 obj/sc AP because this pipeline is tuned for small tabletop scenes, not full room scans. 13 of 20 validation pairs were unprocessable, the rest had no true positives, and even perfect ground truth masks scored only 0.1147 through the adapter, so the adapter is not the cause. The limits are published on purpose.

## References

VGGT (https://arxiv.org/abs/2503.11651), DINOv2 (https://arxiv.org/abs/2304.07193), SAM 2 (https://arxiv.org/abs/2408.00714), Qwen3 VL 32B Instruct model card.
