/* ==========================================================================
   BIMBIMCAKESANDSURPRISE — MAIN JAVASCRIPT
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. HERO BACKGROUND SLIDESHOW
    ---------------------------------------------------------------------- */
    function initHeroSlideshow() {
        const slides = document.querySelectorAll('.hero-slide');
        if (slides.length < 2) return;

        let currentIndex = 0;
        let slideshowTimer = null;

        slides.forEach((slide) => {
            const bg = slide.style.backgroundImage;
            const match = bg.match(/url\(['"]?(.*?)['"]?\)/);
            if (match && match[1]) {
                const img = new Image();
                img.src = match[1];
            }
        });

        function showNextSlide() {
            slides[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % slides.length;
            slides[currentIndex].classList.add('active');
        }

        function startSlideshow() {
            stopSlideshow();
            slideshowTimer = setInterval(showNextSlide, 6000);
        }

        function stopSlideshow() {
            if (slideshowTimer) {
                clearInterval(slideshowTimer);
                slideshowTimer = null;
            }
        }

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stopSlideshow();
            else startSlideshow();
        });

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReducedMotion) startSlideshow();
    }

    /* ----------------------------------------------------------------------
       2. BRAND INTRODUCTION SLIDER (4 Images)
    ---------------------------------------------------------------------- */
    function initIntroSlider() {
        const slides = document.querySelectorAll('.intro-slide');
        if (slides.length < 2) return;

        let currentIndex = 0;
        let sliderTimer = null;

        function showNextSlide() {
            slides[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % slides.length;
            slides[currentIndex].classList.add('active');
        }

        function startSlider() {
            stopSlider();
            sliderTimer = setInterval(showNextSlide, 4000);
        }

        function stopSlider() {
            if (sliderTimer) {
                clearInterval(sliderTimer);
                sliderTimer = null;
            }
        }

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stopSlider();
            else startSlider();
        });

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReducedMotion) startSlider();
    }

    /* ----------------------------------------------------------------------
       3. STICKY HEADER & SCROLLSPY
    ---------------------------------------------------------------------- */
    function initStickyHeader() {
        const header = document.getElementById('mainHeader');
        if (!header) return;

        let ticking = false;
        function onScroll() {
            if (!ticking) {
                window.requestAnimationFrame(function () {
                    if (window.scrollY > 60) header.classList.add('scrolled');
                    else header.classList.remove('scrolled');
                    ticking = false;
                });
                ticking = true;
            }
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    function initScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('#mainNav .nav-link');
        if(!sections.length || !navLinks.length) return;

        function updateActiveLink() {
            let currentSectionId = '';
            const scrollPosition = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSectionId = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
        window.addEventListener('scroll', updateActiveLink, { passive: true });
        updateActiveLink();
    }

    /* ----------------------------------------------------------------------
       4. MOBILE NAV
    ---------------------------------------------------------------------- */
    function initMobileNav() {
        const navLinks = document.querySelectorAll('#mainNav .nav-link, #mainNav .btn');
        const navCollapse = document.getElementById('mainNav');
        if (!navCollapse) return;

        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false });

        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.innerWidth < 992 && navCollapse.classList.contains('show')) {
                    bsCollapse.hide();
                }
            });
        });
    }

    /* ----------------------------------------------------------------------
       5. SCROLL REVEAL ANIMATIONS
    ---------------------------------------------------------------------- */
    function initScrollReveal() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const targets = document.querySelectorAll(
            '.occasion-card, .service-card, .package-card, .step-card, ' +
            '.why-card, .testimonial-card, .social-img-wrapper, .value-item, ' +
            '.about-image-wrapper, .intro-image-wrapper'
        );

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            targets.forEach(function (el) { el.classList.add('reveal', 'visible'); });
            return;
        }

        targets.forEach(function (el) { el.classList.add('reveal'); });

        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        targets.forEach(function (el) { observer.observe(el); });
    }

    /* ----------------------------------------------------------------------
       6. PACKAGE CATEGORY FILTERS (For Static Grid)
    ---------------------------------------------------------------------- */
    function initPackageFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const categoryGroups = document.querySelectorAll('.package-category-group');
        
        if (!filterButtons.length || !categoryGroups.length) return;

        filterButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                filterButtons.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                categoryGroups.forEach(function (group) {
                    const category = group.getAttribute('data-category');
                    const show = filter === 'all' || category === filter;
                    group.style.display = show ? 'block' : 'none';
                });
            });
        });
    }

    /* ----------------------------------------------------------------------
       7. PACKAGE DETAILS MODAL DATA & LOGIC
    ---------------------------------------------------------------------- */
    const packageData = {
        // BIRTHDAY
        'Classic Birthday Surprise': { desc: 'A joyful and elegant birthday setup designed to make the celebrant feel truly special.', includes: ['Balloon arch & decor', 'Custom money bouquet', 'Personalised gift hamper'], price: 'From ₦530,000' },
        'Deluxe Birthday Setup': { desc: 'A step up from the classic, featuring premium decor, a larger cake, and a luxury hamper.', includes: ['Premium balloon decor', 'Custom cake', 'Luxury gift hamper'], price: 'From ₦320,000' },
        'Ultimate Birthday Experience': { desc: 'The full works! Complete room styling, elegant gifts and full coordination.', includes: ['Full room styling', 'Premium gifts', 'Money bouquet & flowers'], price: 'From ₦700,000' },

        // GRADUATION
        'Graduation Sign-Out': { desc: 'Celebrate academic achievements with an elegant graduation-themed setup.', includes: ['Customised balloons', 'Photo props & graduation gifts', 'Money bouquet'], price: 'Contact for pricing' },
        'Backup Sign-Out Pack': { desc: 'Clean, budget-friendly surprise featuring a money bouquet & customised balloons', includes: ['Customised balloons', 'Money bouquet & preferred gifts'], price: 'Contact for pricing' },
        'Grand Sign-Out Pack': { desc: 'A grand gesture packed with a massive money bouquet, a teddy bear, and more.', includes: ['Customised cake & card', 'Massive money bouquet', 'Teddy bear', 'Customised gifts'], price: 'From ₦250,000' },

        // ROMANTIC
        'Romantic Room Surprise': { desc: 'An intimate decorated room with balloons, flowers, and styling.', includes: ['Money bouquet', 'Romantic lettered balloons', 'Stacked gift boxes & flowers'], price: 'From ₦950,000' },
        'The \'I Love You\' Gift Bundle': { desc: 'A romantic gift arrangement featuring a money bouquet, a personalized balloon, and a plush teddy bear.', includes: ['Customised balloons', 'Money bouquet', 'Plush teddy bear'], price: 'From ₦130,000' },
        'The Luxury Romantic Setup': { desc: 'A grand romantic package featuring a massive money bouquet, flowers, customised balloons and more.', includes: ['Customised ballons', 'Money bouquet & flowers', 'Cake & personalised gifts'], price: 'From ₦350,000' },

        // PROPOSALS
        'Marry Me Proposal Setup': { desc: 'A romantic nighttime rooftop proposal scene featuring large illuminated marquee letters, a floral heart arch, and a red carpet aisle.', includes: ['Floral heart arch & illuminated signs', 'Red carpet aisle', 'Customised gift box & card'], price: 'From ₦600,000' },
        'The Luxury Room Proposal': { desc: 'Beautiful, elegant styling for the bride-to-be with balloon canopy and luxury gifts.', includes: ['Balloon canopy', 'Massive money bouquet & flowers', 'Customised luxury gift box & card'], price: 'From ₦100,000' },
        'The Floral Heart Proposal Arch': { desc: 'An elegant indoor proposal setup featuring a massive heart-shaped floral archway and an illuminated petal pathway.', includes: ['Aisle decor', 'Candles & flowers', 'Butterfly shaped lamps'], price: 'From ₦500,000' },

        // GIFTS
        'Birthday Pamper Box': { desc: 'A thoughtfully curated gift hamper with customised gifts.', includes: ['customised gifts & balloons', 'Stanley cup', 'Premium gift packaging'], price: 'From ₦130,000' },
        'The Valentines Grand Pack': { desc: 'A customised package featuring a large plush bear, a box of treats and cake.', includes: ['Teddy bear', 'Custom message card', 'Cake', 'Balloon & Money gift pack'], price: 'From ₦175,000' },
        'The Welcome Gourmet Snack Package': { desc: 'Custom snacks & treats with money bouquet delivered directly to your recipient.', includes: ['Customised snacks & treats', 'Money bouquet', 'Premium packaging'], price: 'From ₦150,000' }
    };
    function initPackageModal() {
        const modalEl = document.getElementById('packageModal');
        if (!modalEl) return;

        const modal = new bootstrap.Modal(modalEl);
        const nameEl = document.getElementById('modalPackageName');
        const descEl = document.getElementById('modalPackageDesc');
        const includesEl = document.getElementById('modalPackageIncludes');
        const priceEl = document.getElementById('modalPackagePrice');
        const imgEl = document.getElementById('modalPackageImg');
        const bookBtn = document.getElementById('modalBookBtn');
        const packageSelect = document.getElementById('packageSelect');

        document.querySelectorAll('.view-details-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const pkgName = btn.getAttribute('data-package');
                const data = packageData[pkgName];
                const cardImg = btn.closest('.package-card').querySelector('.package-img');

                // Fill the modal with package details
                nameEl.textContent = pkgName;
                if (cardImg) imgEl.src = cardImg.src;

                if (data) {
                    descEl.textContent = data.desc;
                    priceEl.textContent = 'Price: ' + data.price;
                    includesEl.innerHTML = '';
                    data.includes.forEach(function (item) {
                        const li = document.createElement('li');
                        li.textContent = item;
                        includesEl.appendChild(li);
                    });
                }

                // Show the modal
                modal.show();
            });
        });

        // When "Book This Package" is clicked inside the modal
        bookBtn.addEventListener('click', function () {
            // 1. Get the package name from the modal title
            const selectedPkg = nameEl.textContent;
            
            // 2. Put it into the form's dropdown menu
            if (packageSelect) {
                packageSelect.value = selectedPkg;
            }

            // 3. Close modal and scroll to the form
            modal.hide();
            setTimeout(function () {
                const bookingSection = document.getElementById('booking');
                if (bookingSection) {
                    bookingSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 300);
        });
    }
   
              
              

    /* ----------------------------------------------------------------------
       8. GALLERY LIGHTBOX
    ---------------------------------------------------------------------- */
    function initGalleryLightbox() {
        const lightboxEl = document.getElementById('lightboxModal');
        if (!lightboxEl) return;

        const lightboxModal = new bootstrap.Modal(lightboxEl);
        const lightboxImage = document.getElementById('lightboxImage');

        document.querySelectorAll('.gallery-img').forEach(function (img) {
            img.addEventListener('click', function () {
                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt || 'Gallery preview';
                lightboxModal.show();
            });
        });
    }

    /* ----------------------------------------------------------------------
       9. BOOKING FORM & WHATSAPP INTEGRATION
    ---------------------------------------------------------------------- */
    
    // ⚠️ THE BUSINESS WHATSAPP NUMBER (No spaces, no +, starts with 234)
    const BUSINESS_WHATSAPP_NUMBER = "23409069640647"; 

    function initBookingForm() {
        const form = document.getElementById('bookingForm');
        if (!form) return;

        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.textContent = 'Submit My Surprise Request';

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            e.stopPropagation();

            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(function (field) {
                if (!field.value.trim() || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value))) {
                    field.classList.add('is-invalid');
                    isValid = false;
                } else {
                    field.classList.remove('is-invalid');
                }
            });

            if (!isValid) {
                form.classList.add('was-validated');
                return;
            }

            // Collect Data
            const formData = {
                name: (document.getElementById('fullName') || {}).value || '',
                phone: (document.getElementById('phone') || {}).value || '',
                email: (document.getElementById('email') || {}).value || '',
                occasion: (document.getElementById('occasionType') || {}).value || '',
                pkg: (document.getElementById('packageSelect') || {}).value || '',
                budget: (document.getElementById('budget') || {}).value || '',
                date: (document.getElementById('date') || {}).value || '',
                location: (document.getElementById('location') || {}).value || '',
                description: (document.getElementById('description') || {}).value || '',
                additional: (document.getElementById('additional') || {}).value || ''
            };

            // Format Message
            let message = `*✨ NEW SURPRISE REQUEST ✨*\n\n`;
            message += `*Name:* ${formData.name}\n`;
            message += `*Phone:* ${formData.phone}\n`;
            message += `*Email:* ${formData.email}\n\n`;
            if (formData.occasion) message += `*Occasion:* ${formData.occasion}\n`;
            if (formData.pkg) message += `*Package:* ${formData.pkg}\n`;
            if (formData.budget) message += `*Budget:* ${formData.budget}\n`;
            if (formData.date) message += `*Preferred Date:* ${formData.date}\n`;
            if (formData.location) message += `*Location:* ${formData.location}\n\n`;
            message += `*Description:*\n${formData.description}\n`;
            if (formData.additional.trim() !== '') message += `\n*Additional Instructions:*\n${formData.additional}`;

            const waLink = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            // Success UI
            let successMsg = document.getElementById('formSuccessMessage');
            if (!successMsg) {
                successMsg = document.createElement('div');
                successMsg.id = 'formSuccessMessage';
                successMsg.className = 'alert alert-success mt-4 text-center';
                successMsg.style.borderRadius = 'var(--radius-sm)';
                successMsg.style.backgroundColor = 'var(--blush-light)';
                successMsg.style.color = 'var(--chocolate)';
                successMsg.style.borderColor = 'var(--blush)';
                form.appendChild(successMsg);
            }

            successMsg.innerHTML = `
                <h5 class="fw-bold mb-2">Request Ready!</h5>
                <p class="mb-3">We are opening WhatsApp for you. <strong>Please press the "Send" button in WhatsApp</strong> to complete your enquiry.</p>
                <a href="${waLink}" target="_blank" class="btn btn-whatsapp-solid btn-sm px-4 py-2">Click Here if WhatsApp Did Not Open</a>
            `;

            // Trigger WhatsApp
            setTimeout(function () { window.open(waLink, '_blank'); }, 1000);
            
            // NOTE: The formData object is ready to be sent to a backend API for email later.
        });

        form.querySelectorAll('input, select, textarea').forEach(function (field) {
            field.addEventListener('input', function () { field.classList.remove('is-invalid'); });
        });
    }

    /* ----------------------------------------------------------------------
       10. CONTACT FORM & NEWSLETTER
    ---------------------------------------------------------------------- */
      function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault(); // Stop normal submission

            // 1. Check if all required fields are filled correctly
            if (!validateForm(form)) {
                form.classList.add('was-validated');
                return;
            }

            // 2. Get the values
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const message = document.getElementById('contactMessage').value;

            // 3. Format the WhatsApp message
            const waMessage = `*✨ NEW WEBSITE ENQUIRY ✨*\n\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${message}`;
            
            // 4. Create the WhatsApp link (using your business number)
            const waLink = `https://wa.me/2349069640647?text=${encodeURIComponent(waMessage)}`;

            // 5. Open WhatsApp in a new tab
            window.open(waLink, '_blank');

            // 6. Optional: Reset the form after sending
            form.reset();
            form.classList.remove('was-validated');
        });

        // Remove red error borders when the user starts typing
        form.querySelectorAll('input, textarea').forEach(function (field) {
            field.addEventListener('input', function () {
                field.classList.remove('is-invalid');
            });
        });
    }

    function validateForm(form) {
        let valid = true;
        form.querySelectorAll('[required]').forEach(function (field) {
            if (!field.value.trim() || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value))) {
                field.classList.add('is-invalid');
                valid = false;
            } else {
                field.classList.remove('is-invalid');
            }
        });
        return valid;
    }

        /* ----------------------------------------------------------------------
       11. VIP WHATSAPP LIST FORM
    ---------------------------------------------------------------------- */
    function initVipForm() {
        const form = document.getElementById('vipForm');
        if (!form) return;

        const input = document.getElementById('vipPhone');
        const btn = document.getElementById('vipBtn');
        const messageDiv = document.getElementById('vipMessage');

        // ⚠️ Make sure this is the correct business number
        const BUSINESS_WHATSAPP_NUMBER = "2349069640647"; 

        form.addEventListener('submit', function (e) {
            e.preventDefault(); // Stop page reload

            // Basic validation (must be at least 10 digits)
            const phoneVal = input.value.replace(/\D/g, ''); // Strip non-numbers
            if (!phoneVal || phoneVal.length < 10) {
                input.classList.add('is-invalid');
                return;
            }

            input.classList.remove('is-invalid');

            // Format the WhatsApp message that the customer is sending
            const message = `*🌟 NEW VIP SUBSCRIBER 🌟*\n\n*Phone Number:* ${input.value}\n\nPlease add me to the VIP list for new packages and exclusive offers!`;
            const waLink = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            // Show success message with a fallback link in case popups are blocked
            messageDiv.innerHTML = `Thank you! Opening WhatsApp... If it doesn't open automatically, <a href="${waLink}" target="_blank" style="color: var(--white); text-decoration: underline;">click here to join</a>.`;
            messageDiv.style.display = 'block';
            
            // Clear the input
            input.value = '';

            // Open WhatsApp after a tiny delay so the user sees the message
            setTimeout(function () {
                window.open(waLink, '_blank');
            }, 800);

            // Hide the message after 10 seconds
            setTimeout(function () {
                messageDiv.style.display = 'none';
            }, 10000);
        });

        // Remove error styling when typing
        input.addEventListener('input', function () {
            input.classList.remove('is-invalid');
        });
    }

    /* ----------------------------------------------------------------------
       11. SMOOTH ANCHORS
    ---------------------------------------------------------------------- */
    function initSmoothAnchors() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (!targetId || targetId === '#') return;
                const target = document.querySelector(targetId);
                if (!target) return;

                e.preventDefault();
                const header = document.getElementById('mainHeader');
                const headerOffset = header && header.classList.contains('scrolled') ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            });
        });
    }
        // Trigger Cursive Animation on Scroll
    const titleWrapper = document.querySelector('.christmas-title-wrapper');
    if (titleWrapper) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(titleWrapper);
    }
        /* ----------------------------------------------------------------------
       13. CHRISTMAS SNOW GENERATOR
    ---------------------------------------------------------------------- */
    function initSnow() {
        const snowContainer = document.getElementById('snowContainer');
        if (!snowContainer) return;

        // Respect user preferences for reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const snowflakeCount = 40; // Number of snowflakes on screen

        for (let i = 0; i < snowflakeCount; i++) {
            const snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            
            // Random size between 2px and 6px
            const size = Math.random() * 4 + 2;
            snowflake.style.width = `${size}px`;
            snowflake.style.height = `${size}px`;
            
            // Random horizontal position
            snowflake.style.left = `${Math.random() * 100}%`;
            
            // Random animation duration between 5s and 15s
            const duration = Math.random() * 10 + 5;
            snowflake.style.animationDuration = `${duration}s`;
            
            // Random delay so they don't all fall at once
            snowflake.style.animationDelay = `${Math.random() * 5}s`;
            
            // Random opacity
            snowflake.style.opacity = Math.random() * 0.6 + 0.3;

            snowContainer.appendChild(snowflake);
        }
    }

    /* ----------------------------------------------------------------------
       12. INITIALIZE EVERYTHING
    ---------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', function () {
        initHeroSlideshow();
        initIntroSlider();
        initStickyHeader();
        initScrollSpy();
        initMobileNav();
        initScrollReveal();
        initPackageFilters();
        initPackageModal();
        initGalleryLightbox();
        initBookingForm();
        initContactForm();
        initVipForm();
        initSmoothAnchors();
        initSnow(); 
    });
})();
    // Trigger Cursive Animation on Scroll
    const titleWrapper = document.querySelector('.christmas-title-wrapper');
    if (titleWrapper) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(titleWrapper);
    }