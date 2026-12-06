# pdf.js (for the whitepaper in a headset)

`pdf.min.mjs` and `pdf.worker.min.mjs` are Mozilla's pdf.js, version 6.5.438, unchanged, from the `pdfjs-dist` npm package
(https://github.com/mozilla/pdf.js).

Licence: Apache License 2.0 (`LICENSE`). © Mozilla and the pdf.js contributors.

Agent Blockhall loads them only in a headset (VR), when you read the Bitcoin whitepaper at block 0's lectern: the browser's own PDF
viewer can't be shown inside a headset, so the pages of the very same copy (rebuilt from the chain, block 230,009) are drawn here
instead. Only that PDF is opened, with its scripts off: nothing from it runs.
