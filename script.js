document.addEventListener('DOMContentLoaded', function() {

    // Mobile Navigation Toggle
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNavContent = document.querySelector('.mobile-nav-content');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-section a');
    const heroSection = document.querySelector('.hero-section');
    
    // Check if elements exist
    if (!mobileNavToggle || !mobileNavContent) {
        console.warn('Mobile navigation elements not found');
        return;
    }
    
    // Toggle mobile navigation
    function toggleMobileNav() {
        const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
        
        if (isExpanded) {
            closeMobileNav();
        } else {
            openMobileNav();
        }
    }
    
    // Open mobile navigation
    function openMobileNav() {
        mobileNavToggle.setAttribute('aria-expanded', 'true');
        mobileNavContent.setAttribute('aria-hidden', 'false');
        mobileNavContent.classList.add('active');
        
        // Add class to hero section to push content down
        if (heroSection) {
            heroSection.classList.add('menu-open');
        }
        
        // Focus management
        const firstLink = mobileNavContent.querySelector('a');
        if (firstLink) {
            firstLink.focus();
        }
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
    }
    
    // Close mobile navigation
    function closeMobileNav() {
        mobileNavToggle.setAttribute('aria-expanded', 'false');
        mobileNavContent.setAttribute('aria-hidden', 'true');
        mobileNavContent.classList.remove('active');
        
        // Remove class from hero section to restore original position
        if (heroSection) {
            heroSection.classList.remove('menu-open');
        }
        
        // Return focus to toggle button
        mobileNavToggle.focus();
        
        // Restore body scroll
        document.body.style.overflow = '';
    }
    
    // Event listeners
    mobileNavToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Hamburger clicked!');
        toggleMobileNav();
    });
    
    // Close menu when clicking on links
    mobileNavLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            closeMobileNav();
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!mobileNavToggle.contains(e.target) && !mobileNavContent.contains(e.target)) {
            if (mobileNavToggle.getAttribute('aria-expanded') === 'true') {
                closeMobileNav();
            }
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNavToggle.getAttribute('aria-expanded') === 'true') {
            closeMobileNav();
        }
    });
    
    // Handle focus trap within mobile menu
    mobileNavContent.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            const focusableElements = mobileNavContent.querySelectorAll('a');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                // Tab
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('feature-box')) {
                    entry.target.classList.add('animate');
                } else if (entry.target.classList.contains('stat')) {
                    entry.target.classList.add('animate');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const featureBoxes = document.querySelectorAll('.feature-box');
    const stats = document.querySelectorAll('.stat');

    featureBoxes.forEach(function(box) {
        observer.observe(box);
    });

    stats.forEach(function(stat) {
        observer.observe(stat);
    });

    const learnMoreBtn = document.querySelector('.learn-more-btn');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();

            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }

    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');

            const solutionsGrid = document.querySelector('.solutions-grid');
            if (solutionsGrid) {
                solutionsGrid.style.opacity = '0';
                solutionsGrid.style.transform = 'translateY(20px)';

                setTimeout(function() {
                    solutionsGrid.style.opacity = '1';
                    solutionsGrid.style.transform = 'translateY(0)';
                }, 300);
            }
        });
    });

    const aboutItems = document.querySelectorAll('.about-item');
    aboutItems.forEach(function(item) {
        item.addEventListener('click', function() {
            this.style.transform = 'translateX(10px)';
            const self = this;
            setTimeout(function() {
                self.style.transform = 'translateX(5px)';
            }, 200);
        });
    });

    function animateNumbers() {
        const statNumbers = document.querySelectorAll('.stat h3');

        statNumbers.forEach(function(stat) {
            const target = parseInt(stat.getAttribute('data-target'));
            const suffix = stat.getAttribute('data-suffix') || '+';
            let current = 0;
            const increment = target / 50;

            const timer = setInterval(function() {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                stat.textContent = Math.floor(current) + suffix;
            }, 40);
        });
    }

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    animateNumbers();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        statsObserver.observe(statsSection);
    }

    const parallaxElements = document.querySelectorAll('.hero-section');
    function handleScroll() {
        const scrolled = window.pageYOffset;
        parallaxElements.forEach(function(el) {
            const rate = scrolled * -0.1;
            el.style.transform = 'translateY(' + rate + 'px)';
        });
    }

    window.addEventListener('scroll', handleScroll);

    featureBoxes.forEach(function(box) {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    const solutionColumns = document.querySelectorAll('.solution-column');
    solutionColumns.forEach(function(column) {
        column.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) rotate(1deg)';
        });

        column.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });

    function handleScrollProgress() {
        const scrollProgress = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
        document.body.style.setProperty('--scroll-progress', scrollProgress);
    }

    window.addEventListener('scroll', handleScrollProgress);

    const sidebarLinks = document.querySelectorAll('.sidebar-right li');
    sidebarLinks.forEach(function(link) {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });

        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

    const awsPartner = document.querySelectorAll('.partner-portal a');
    sidebarLinks.forEach(function(link) {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });

        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

});