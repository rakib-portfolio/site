=====================================================
 Portfolio site 03  -  white, square, 1366px design
=====================================================
Functionality = portfolio-site-02 (command-palette search, theme + colour,
width switch, live cost sheet, blog, gallery demos, checkout, contact form).
Design = classic flat look: white page, square corners (no border-radius),
body 1366px by default (1200 / 1366 / Full switch in the top bar).

MENU: Home, About, Services, Blog, Gallery, Contact, Documents
SIDEBAR BOTTOM: Resume / CV, LinkedIn, Theme button + 5 colour squares
TOP BAR: width switch, search icon, theme button  (no clock, no cart, no Hire me)
SEARCH (icon or Ctrl K): ESC key + X close icon, both close the search.

-----------------------------------------------------
1) Documents page (documents.html)
-----------------------------------------------------
Edit the DOCS list at the bottom of data.js:
  { id: 'DRIVE_FILE_ID', t: 'Title', cat: 'Academic Papers', d: 'short note' }
cat can be: Academic Papers, Other Papers, Photo, Passport, Signature
(or any new name - a new filter button appears automatically).

Get the Drive file ID:
  1. Upload the PDF to Google Drive
  2. Right-click > Share > "Anyone with the link" > Viewer > Copy link
  3. Link looks like drive.google.com/file/d/FILE_ID/view  -> copy FILE_ID
  4. Paste it into id in data.js
When all ids are replaced, the yellow "Demo mode" note disappears.

SENSITIVE FILES: passport and signature have  lock: true  by default.
They show a "Request access" button (opens the contact form) instead of a
public Download link, because anyone with a public link can copy a passport
or signature. To allow direct download, delete  lock: true  from that line.
Safer option: share those two files with specific email addresses only.

-----------------------------------------------------
2) Other settings (script.js -> CONFIG)
-----------------------------------------------------
linkedin  : your LinkedIn profile link (sidebar)
email, phone, bKash/Nagad numbers, CV file id : already set from your site

-----------------------------------------------------
3) Theme and colours
-----------------------------------------------------
Light (white) is the default. The Theme button switches light/dark.
The 5 colour squares change the accent colour. Choice is remembered.

-----------------------------------------------------
4) What was removed / changed
-----------------------------------------------------
- Shop page and cart button removed (not in the menu list). Template demos in
  Gallery still open Preview > Buy and go to checkout.html.
- "Hire me" removed from the top bar and sidebar. The "Hire me" buttons inside
  Services cards and the About page are still there.
- Clock, "Available for work" chip and WhatsApp sidebar link removed.
- Home: the full-width slow-motion slider is back at the top; the intro,
  stats, work, services, cost-sheet calculator, journal and testimonials follow.

-----------------------------------------------------
5) Rebuilding pages (optional, needs Node.js)
-----------------------------------------------------
Pages are generated from _build/pages/*.html with the shell in _build/build.mjs.
Run:  node _build/build.mjs   (writes the pages into site/)
