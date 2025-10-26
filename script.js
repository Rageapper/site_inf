document.addEventListener('DOMContentLoaded', function() {
   
    const burger = document.getElementById('burgerMenu');
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('overlay');

    //  закрытие меню
    function closeMenu() {
        burger.classList.remove('active');
        menu.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (burger && menu) {
        burger.addEventListener('click', function() {
            console.log('Бургер кликнут');
            burger.classList.toggle('active');
            menu.classList.toggle('active');
            if (overlay) overlay.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    
    const menuLinks = document.querySelectorAll('.mobile-links a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
           
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href;
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                
                    closeMenu();
                    
                   
                    setTimeout(() => {
                        const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }, 300);
                }
            } else {
                
                closeMenu();
            }
        });
    });

    // Правила
    const rules = document.querySelectorAll('.rule-item');
    rules.forEach(item => {
        item.querySelector('.rule-header').addEventListener('click', function() {
            const wasActive = item.classList.contains('active');
            rules.forEach(r => r.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });
    if (rules.length > 0) rules[0].classList.add('active');

   
    // появление элементов при скролле
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.about-container, .discord-container, .vacancy-card, .image-container, .f-container, .s-container, .cards-title, .rule-item, .help-section, .footer'
        );

        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                   
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    initScrollAnimations();

    // скролл для ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Анимации
    function animateHelpItems() {
        const helpItems = document.querySelectorAll('.help-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100); // Задержка для каждого элемента
                }
            });
        }, { threshold: 0.1 });

        helpItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(item);
        });
    }

    animateHelpItems();

    
    function animateSocialIcons() {
        const socialIcons = document.querySelectorAll('.social-icon');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'scale(1)';
                    }, index * 100);
                }
            });
        }, { threshold: 0.5 });

        socialIcons.forEach((icon, index) => {
            icon.style.opacity = '0';
            icon.style.transform = 'scale(0.5)';
            icon.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            icon.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(icon);
        });
    }

    animateSocialIcons();

    
    function animateTitles() {
        const titles = document.querySelectorAll('.help-title, .footer-heading, .c-title, .s_rules-head');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.3 });

        titles.forEach(title => {
            title.style.opacity = '0';
            title.style.transform = 'translateY(-20px)';
            title.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(title);
        });
    }

    animateTitles();

    // CSS для скролл-бара
    const style = document.createElement('style');
    style.textContent = `
        html {
            scroll-behavior: smooth;
            overflow-x: hidden;
        }
        
        body {
            overflow-x: hidden;
        }
        
        /* Скрываем скролл-бар для Webkit браузеров */
        ::-webkit-scrollbar {
            width: 0px;
            background: transparent;
        }
        
        /* Для Firefox */
        html {
            scrollbar-width: none;
        }
        
        /* Для IE и Edge */
        body {
            -ms-overflow-style: none;
        }
        
        /* Дополнительные анимации */
        .first-logo {
            transition: transform 0.3s ease;
        }
        
        .vacancy-card:hover,
        .help-item:hover,
        .social-icon:hover {
            transition: all 0.3s ease !important;
        }
        
        /* Анимация появления для всех секций */
        section {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        
        section.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Фиксируем видео секцию без параллакса */
        .video-section {
            position: relative;
            transform: none !important;
        }
    `;
    document.head.appendChild(style);

    // Анимация появления секций
    function animateSections() {
        const sections = document.querySelectorAll('section');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            observer.observe(section);
        });
    }

    animateSections();
    

});