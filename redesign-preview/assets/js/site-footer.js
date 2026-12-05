(() => {
  const root = "/redesign-preview";
  const socials = [
    { label: "Instagram", url: "https://www.instagram.com/bydysawdcymru/" },
    { label: "Facebook", url: "https://www.facebook.com/share/1Dx8vC5g46/?mibextid=wwXIfr" },
    { label: "YouTube", url: "https://www.youtube.com/@bydysawdcymru" },
    { label: "TikTok", url: "https://www.tiktok.com/@bydysawdcymru?_r=1&_t=ZG-9BsEfRCpdxp" }
  ];
  const footer = document.createElement("footer");
  footer.className = "vizard-site-footer";
  footer.innerHTML = `
    <div class="vizard-footer-inner">
      <div class="vizard-footer-main">
        <div class="vizard-footer-brand">
          <a class="vizard-wordmark" href="${root}/vizard-comms/index.html">VIZARD COMMS</a>
          <p>Independent creative studio developing original worlds, characters, ideas and connected stories.</p>
          <a class="vizard-footer-cta" href="${root}/vizard-comms/index.html">Discover Vizard Comms <span aria-hidden="true">↗</span></a>
        </div>
        <div class="vizard-footer-explore">
          <h2>Explore Bydysawd</h2>
          <a href="${root}/index.html">The universe</a>
          <a href="${root}/bydysawd-cymru/index.html">Bydysawd Cymru</a>
          <a href="${root}/y-nos-hiraf/index.html">Y Nos Hiraf</a>
          <a href="${root}/characters/index.html">Characters</a>
          <a href="${root}/the-first-collection/index.html">The First Collection</a>
          <a href="${root}/radio-annwn/index.html">Radio Annwn</a>
        </div>
        <div class="vizard-footer-social">
          <h2>Follow the worlds</h2>
          <div class="vizard-social-links"></div>
          <p class="vizard-social-note">Official social links are being added.</p>
        </div>
      </div>
      <div class="vizard-footer-bottom">
        <span>BYDYSAWD · WORLDS OF MYTH · STORIES WITHOUT BORDERS</span>
        <span>Created and developed by <a href="${root}/vizard-comms/index.html">Vizard Comms</a></span>
        <span>© Vizard Comms ${new Date().getFullYear()} · All rights reserved</span>
      </div>
    </div>`;
  const style = document.createElement("style");
  style.textContent = `
    .vizard-site-footer{position:relative;isolation:isolate;margin-top:0;padding:54px 24px 22px;background:radial-gradient(ellipse at 15% 0%,rgba(106,0,255,.16),transparent 38%),linear-gradient(145deg,#10111b,#08090f 72%);border-top:1px solid rgba(0,232,255,.28);color:#e9e8f2;font:14px/1.65 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    .vizard-footer-inner{max-width:1200px;margin:0 auto}
    .vizard-footer-main{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:48px;padding-bottom:38px}
    .vizard-wordmark{display:inline-block;color:#fff;text-decoration:none;font:900 clamp(25px,3vw,36px)/1.1 system-ui,sans-serif;letter-spacing:.12em;text-shadow:0 0 22px rgba(0,232,255,.18)}
    .vizard-footer-brand p{max-width:390px;color:#b8b7c8;margin:16px 0}
    .vizard-footer-cta{display:inline-flex;gap:9px;align-items:center;color:#00e8ff;text-decoration:none;font-weight:700}
    .vizard-footer-explore h2,.vizard-footer-social h2{margin:2px 0 14px;color:#ffa726;font-size:12px;letter-spacing:.15em;text-transform:uppercase}
    .vizard-footer-explore a{display:block;width:max-content;max-width:100%;margin:7px 0;color:#c9c8d5;text-decoration:none}
    .vizard-footer-explore a:hover,.vizard-footer-bottom a:hover{color:#00e8ff}
    .vizard-social-links{display:flex;gap:10px;flex-wrap:wrap}
    .vizard-social-link{display:inline-flex;align-items:center;justify-content:center;padding:8px 12px;border:1px solid rgba(255,255,255,.18);border-radius:3px;color:#eee;text-decoration:none;font-size:12px}
    .vizard-social-note{color:#8f91a2;font-size:12px;margin-top:10px}
    .vizard-footer-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px 24px;flex-wrap:wrap;padding-top:18px;border-top:1px solid rgba(255,255,255,.12);color:#8f91a2;font-size:10px;letter-spacing:.06em}
    .vizard-footer-bottom a{color:#d9d7e5;text-decoration:none;font-weight:700}
    @media(max-width:760px){.vizard-site-footer{padding:40px 20px 20px}.vizard-footer-main{grid-template-columns:1fr 1fr;gap:30px}.vizard-footer-brand{grid-column:1/-1}}
    @media(max-width:480px){.vizard-footer-main{grid-template-columns:1fr;gap:24px}.vizard-footer-brand{grid-column:auto}.vizard-footer-bottom{align-items:flex-start;flex-direction:column}}
  `;
  document.head.appendChild(style);
  const existing = document.querySelector("footer");
  if (existing) existing.replaceWith(footer);
  else document.body.appendChild(footer);
  const socialWrap = footer.querySelector(".vizard-social-links");
  socials.forEach(({label,url}) => {
    if (!url) return;
    const a = document.createElement("a");
    a.className = "vizard-social-link";
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = label;
    socialWrap.appendChild(a);
  });
  if (socials.length) footer.querySelector(".vizard-social-note").hidden = true;
})();