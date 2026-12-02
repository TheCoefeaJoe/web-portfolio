WHY EMC? — THEME FIXED FILES

WHAT WAS FIXED
- One shared theme controller (theme.js) now controls Light/Dark mode.
- The theme is stored in localStorage and persists across pages and refreshes.
- Theme is applied on the <html> element before page paint, avoiding the old body/html class mismatch.
- Dark mode variables now cover the homepage, gallery, schools page (get_emc.html), login, register, and profile pages.
- Hardcoded white section/card backgrounds on the homepage were changed to theme variables.
- Added a theme toggle to the navigation/header on every supplied page.

FILES
Replace your existing files with the matching files in this folder:
index.html, index.css, index.js
gallery.html, get_emc.html
login_page.html, login_page.css, login_page.js
register_page.html, register_page.css, register_page.js
profile.html, profile.css, profile.js
Also add theme.js in the same folder as the HTML files.

IMPORTANT
Keep your image files in their existing locations. All HTML, CSS, and JS files should remain in the same project folder as before. The page CSS links and script names use the normal filenames above.
