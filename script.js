document.addEventListener('DOMContentLoaded', function() {
    console.log('Sapien script loaded successfully!');

    // Video Background Setup
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        console.log('Hero video element found');

        heroVideo.addEventListener('loadstart', () => console.log('Video load started'));
        heroVideo.addEventListener('canplay', () => console.log('Video can start playing'));
        heroVideo.addEventListener('playing', () => console.log('Video is playing'));
        heroVideo.addEventListener('error', (e) => console.error('Video error:', e));

        // Force play if autoplay fails
        heroVideo.play().catch(err => {
            console.warn('Autoplay failed, adding click to play:', err);
            // Fallback: play on first user interaction
            document.addEventListener('click', () => {
                heroVideo.play().catch(e => console.error('Manual play failed:', e));
            }, { once: true });
        });
    } else {
        console.error('Hero video element not found');
    }
    // Language Switching Functionality
    let currentLanguage = localStorage.getItem('sapienLanguage') || 'en';
    console.log('Loaded language from localStorage:', currentLanguage);
    const langToggle = document.getElementById('langToggle');

    function switchLanguage() {
        currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
        localStorage.setItem('sapienLanguage', currentLanguage);
        console.log('Switching to language:', currentLanguage);

        // Update all elements with data attributes
        const elements = document.querySelectorAll('[data-en][data-es]');
        console.log('Found elements to translate:', elements.length);
        elements.forEach(element => {
            const text = element.getAttribute(`data-${currentLanguage}`);
            console.log('Translating element:', element.tagName, 'to:', text);
            if (text) {
                element.textContent = text;
            }
        });

        // Update language toggle button
        updateLanguageToggle();
    }

    function updateLanguageToggle() {
        const flag = langToggle.querySelector('.flag');
        const langText = langToggle.querySelector('.lang-text');

        if (currentLanguage === 'es') {
            flag.textContent = '🇺🇸';
            langText.textContent = 'English';
        } else {
            flag.textContent = '🇪🇸';
            langText.textContent = 'Español';
        }
    }

    function initializeLanguage() {
        // Update all elements with data attributes based on saved language
        const elements = document.querySelectorAll('[data-en][data-es]');
        elements.forEach(element => {
            const text = element.getAttribute(`data-${currentLanguage}`);
            if (text) {
                element.textContent = text;
            }
        });

        // Update language toggle button
        if (langToggle) {
            updateLanguageToggle();
        }
    }

    if (langToggle) {
        langToggle.addEventListener('click', switchLanguage);
        console.log('Language toggle initialized');
        // Initialize the toggle button appearance on page load
        updateLanguageToggle();
    } else {
        console.error('Language toggle button not found');
    }

    // Initialize language on page load
    initializeLanguage();


    // Get Random Wisdom Button
    const getWisdomBtn = document.getElementById('getWisdom');

    if (getWisdomBtn) {
        console.log('Wisdom button found and initialized');
        getWisdomBtn.addEventListener('click', function() {
            console.log('Wisdom button clicked!');
            // Navigate to wisdom page
            window.location.href = 'wisdom.html';
        });
    }


    // Rotate hero quotes
    const heroQuotes = [
        { text: "You are what you do, not what you say you'll do.", author: "Carl Jung" },
        { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
        { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
        { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" }
    ];

    let currentQuoteIndex = 0;

    function rotateHeroQuote() {
        const heroQuote = document.getElementById('heroQuote');
        const heroSource = document.getElementById('heroSource');

        if (heroQuote && heroSource) {
            const quote = heroQuotes[currentQuoteIndex];
            heroQuote.textContent = `"${quote.text}"`;
            heroSource.textContent = `— ${quote.author}`;
            currentQuoteIndex = (currentQuoteIndex + 1) % heroQuotes.length;
        }
    }

    // Rotate hero quote every 6 seconds
    setInterval(rotateHeroQuote, 6000);

    // Add smooth scroll behavior for any internal links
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


    console.log('All Sapien functionality initialized successfully!');
});

// Fallback error handler
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});