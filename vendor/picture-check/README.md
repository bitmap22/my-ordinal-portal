# The Sound Picture Maker's check for rude pictures

`picture-check.bin` holds the numbers (weights) of two small neural networks made by others, both under the Apache License,
Version 2.0 (`LICENSE` in this folder):

- **nsfw-detection-2-nano**, by Viddexa AI (Kerem Bozgan, Abdullah Kirman, Fatih Cagatay Akyon):
  https://huggingface.co/viddexa/nsfw-detection-2-nano
- **nsfw-lite** 0.5.6, by Pixagram: https://www.npmjs.com/package/@pixagram/nsfw-lite

Changed by bitmap22 in 2026: their weights were taken over as they are and laid out in another way, and they are run by a small
engine of our own (in `sound-picture-maker.html`). SHA-256 of the file:
`689329655603e2135a2f45e14a1302b331b6d8cc1e14fa4c717a36592ed31aec`.

The Sound Picture Maker fetches the file when OPEN is touched. The check runs on the visitor's own device: no picture is sent
anywhere. No check is perfect: it can refuse a harmless picture, and it can miss one.
