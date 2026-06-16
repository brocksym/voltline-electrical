// Voltline Electrical — light, tasteful interactions only.

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Header shadow once the page is scrolled
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Reveal-on-scroll (respects reduced-motion via CSS fallback)
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

// Contact form — practice project: validate, then open a pre-filled email.
const form = document.getElementById('quote-form');
const note = document.getElementById('form-note');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !phone || !email || !message) {
    note.textContent = 'Please fill in every field so we can get back to you.';
    note.className = 'form-note error';
    return;
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    note.textContent = 'That email doesn’t look right — mind checking it?';
    note.className = 'form-note error';
    return;
  }

  const subject = encodeURIComponent(`Quote request — ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`
  );
  window.location.href = `mailto:hello@voltlineelectrical.com.au?subject=${subject}&body=${body}`;

  note.textContent = 'Thanks ' + name + '! Your email is ready to send — we’ll reply fast.';
  note.className = 'form-note success';
  form.reset();
});
