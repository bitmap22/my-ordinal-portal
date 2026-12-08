# fzstd (a Zstandard decoder in JavaScript)

`fzstd.js` is Arjun Barrett's fzstd, version 0.1.1, unchanged: the file `umd/index.js` of the `fzstd` npm package
(https://www.npmjs.com/package/fzstd, source https://github.com/101arrowz/fzstd). SHA-256 of the file:
`fbea1c25c4413b620ca3f59e6037d9f6c675c5c7f690e4d660143188f686461d`.

Licence: MIT (`LICENSE` in this folder). © 2020 Arjun Barrett.

Agent Blockhall loads it only when it meets a 3D Gaussian splat stored as an SPZ file of version 4, whose numbers are packed with
Zstandard (zstd), to unpack them before drawing the splat. SPZ files of versions 1 to 3 are packed with gzip, which the browser
unpacks itself. Each of the file's streams is unpacked into exactly the room the file's own table says it needs, and unpacking
stops at once if a stream holds more than that. Nothing from the inscription runs.
