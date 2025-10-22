// 전역 변수
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
let slideInterval;

// DOM이 로드된 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 슬라이더 초기화
    if (slides.length > 0) {
        initSlider();
    }

    // 스크롤 이벤트
    window.addEventListener('scroll', handleScroll);

    // 모바일 메뉴 토글
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }

    // 스무스 스크롤
    initSmoothScroll();

    // 애니메이션 on scroll
    initScrollAnimations();
});

// 슬라이더 초기화
function initSlider() {
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            changeSlide(-1);
            resetSlideInterval();
        });

        nextBtn.addEventListener('click', () => {
            changeSlide(1);
            resetSlideInterval();
        });
    }

    // 자동 슬라이드
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);

    // 슬라이드에 마우스 호버 시 자동 슬라이드 정지
    const slideContainer = document.querySelector('.slide-container');
    if (slideContainer) {
        slideContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });

        slideContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                changeSlide(1);
            }, 5000);
        });
    }
}

// 슬라이드 변경
function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;

    slides[currentSlide].classList.remove('active');

    currentSlide += direction;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    slides[currentSlide].classList.add('active');
}

// 슬라이드 인터벌 리셋
function resetSlideInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

// 스크롤 핸들러
function handleScroll() {
    const header = document.querySelector('#header-placeholder');
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    }
}

// 모바일 메뉴 토글
function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// 네비게이션 초기화 (header.html에서 호출됨)
function initializeNav() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }

    // 네비게이션 링크 클릭 시 모바일 메뉴 닫기
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const nav = document.querySelector('.main-nav');
            if (nav && window.innerWidth <= 768) {
                nav.classList.remove('active');
            }
        });
    });
}

// 스무스 스크롤
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 스크롤 애니메이션
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });

    // 애니메이션을 적용할 요소들
    const animateElements = document.querySelectorAll('.product-item, .gallery-item, .section-title');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// 이미지 지연 로딩
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// 폼 검증 (문의 폼 등에서 사용)
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });

    return isValid;
}

// 이메일 검증
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// 유틸리티: 디바운스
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

// 윈도우 리사이즈 핸들러
window.addEventListener('resize', debounce(() => {
    const nav = document.querySelector('.main-nav');
    if (nav && window.innerWidth > 768) {
        nav.classList.remove('active');
    }
}, 250));

// 페이지 로드 시 애니메이션
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
