// ==========================================================================
// SCRIPT.JS - INTERAKTIVITAS & ANIMASI WARUNG TONGSENG AYAM SUDIMORO
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Toggle Menu Navigasi Mobile
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            });
        });
    }

    // 2. Efek Bayangan Header Saat Halaman Digulir
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('shadow-md', 'bg-white/95');
            navbar.classList.remove('bg-white/90');
        } else {
            navbar.classList.remove('shadow-md', 'bg-white/95');
            navbar.classList.add('bg-white/90');
        }
    });

    // 3. Animasi Scroll Reveal Menggunakan Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 4. Filter Kategori Daftar Menu Interaktif
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCards = document.querySelectorAll('.menu-card');

function filterMenu(filterValue) {
    const normalizedFilter = filterValue.trim().toLowerCase();

    menuCards.forEach(card => {
        // Mendukung satu atau beberapa kategori dipisah spasi, misal: data-category="tongseng spesial"
        const rawCategory = (card.getAttribute('data-category') || '').trim().toLowerCase();
        const categories = rawCategory.split(/\s+/);
        const isOnlyTab = card.getAttribute('data-only-tab') === 'true';

        // Logika tampil:
        // - Jika tab 'semua': tampilkan semua menu KECUALI yang bertanda data-only-tab="true"
        // - Jika tab spesifik: tampilkan jika daftar kategori kartu mengandung filterValue
        const isMatch = (normalizedFilter === 'semua' && !isOnlyTab) || 
                        (normalizedFilter !== 'semua' && categories.includes(normalizedFilter));

        if (isMatch) {
            card.classList.remove('hidden');
            card.style.display = 'flex';
            card.style.opacity = '0';
            card.style.transform = 'translateY(14px)';
            requestAnimationFrame(() => {
                card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        } else {
            card.classList.add('hidden');
            card.style.display = 'none';
        }
    });
}

menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Reset tampilan seluruh tombol filter
        menuTabs.forEach(btn => {
            btn.classList.remove('active', 'bg-kecap', 'text-white', 'shadow-md');
            btn.classList.add('bg-white', 'text-rempah', 'border', 'border-kunyit/40');
        });

        // Aktifkan tombol yang diklik
        tab.classList.add('active', 'bg-kecap', 'text-white', 'shadow-md');
        tab.classList.remove('bg-white', 'text-rempah', 'border', 'border-kunyit/40');

        const filterValue = tab.getAttribute('data-filter') || 'semua';
        filterMenu(filterValue);
    });
});

// Jalankan filter awal saat halaman pertama kali dimuat sesuai tab yang aktif
const activeTab = document.querySelector('.menu-tab.active');
if (activeTab) {
    filterMenu(activeTab.getAttribute('data-filter') || 'semua');
}

    // 5. Tambah Ulasan Pelanggan Secara Langsung
    const reviewForm = document.getElementById('review-form');
    const reviewsContainer = document.getElementById('reviews-container');

    if (reviewForm && reviewsContainer) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('reviewer-name').value.trim();
            const ratingValue = parseInt(document.getElementById('reviewer-rating').value, 10);
            const commentInput = document.getElementById('reviewer-comment').value.trim();

            if (!nameInput || !commentInput) return;

            // Buat inisial nama
            const initials = nameInput
                .split(' ')
                .map(word => word[0])
                .join('')
                .substring(0, 2)
                .toUpperCase();

            // Buat bintang rating
            let starsHtml = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= ratingValue) {
                    starsHtml += '<i class="fa-solid fa-star"></i>';
                } else {
                    starsHtml += '<i class="fa-regular fa-star text-kunyit/40"></i>';
                }
            }

            // Elemen kartu ulasan baru
            const newCard = document.createElement('div');
            newCard.className = 'review-card review-new p-6 rounded-2xl bg-santan border border-kunyit/40 shadow-sm';
            newCard.innerHTML = `
                <div class="flex items-center space-x-1 text-kunyit mb-3 text-sm">
                    ${starsHtml}
                </div>
                <p class="text-rempah/90 text-sm leading-relaxed italic mb-5">
                    "${escapeHTML(commentInput)}"
                </p>
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 rounded-full bg-kunyit text-white flex items-center justify-center font-bold text-sm">${escapeHTML(initials)}</div>
                    <div>
                        <h4 class="font-bold text-sm text-kecap">${escapeHTML(nameInput)}</h4>
                        <p class="text-xs text-rempah/65">Ulasan Baru • Pengunjung Warung</p>
                    </div>
                </div>
            `;

            reviewsContainer.prepend(newCard);
            reviewForm.reset();
        });
    }

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
});
