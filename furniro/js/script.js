/* =====================================================
   FURNIRO - Main JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Rooms Inspiration Slider ---- */
  const slider = document.querySelector('.rooms-slider');
  const dots = document.querySelectorAll('.slider-dots .dot');
  const nextBtn = document.querySelector('.slider-next-btn');
  let currentIndex = 0;
  const totalSlides = document.querySelectorAll('.room-slide').length;

  function goToSlide(index) {
    if (!slider) return;
    const slideWidth = document.querySelector('.room-slide').offsetWidth + 20; // gap = 20
    slider.style.transform = `translateX(-${index * slideWidth}px)`;
    dots.forEach(d => d.classList.remove('active'));
    if (dots[index]) dots[index].classList.add('active');
    currentIndex = index;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      const next = (currentIndex + 1) % totalSlides;
      goToSlide(next);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goToSlide(i));
  });

  // Arrow inside slide
  const slideArrow = document.querySelector('.slide-arrow');
  if (slideArrow) {
    slideArrow.addEventListener('click', function () {
      const next = (currentIndex + 1) % totalSlides;
      goToSlide(next);
    });
  }

  /* ---- Add to Cart button ---- */
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const productName = this.closest('.product-card')?.querySelector('.product-name')?.textContent || 'Product';
      showToast(`"${productName}" added to cart!`);
    });
  });

  /* ---- Newsletter Subscribe ---- */
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('.newsletter-input');
      if (emailInput && emailInput.value) {
        showToast('Thank you for subscribing!');
        emailInput.value = '';
      }
    });
  }

  /* ---- Toast Notification ---- */
  function showToast(message) {
    let toast = document.getElementById('furniro-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'furniro-toast';
      toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #B88E2F;
        color: white;
        padding: 14px 22px;
        font-family: 'Poppins', sans-serif;
        font-size: 0.85rem;
        font-weight: 500;
        z-index: 9999;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.35s ease;
        pointer-events: none;
        border-radius: 2px;
        box-shadow: 0 4px 18px rgba(0,0,0,0.18);
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
    }, 3000);
  }

  /* ---- Navbar active link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navbar .nav-link');

  window.addEventListener('scroll', function () {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

});