document.addEventListener('DOMContentLoaded', () => {
    
    // 1. TYPEWRITER EFFECT
    const textElement = document.getElementById('typewriter-text');
    const text = "You're Welcome to The Gallery of Bimbimcakes,surprise&Events.";
    let i = 0;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        textElement.textContent = text;
    } else {
        function typeWriter() {
            if (i < text.length) {
                textElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        setTimeout(typeWriter, 500);
    }

    // 2. DEFINE CATEGORIZED PICTURES
    // -------------------------------------------------------
    const photoGrid = document.getElementById('photoGrid');

    // 15 Birthday Pictures
    const birthdayImages = [
        "Bimbim1.jpeg", "Bimbim2.jpeg", "Bimbim11.jpeg", "Bimbim12.jpeg", "Bimbim42.jpeg",
        "Bimbim26.jpeg", "Bimbim68.jpeg", "Bimbim44.jpeg", "Bimbim47.jpeg", "Bimbim84.jpeg",
        "Bimbim85.jpeg", "Bimbim86.jpeg", "Bimbim87.jpeg", "Bimbim20.jpeg", "Bimbim88.jpeg"
    ];

    // 10 Romance & Proposals Pictures
    const romanceImages = [
        "Bimbim41.jpeg", "Bimbim45.jpeg", "Bimbim43.jpeg", "Bimbim22.jpeg", "Bimbim46.jpeg",
        "Bimbim51.jpeg", "Bimbim53.jpeg", "Bimbim67.jpeg", "Bimbim17.jpeg", "Bimbim72.jpeg"
    ];

    // 5 Graduation Pictures
    const graduationImages = [
        "Bimbim52.jpeg", "Bimbim21.jpeg", "Bimbim14.jpeg", "Bimbim89.jpeg", "Bimbim90.jpeg"
    ];

    // 7 Special Occasions Pictures
    const specialImages = [
        "Bimbim70.jpeg", "Bimbim7.jpeg", "Bimbim6.jpeg", "Bimbim16.jpeg", "Bimbim18.jpeg",
        "Bimbim19.jpeg", "Bimbim73.jpeg"
    ];
 

    // 3. GENERATE THE GALLERY (No Captions)
    // -------------------------------------------------------
    function createPhotoHTML(imgSrc, category) {
        // The alt text is now just for accessibility, no visible caption is generated
        return `
            <div class="col-6 col-md-4 col-lg-3 photo-item reveal-row filter-item" data-category="${category}">
                <div class="img-wrapper" data-src="${imgSrc}">
                    <img src="${imgSrc}" alt="Gallery Image" loading="lazy">
                </div>
            </div>
        `;
    }

    // Build Birthday (15)
    birthdayImages.forEach(img => {
        photoGrid.innerHTML += createPhotoHTML(img, 'birthday');
    });

    // Build Romance & Proposals (10)
    romanceImages.forEach(img => {
        photoGrid.innerHTML += createPhotoHTML(img, 'romance');
    });

    // Build Graduation (5)
    graduationImages.forEach(img => {
        photoGrid.innerHTML += createPhotoHTML(img, 'graduation');
    });

    // Build Special Occasions (7)
    specialImages.forEach(img => {
        photoGrid.innerHTML += createPhotoHTML(img, 'special');
    });

    // 4. GALLERY FILTER LOGIC
    // -------------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const photoItems = document.querySelectorAll('.photo-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            photoItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === itemCategory) {
                    item.style.display = 'block';
                    // Small timeout to allow display block to process before adding animation class
                    setTimeout(() => { item.classList.add('visible'); }, 50);
                } else {
                    item.style.display = 'none';
                    item.classList.remove('visible');
                }
            });

            const galleryTop = document.querySelector('.gallery-filter-wrapper');
            if (galleryTop) {
                galleryTop.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 5. SCROLL REVEAL ANIMATION
    // -------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-row');
    
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(revealElements).indexOf(entry.target);
                    const delay = (index % 3) * 0.1;
                    entry.target.style.transitionDelay = `${delay}s`;
                    
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('visible'));
    }

    // 6. PICTURE LIGHTBOX
    // -------------------------------------------------------
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    photoGrid.addEventListener('click', (e) => {
        const wrapper = e.target.closest('.img-wrapper');
        if (!wrapper) return;

        const imgSrc = wrapper.getAttribute('data-src');
        
        lightboxImg.src = imgSrc;
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});