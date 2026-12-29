document.addEventListener('DOMContentLoaded', () => {
  // 1. Lucide Icons Render
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Mobile Menu Toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 3. Active Link Highlighter based on current path
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('nav a, #mobileMenu a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '/' && href === '/index.html')) {
      link.classList.add('text-sky-600', 'font-bold');
      if (link.classList.contains('border-transparent')) {
        link.classList.remove('border-transparent');
        link.classList.add('border-sky-600');
      }
    }
  });

  // 4. Interactive Category Filter Tabs (Services Page)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Reset all buttons to default style
        filterBtns.forEach(b => {
          b.classList.remove('bg-sky-600', 'text-white', 'shadow-md');
          b.classList.add('bg-white', 'text-slate-600', 'border', 'border-slate-200');
        });
        // Highlight active button
        btn.classList.remove('bg-white', 'text-slate-600', 'border', 'border-slate-200');
        btn.classList.add('bg-sky-600', 'text-white', 'shadow-md');

        const category = btn.getAttribute('data-category');
        serviceCards.forEach(card => {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            card.classList.add('animate-fade-in');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 5. Contact Form AJAX Handler & Toast/Response Feedback
  const contactForm = document.getElementById('contactForm');
  const formResponse = document.getElementById('formResponse');
  const toastNotification = document.getElementById('toastNotification');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: document.getElementById('name')?.value,
            email: document.getElementById('email')?.value,
            service: document.getElementById('service')?.value,
            message: document.getElementById('message')?.value
          })
        });

        const data = await response.json();
        const successMsg = data.message || 'Message sent successfully!';

        // Inline form response box (if present)
        if (formResponse) {
          formResponse.classList.remove('hidden');
          formResponse.className = 'mt-6 p-4 rounded-xl text-center text-sm font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200';
          formResponse.textContent = successMsg;
        }

        // Floating Toast Notification (if present)
        showToast(successMsg, true);
        contactForm.reset();
      } catch (err) {
        const errorMsg = 'Submission failed. Please try again.';
        if (formResponse) {
          formResponse.classList.remove('hidden');
          formResponse.className = 'mt-6 p-4 rounded-xl text-center text-sm font-semibold bg-rose-50 text-rose-700 border border-rose-200';
          formResponse.textContent = errorMsg;
        }
        showToast(errorMsg, false);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  function showToast(message, isSuccess) {
    if (!toastNotification) return;
    const toastMsg = document.getElementById('toastMessage');
    const toastIcon = document.getElementById('toastIcon');

    if (toastMsg) toastMsg.textContent = message;
    if (toastIcon) {
      toastIcon.className = isSuccess ? 'w-5 h-5 text-emerald-500' : 'w-5 h-5 text-rose-500';
    }

    toastNotification.classList.remove('translate-y-20', 'opacity-0');
    toastNotification.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toastNotification.classList.remove('translate-y-0', 'opacity-100');
      toastNotification.classList.add('translate-y-20', 'opacity-0');
    }, 4000);
  }
});