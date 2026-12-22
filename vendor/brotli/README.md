# Brotli decoder (Google), used by the Ord Portal

`decode.min.js` is Google's Brotli decoder for JavaScript, copied from
https://github.com/google/brotli (file `js/decode.min.js`, commit 6a14c0798233769cef147cf9bafaefe147b8ddc3, 13 Nov 2026),
with one change (29 Nov 2026): an optional `maxOutput` in its options. Unpacking stops with an error once the output passes
that many bytes, so a few hundred packed bytes made to unpack to gigabytes can't fill the browser's memory. The portal's pages pass
32,000,000, the same limit the MCP tool uses.

Copyright (c) 2009, 2010, 2013-2016 by the Brotli Authors. MIT licence: see `LICENSE` in this folder.

The portal's pages (the Provenance Check and the Trade Check) load it only when an inscription's file is stored packed with
Brotli, which ord allows, so a browser can unpack that file and compare it with the copy a site shows. Agent Blockhall (since
22 Dec 2026) loads it only when a picked-up inscription's own title and traits are packed with Brotli, to read them. The free Agent
Blockhall MCP tool does the same with Node.js's own Brotli, so it does not use this file.
