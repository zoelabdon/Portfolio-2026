document.querySelectorAll('.nav-toggle').forEach(button => {
  const nav = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    button.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }));
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

document.querySelectorAll('[data-resume-link]').forEach(link => {
  link.addEventListener('click', event => {
    if (link.dataset.ready === 'true') return;
    event.preventDefault();
    const status = document.getElementById('resume-status');
    if (status) status.textContent = 'Preparing your resume…';
    const resumePath = document.body.classList.contains('case-page') ? '../assets/Zoe-Labdon-Resume.pdf.b64' : 'assets/Zoe-Labdon-Resume.pdf.b64';
    fetch(resumePath)
      .then(response => { if (!response.ok) throw new Error('Resume file unavailable'); return response.text(); })
      .then(encoded => {
        const binary = atob(encoded.trim());
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const blob = new Blob([bytes], {type: 'application/pdf'});
        const download = document.createElement('a');
        download.href = URL.createObjectURL(blob);
        download.download = 'Zoe-Labdon-Resume.pdf';
        document.body.append(download); download.click(); download.remove();
        URL.revokeObjectURL(download.href);
        if (status) status.textContent = 'Resume downloaded.';
      })
      .catch(() => {
        if (status) status.textContent = 'Resume download is not ready yet. Please email Zoe for a copy.';
      });
  });
});

document.querySelectorAll('video').forEach(video => {
  video.addEventListener('error', () => {
    const notice = video.closest('.video-frame')?.querySelector('.video-error');
    if (notice) notice.hidden = false;
  });
});
document.querySelectorAll('#year').forEach(node => node.textContent = new Date().getFullYear());
