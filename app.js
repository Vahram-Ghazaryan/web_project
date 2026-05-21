document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}` || 
                (currentSectionId === 'home' && link.getAttribute('href') === '#')) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        const navCtaBtn = document.getElementById('nav-cta-btn');
        if (navCtaBtn) {
            navCtaBtn.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        }
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.filter-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all') {
                    card.classList.remove('hide');
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    if (card.classList.contains(filterValue)) {
                        card.classList.remove('hide');
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hide');
                    }
                }
            });
        });
    });

    const calcService = document.getElementById('calc-service');
    const calcArea = document.getElementById('calc-area');
    const calcAreaVal = document.getElementById('calc-area-val');
    const totalPriceEl = document.getElementById('total-price');
    const pricePerSqEl = document.getElementById('price-per-sq');
    const completionTimeEl = document.getElementById('completion-time');
    const qualityRadios = document.getElementsByName('calc-quality');

    const baseRates = {
        residential: 250000,
        commercial: 300000,
        renovation: 90000,
        design: 15000
    };

    const qualityMultipliers = {
        standard: 1.0,
        premium: 1.3,
        luxury: 1.6
    };

    const calculateCost = () => {
        if (!calcService || !calcArea || !totalPriceEl || !pricePerSqEl || !completionTimeEl) return;

        const service = calcService.value;
        const baseRate = baseRates[service] || 250000;

        let quality = 'standard';
        for (const radio of qualityRadios) {
            if (radio.checked) {
                quality = radio.value;
                break;
            }
        }
        const qualityMultiplier = qualityMultipliers[quality] || 1.0;

        const area = parseInt(calcArea.value, 10);
        calcAreaVal.innerText = `${area} քմ`;

        const pricePerSq = baseRate * qualityMultiplier;
        const totalPrice = area * pricePerSq;

        const formatPrice = (num) => {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' ֏';
        };

        totalPriceEl.innerText = formatPrice(totalPrice);
        pricePerSqEl.innerText = formatPrice(pricePerSq);

        let completionTime = '';
        if (service === 'design') {
            completionTime = area < 150 ? '15-20 Օր' : area < 400 ? '20-30 Օր' : '1-2 Ամիս';
        } else if (service === 'renovation') {
            completionTime = area < 100 ? '1-2 Ամիս' : area < 250 ? '2-3 Ամիս' : '3-5 Ամիս';
        } else {
            if (area < 150) {
                completionTime = '3-5 Ամիս';
            } else if (area < 350) {
                completionTime = '5-7 Ամիս';
            } else if (area < 600) {
                completionTime = '7-9 Ամիս';
            } else {
                completionTime = '9-12 Ամիս';
            }
        }
        completionTimeEl.innerText = completionTime;
    };

    if (calcService) calcService.addEventListener('change', calculateCost);
    if (calcArea) calcArea.addEventListener('input', calculateCost);
    qualityRadios.forEach(radio => radio.addEventListener('change', calculateCost));

    calculateCost();

    const contactForm = document.getElementById('contact-form');
    const formSuccessMsg = document.getElementById('form-success-msg');

    if (contactForm && formSuccessMsg) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputs = contactForm.querySelectorAll('.form-control');
            let allValid = true;

            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    allValid = false;
                } else {
                    input.classList.add('success');
                }
            });

            if (allValid) {
                formSuccessMsg.style.display = 'flex';
                formSuccessMsg.style.opacity = '0';
                formSuccessMsg.style.transform = 'translateY(10px)';
                formSuccessMsg.style.transition = 'all 0.4s ease';
                
                setTimeout(() => {
                    formSuccessMsg.style.opacity = '1';
                    formSuccessMsg.style.transform = 'translateY(0)';
                }, 50);

                const submitBtn = document.getElementById('form-submit-btn');
                if (submitBtn) {
                    submitBtn.setAttribute('disabled', 'true');
                    submitBtn.style.opacity = '0.6';
                    submitBtn.style.cursor = 'not-allowed';
                }

                setTimeout(() => {
                    contactForm.reset();
                    inputs.forEach(input => input.classList.remove('success'));
                    
                    formSuccessMsg.style.opacity = '0';
                    formSuccessMsg.style.transform = 'translateY(10px)';
                    
                    setTimeout(() => {
                        formSuccessMsg.style.display = 'none';
                        if (submitBtn) {
                            submitBtn.removeAttribute('disabled');
                            submitBtn.style.opacity = '1';
                            submitBtn.style.cursor = 'pointer';
                        }
                    }, 400);
                }, 5000);
            }
        });
    }
});
