document.write(`
    <a class="brand" href="index.html" aria-label="Rakibul Islam — home">
    <span class="brand-mark">RI</span>
    <span class="brand-txt"><b>Rakibul Islam</b><small>Accountant · Developer</small></span>
    </a>
    <button class="cmd-btn" id="cmdBtn" type="button" aria-label="Search (Ctrl K)">
    <i class="bi bi-search" aria-hidden="true"></i><span>Search...</span><kbd>Ctrl K</kbd>
    </button>
    <nav class="side-menu" aria-label="Main navigation"><a class="nl" href="index.html"><i class="bi bi-house-door-fill" style="--ic:#3daee9"></i><span>Home</span></a><a class="nl" href="about.html"><i class="bi bi-person-badge-fill" style="--ic:#27ae60"></i><span>About</span></a><a class="nl active" href="services.html" aria-current="page"><i class="bi bi-tools" style="--ic:#16a085"></i><span>Services</span></a><a class="nl" href="blog.html"><i class="bi bi-journal-richtext" style="--ic:#e67e22"></i><span>Blog</span></a><a class="nl" href="gallery.html"><i class="bi bi-images" style="--ic:#9b59b6"></i><span>Gallery</span></a><a class="nl" href="contact.html"><i class="bi bi-envelope-fill" style="--ic:#e74c3c"></i><span>Contact</span></a><a class="nl" href="documents.html"><i class="bi bi-folder2-open" style="--ic:#f39c12"></i><span>Documents</span></a></nav>
    <div class="side-bottom">
    <button class="nl nl-btn" type="button" data-bs-toggle="modal" data-bs-target="#cvModal"><i class="bi bi-file-earmark-person" style="--ic:#c0392b"></i><span>Resume / CV</span></button>
    <a class="nl" data-linkedin href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener"><i class="bi bi-linkedin" style="--ic:#0a66c2"></i><span>LinkedIn</span></a>
    <div class="side-tools">
        <button class="theme-mini" type="button" data-theme-toggle aria-label="Toggle theme"><i class="bi bi-sun"></i><span>Theme</span></button>
        <div class="accents" role="group" aria-label="Colour"><i role="button" tabindex="0" data-accent-dot="blue" class="a0" title="Colour: blue" aria-label="Colour blue" style="background:#3daee9"></i><i role="button" tabindex="0" data-accent-dot="emerald" class="a1" title="Colour: emerald" aria-label="Colour emerald" style="background:#2f9e63"></i><i role="button" tabindex="0" data-accent-dot="amber" class="a2" title="Colour: amber" aria-label="Colour amber" style="background:#f0a020"></i><i role="button" tabindex="0" data-accent-dot="rose" class="a3" title="Colour: rose" aria-label="Colour rose" style="background:#e5546c"></i><i role="button" tabindex="0" data-accent-dot="violet" class="a4" title="Colour: violet" aria-label="Colour violet" style="background:#8b5cf6"></i></div>
    </div>
    </div>
`);