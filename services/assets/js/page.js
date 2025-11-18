/* ================= QodeByte: header/hero/services JS ================= */
(function ($) {
  // Ensure jQuery present
  if (!$) {
    console.error('jQuery required for this script.');
    return;
  }

  // AOS
  if (window.AOS) AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' });

  // TYPEWRITER (reads data-text or inner text)
  (function typewriter() {
    const el = document.getElementById('typewriter');
    if (!el) return;
    const text = el.dataset.text || el.textContent.trim();
    el.textContent = '';
    let i = 0;
    const speed = 36;
    function step() {
      if (i < text.length) {
        el.textContent += text.charAt(i++);
        setTimeout(step, speed);
      }
    }
    setTimeout(step, 160);
  })();

  // MOBILE NAV & DROPDOWN
  $(function () {
    const $hamburger = $('.hamburger');
    const $mainNav = $('#mainNav');
    const $navList = $('.nav-list');

    function openNav() {
      $mainNav.addClass('mobile-open');
      $hamburger.attr('aria-expanded', 'true');
      $('body').css('overflow', 'hidden');
    }
    function closeNav() {
      $mainNav.removeClass('mobile-open');
      $hamburger.attr('aria-expanded', 'false');
      $('body').css('overflow', '');
      $('.nav-dropdown').removeClass('open').find('.nav-drop-toggle').attr('aria-expanded', 'false');
    }

    $hamburger.on('click', function (e) {
      e.stopPropagation();
      if ($mainNav.hasClass('mobile-open')) closeNav(); else openNav();
    });

    // Clicking outside closes menu
    $(document).on('click', function (e) {
      if ($mainNav.hasClass('mobile-open')) {
        if ($(e.target).closest('#mainNav, .hamburger').length === 0) closeNav();
      }
    });

    // Close on Escape
    $(document).on('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    // Dropdown toggle (mobile)
    $('.nav-drop-toggle').on('click', function (e) {
      const $parent = $(this).closest('.nav-dropdown');
      if ($mainNav.hasClass('mobile-open') || window.matchMedia('(max-width:980px)').matches) {
        e.preventDefault(); e.stopPropagation();
        $parent.toggleClass('open');
        const opened = $parent.hasClass('open');
        $parent.find('.nav-drop-toggle').attr('aria-expanded', opened);
      }
    });

    // Smooth scroll for internal links
    $('#mainNav').on('click', 'a[href^="#"]', function (e) {
      e.preventDefault();
      const href = $(this).attr('href');
      const $target = $(href);
      if ($target.length) {
        const offset = Math.max(0, $target.offset().top - 72);
        $('html,body').animate({ scrollTop: offset }, 600, 'swing');
      }
      closeNav();
    });
  });

  // SERVICES: grid -> swiper on small screens; card click opens modal
  $(function () {
    let servicesSwiper = null;
    const $grid = $('#servicesGrid');

    // ensure each card has data-service (already set in HTML)
    $grid.find('.service').each(function () {
      const text = $(this).data('service') || $(this).find('h3, h4').text() || 'Service';
      $(this).attr('data-service', text);
    });

    function initSwiper() {
      if (!window.Swiper) return;
      // init only on small screens
      if ($(window).width() <= 820 && !servicesSwiper) {
        // wrap grid
        if (!$grid.parent().hasClass('services-swiper')) {
          $grid.wrap('<div class="services-swiper"><div class="swiper-container"></div></div>');
          $('.services-swiper .swiper-container').append('<div class="swiper-wrapper"></div>');
          $grid.find('.service').each(function () {
            $(this).addClass('swiper-slide').appendTo('.services-swiper .swiper-wrapper');
          });
          $('.services-swiper .swiper-container').append('<div class="swiper-pagination"></div>');
        }
        servicesSwiper = new Swiper('.services-swiper .swiper-container', {
          slidesPerView: 1.05,
          spaceBetween: 12,
          centeredSlides: true,
          pagination: { el: '.services-swiper .swiper-pagination', clickable: true }
        });
        if (window.AOS) AOS.refresh();
      } else if ($(window).width() > 820 && servicesSwiper) {
        servicesSwiper.destroy(true, true);
        servicesSwiper = null;
        // unwrap: move slides back into grid
        const $wrap = $('.services-swiper');
        $wrap.find('.swiper-slide').each(function () {
          $(this).removeClass('swiper-slide').appendTo($grid);
        });
        $wrap.replaceWith($grid);
        if (window.AOS) AOS.refresh();
      }
    }

    // init and debounce resize
    initSwiper();
    let rTimer;
    $(window).on('resize', function () {
      clearTimeout(rTimer);
      rTimer = setTimeout(initSwiper, 220);
    });

    // click service -> open modal and prefill
    $(document).on('click', '.service', function (e) {
      if ($(e.target).closest('a').length) return;
      const svc = $(this).data('service') || $(this).find('h3').text();
      $('#modalService').val(svc);
      $('#quoteModal').addClass('show').attr('aria-hidden', 'false');
      $('#quoteModal').find('input, textarea').filter(':visible').first().focus();
    });
  });

  // MODAL: open/close and submit (simple)
  $(function () {
    function closeModal() {
      $('#quoteModal').removeClass('show').attr('aria-hidden', 'true');
    }
    // close icons/buttons
    $(document).on('click', '.modal-close, .modal-cancel', function (e) {
      e.preventDefault();
      closeModal();
    });
    // overlay click
    $(document).on('click', '#quoteModal', function (e) {
      if (e.target === this) closeModal();
    });
    // ESC
    $(document).on('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

    // form submit (placeholder — replace with real endpoint)
    $('#quoteForm').on('submit', function (e) {
      e.preventDefault();
      // gather data
      const data = $(this).serializeArray();
      console.log('Quote request', data);
      // TODO: send via fetch/ajax to your backend
      alert('Thanks — your quote request was received (demo).');
      closeModal();
      $(this)[0].reset();
    });
  });

})(window.jQuery);





$(document).ready(function(){
  // Optional: subtle jQuery hover animation for cards
  $('.feature-card').hover(
    function() {
      $(this).css('transform', 'translateY(-6px)');
    },
    function() {
      $(this).css('transform', 'translateY(0)');
    }
  );
});

// Initialize AOS
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true, // animation occurs only once
});




// Initialize unique "Our Work" Swiper
var ourWorkSwiper = new Swiper('.our-work-swiper', {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  centeredSlides: true,
  grabCursor: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    320: { slidesPerView: 1, spaceBetween: 15 },
    640: { slidesPerView: 2, spaceBetween: 20 },
    1024: { slidesPerView: 3, spaceBetween: 30 },
  },
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
});

// Initialize AOS
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true
});


// Optional: subtle hover effect for cards
$('.pricing-grid .card').hover(
  function() {
    $(this).css('transform', 'translateY(-6px)');
  },
  function() {
    $(this).css('transform', 'translateY(0)');
  }
);

// Initialize AOS for animations
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true
});


// Initialize AOS for animations
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true
});


// Initialize AOS
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true
});

// Optional: smooth scroll to quote form on button click
$('#ctaQuoteElevate').on('click', function() {
  $('html, body').animate({
    scrollTop: $('#contact').offset().top
  }, 800);
});



// Initialize AOS with unique effect for testimonials
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true
});



// Smooth scroll to top
$('#backToTop').on('click', function() {
  $('html, body').animate({ scrollTop: 0 }, 800);
});

// Initialize AOS
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true
});
