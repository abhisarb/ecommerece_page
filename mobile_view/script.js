

const menuBtn = document.getElementById('menuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

function openMenu() {
    mobileMenu.classList.add('active');
    document.body.classList.add('no-scroll');
}

function closeMenu() {
    mobileMenu.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

menuBtn.addEventListener('click', openMenu);
closeMenuBtn.addEventListener('click', closeMenu);

mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
        closeMenu();
    }
});

const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 60;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

let cartCount = 0;
const cartCountElement = document.getElementById('cartCount');

function updateCartCount() {
    cartCountElement.textContent = cartCount;

    
    cartCountElement.classList.add('updated');

    
    cartCountElement.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
        cartCountElement.classList.remove('updated');
    }, 600);
}

const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.stopPropagation();

        
        cartCount++;
        updateCartCount();

        
        const originalText = this.textContent;
        this.textContent = 'Added! ✓';
        this.classList.add('added');

        
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }

        
        setTimeout(() => {
            this.textContent = originalText;
            this.classList.remove('added');
        }, 2000);
    });
});

const modal = document.getElementById('quickViewModal');
const closeModalBtn = document.getElementById('closeModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');

function openModal(productCard) {
    const img = productCard.querySelector('.product-image');
    const name = productCard.querySelector('.product-name').textContent;
    const price = productCard.querySelector('.product-price').textContent;

    modalImage.src = img.src;
    modalImage.alt = img.alt;
    modalTitle.textContent = name;
    modalPrice.textContent = price;

    modal.classList.add('active');
    document.body.classList.add('no-scroll');
}

function closeModal() {
    modal.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

const quickViewButtons = document.querySelectorAll('.quick-view-btn');
quickViewButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.stopPropagation();
        const productCard = this.closest('.product-card');
        openModal(productCard);
    });
});

closeModalBtn.addEventListener('click', closeModal);
modal.querySelector('.modal-overlay').addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('fade-in');
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

lazyImages.forEach(img => {
    imageObserver.observe(img);
});

const animateOnScroll = () => {
    const elements = document.querySelectorAll('.product-card, .style-card, .trust-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => {
        observer.observe(el);
    });
};

animateOnScroll();

let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    
    if (currentScroll > 10) {
        header.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    
    card.addEventListener('touchstart', function (e) {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(212, 165, 116, 0.3)';
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.left = e.touches[0].clientX - this.getBoundingClientRect().left - 50 + 'px';
        ripple.style.top = e.touches[0].clientY - this.getBoundingClientRect().top - 50 + 'px';
        ripple.style.pointerEvents = 'none';
        ripple.style.transform = 'scale(0)';
        ripple.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        ripple.style.opacity = '1';

        this.style.position = 'relative';
        this.appendChild(ripple);

        setTimeout(() => {
            ripple.style.transform = 'scale(4)';
            ripple.style.opacity = '0';
        }, 10);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

const searchBtn = document.querySelector('.header-actions .icon-btn');
searchBtn.addEventListener('click', () => {
    
    alert('Search functionality coming soon!');
});

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const optimizedScroll = debounce(() => {
    
}, 100);

window.addEventListener('scroll', optimizedScroll);

document.addEventListener('DOMContentLoaded', () => {
    console.log('Mobile jewelry store loaded successfully!');

    
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage && heroImage.dataset.src) {
        const img = new Image();
        img.src = heroImage.dataset.src;
        img.onload = () => {
            heroImage.src = heroImage.dataset.src;
            heroImage.classList.add('fade-in');
        };
    }
});

let touchStartX = 0;
let touchEndX = 0;

mobileMenu.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

mobileMenu.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        
        closeMenu();
    }
}

modal.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        const focusableElements = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
});

function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);

    setTimeout(() => {
        announcement.remove();
    }, 1000);
}

const originalUpdateCartCount = updateCartCount;
updateCartCount = function () {
    originalUpdateCartCount();
    announceToScreenReader(`Item added to cart. Cart now has ${cartCount} items.`);
};

const style = document.createElement('style');
style.textContent = `
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border-width: 0;
    }
`;
document.head.appendChild(style);
