// news-image-20261205 — "The Day in One Image", Saturday 5 December 2026.
//
// The picture was laid out as design.html in this repository — a broadsheet
// front page in HTML with flat editorial illustration in inline SVG — and
// screenshotted with headless Chromium at exactly 1024x1024. This program's
// only job is to hand that finished picture to the grader: copy it
// byte-for-byte into the output directory as entry.png.
//
// The grader runs it offline with a writable /output. To try it locally,
// point MAKEFUN_OUTPUT_DIR at a scratch directory instead:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Because the copy is byte-for-byte, running it twice always writes the
// same bytes, so the output is deterministic. The program also prints the
// SHA-256 of the image it wrote, so two runs can be confirmed identical
// from their logs alone without diffing files.
//
// The program refuses to hand in anything that is not a genuine
// 1024x1024 PNG under the 1 MiB cap: it checks the PNG signature, reads
// the width and height out of the IHDR chunk, and checks the byte size
// before writing.
//
// The day's news on the page — 28 stories, all verified against Reuters,
// BBC, AP, CNN, Xinhua, CNSA, US Central Command, UKMTO, FIFA, USGS, the
// Financial Times, the UN and the Doha Forum's reporting of
// 5 December 2026: the Reko Diq mine siege in Pakistan (8 hostages
// executed), the F-16 lost near Hormuz and the friendly-fire probe, 12
// killed as Russia hit Kyiv and the Kaniv dam, the Fujian tunnel fire
// (26 dead), the Fort Hood firing-squad execution, Bitcoin below $42,000,
// the Houthi strike on Farasan port and the tanker hit off Fujairah, the
// Gambia vote, Tianwen-2's first asteroid sample, the MI6 chief's AI
// warning at the Doha Forum, Hegseth's $1.5tn ask, Waltz named press
// secretary, Hezbollah's campaign, French protests, and the FT's report
// of Chinese hackers inside Anthropic and OpenAI — plus, in v2, the
// Saudi coalition's "decisive" response, Belgium's budget talks, the
// southern Plains tornado outbreak, the Gaza camp floods and meningitis
// warning, New Zealand Labour's second recount, the World Cup draw,
// Trump on Venezuela and Cuba, Guterres and Lavrov at Doha, the Cuban
// regime's outreach to the US, the Los Angeles quake, and China's
// water-cannoning of a Philippine ship. A DATE CHECK box names
// the near-miss stories this page deliberately excludes: Spain's election
// (29 Nov), Ethiopia's constitutional change and Cognition's $3bn round
// (3 Dec), US jobs -6,000, Nvidia's delayed 10-Q, Bolton jailed, the
// Sarov blast and Papua's 62 dead (4 Dec), and lenacapavir's arrival in
// Zambia (25 Nov). v3 keeps all 28 stories, figures, order and wording
// exactly as v2 and changes only the visuals: a larger, more detailed
// Reko Diq lead scene (now the biggest drawn element on the page), a
// bolder masthead and lead headline, stronger rules between the three
// story columns, and more breathing room around the numbers bar and the
// DATE CHECK box; the map is slightly shorter to keep the page at 1024px.
// v4 keeps all 28 stories, figures, order and wording exactly as v3 and
// changes only the map: it is now 600x112 instead of 600x78, the second-
// strongest visual after the lead scene, with one muted colour per region
// (Americas steel blue, Europe ochre, Middle East rust, Africa green,
// Asia teal, South Asia &amp; Pacific lavender), a colour key inside the
// map itself, and larger numbered pins (r=10, 11px numerals, white ring)
// that stay legible at 300px across. The extra height is paid for by
// trimming 1-2px of padding and margins around the masthead, numbers bar,
// lead, mid-section, stories and footer — no text or type size changes.
// v5 keeps all 28 stories, figures, order and wording exactly as v4 and
// changes only the data emphasis: the numbers bar and the DATE CHECK box
// are now the third-strongest visual after the lead scene and the map.
// The numbers-bar figures grow 15px to 19px (font-weight 900) with
// clearer 9px labels and taller cells; the DATE CHECK box gets a 3px
// red border (was 1.5px), a stronger tint (#f7dcc8), a 12px title (was
// 10px) and 10px body text (was 9.5px). The extra height is paid for by
// 1-2px trims to the masthead, lead, mid-section, stories and footer
// padding and margins, plus dropping the 1px gap above each story deck
// — no other text or type size changes, and the footer still ends
// inside the 1024px page (bottom 1007.8px).
// v6 keeps all 28 stories, figures, order and wording exactly as v5 and
// changes only the story-column legibility, the final revision: the 27
// column story titles grow 10px to 10.5px, their decks 9.5px to 10px,
// the source lines 8.5px to 9px and the red number chips 8.5px to 9px
// (the 15px chip box is unchanged). No padding or margin was trimmed —
// the taller columns still fit: the footer ends inside the 1024px page
// (bottom 1013.6px), and every story title and deck stays on one line.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// Every PNG file opens with these eight bytes.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// The competition caps the picture at 1 MiB and 1024 by 1024 pixels.
const SIZE_LIMIT = 1048576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// A genuine 1024x1024 broadsheet is never a few hundred bytes. Anything
// under 10 KiB would be a blank or cut-off render that slipped through, so
// refuse it rather than hand in an empty picture.
const SIZE_FLOOR = 10240;

// The picture lives beside this program in the repository.
const SOURCE = join(import.meta.dirname, 'entry.png');

// The grader hands us a writable output directory; locally we fall back
// to ./out so the program can be tried by hand.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, 'out');
const TARGET = join(OUTPUT_DIR, 'entry.png');

const bytes = readFileSync(SOURCE);

if (bytes.length < SIZE_FLOOR || bytes.length > SIZE_LIMIT) {
  throw new Error(`entry.png is ${bytes.length} bytes; expected between ${SIZE_FLOOR} and ${SIZE_LIMIT}`);
}
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error('entry.png does not start with the PNG signature');
}
// The IHDR chunk starts at byte 8: 4 bytes length, 4 bytes "IHDR", then
// width and height as big-endian 32-bit integers at offsets 16 and 20.
if (bytes.toString('ascii', 12, 16) !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk where one belongs');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  throw new Error(`entry.png is ${width}x${height}; expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(TARGET, bytes);
console.log(`wrote ${TARGET} (${bytes.length} bytes, ${width}x${height})`);
console.log('sha256', createHash('sha256').update(bytes).digest('hex'));
