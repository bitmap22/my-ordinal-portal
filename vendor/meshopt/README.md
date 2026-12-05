# meshoptimizer's decoder (for glTF)

`meshopt_decoder.mjs` is the decoder from meshoptimizer, version 1.3.0, unchanged, by Arseny Kapoulkine, from
https://github.com/zeux/meshoptimizer (js/; the same file as in the `meshoptimizer` npm package, 1.3.0).

Licence: MIT (`LICENSE-meshoptimizer.md`). © 2016-2026 Arseny Kapoulkine.

Agent Blockhall loads it only when a 3D model inscription is squeezed with meshopt (EXT_meshopt_compression), to turn its
squeezed numbers back into shapes before drawing it into a picture. Nothing from the inscription runs.
