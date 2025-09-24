document.addEventListener('DOMContentLoaded', function() {
    console.log('Wisdom page loaded successfully!');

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

        // Refresh wisdom content in new language
        displayRandomWisdom();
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
    }

    // Wisdom Database
    const wisdomDatabase = {
        en: [
            {
                book: "Atomic Habits",
                author: "James Clear",
                quote: "You do not rise to the level of your goals. You fall to the level of your systems.",
                say: "When someone's struggling with consistency, try: 'I learned something interesting - we don't actually achieve our goals by willpower alone. We achieve them by building better systems. What's one small system we could design to make this automatic for you?'",
                why: "Perfect for when someone sets big goals but struggles with daily execution. It shifts focus from overwhelming outcomes to manageable processes.",
                summary: "Small habits create remarkable results through compound growth. Focus on systems, not goals. Make good habits obvious, attractive, easy, and satisfying. Your identity emerges from your repeated actions. Environment design beats willpower every time.",
                action: "Pick one habit you want to build. Make it so small you can't fail - like doing 1 pushup or reading 1 page. Stack it after an existing habit. Do it for 7 days straight."
            },
            {
                book: "The 10X Rule",
                author: "Grant Cardone",
                quote: "Success is your duty, obligation, and responsibility.",
                say: "When someone's playing it safe, say: 'I used to think success was optional, something nice to have. But I realized success isn't just about me - it's about everyone I can impact. What if your success was actually your responsibility to others?'",
                why: "Use this when someone needs to step up their effort level or stop making excuses. It reframes success from selfish to service-oriented.",
                summary: "Take massive action on everything. Set targets 10X higher than you think you need. Success requires extreme effort, not balanced effort. Most people underestimate what's required. Massive action cures fear, procrastination, and uncertainty.",
                action: "List your top 3 goals. Multiply each target by 10. Now brainstorm 10 actions you could take this week toward each goal. Pick 3 and execute them today."
            },
            {
                book: "How to Win Friends & Influence People",
                author: "Dale Carnegie",
                quote: "You can make more friends in two months by becoming interested in other people than you can in two years by trying to get other people interested in you.",
                say: "Before your next meeting or conversation, remind yourself: 'Instead of thinking about what I want to say, I'm going to focus completely on understanding them first. What are they really trying to achieve here?'",
                why: "Essential for anyone struggling with networking, sales, relationships, or leadership. It's the foundation of all human influence.",
                summary: "Genuine interest in others creates instant connection. Never criticize, condemn, or complain. Give honest appreciation. Ask questions and listen deeply. Remember names and personal details. Make others feel important and valued.",
                action: "In your next conversation, ask 3 follow-up questions about something the other person cares about. Focus entirely on understanding their perspective before sharing yours."
            },
            {
                book: "Think and Grow Rich",
                author: "Napoleon Hill",
                quote: "Whatever the mind can conceive and believe, it can achieve.",
                say: "When someone doubts their capability: 'I've learned that our biggest limitation isn't our circumstances - it's what we believe is possible. What would you attempt if you knew you couldn't fail?'",
                why: "Perfect for breaking through limiting beliefs and expanding someone's vision of what's possible for their life.",
                summary: "Success starts with burning desire and definite purpose. Your thoughts become things through persistent action. Mastermind with successful people. Develop unshakeable faith in your ability to succeed. Specialized knowledge plus organized planning equals riches.",
                action: "Write down your definite major purpose in life. Read it aloud twice daily with emotion and visualization. Share it with one person who can help you achieve it."
            },
            {
                book: "The Psychology of Money",
                author: "Morgan Housel",
                quote: "Getting money is one thing. Staying wealthy is another.",
                say: "When discussing investments or money decisions: 'You know what's interesting? Making money and keeping money require completely different skills. The first needs optimism and risk-taking. The second needs paranoia and humility.'",
                why: "Great for conversations about financial planning, investment strategies, or when someone's had financial success but struggles to maintain it.",
                summary: "Wealth is what you don't spend, not what you earn. Time and compound interest are your greatest allies. Behavior matters more than intelligence. Room for error saves you from bad luck. No one is crazy - everyone has different experiences with money.",
                action: "Calculate your savings rate (money saved ÷ money earned). If it's under 20%, identify one expense you can cut this month and automatically invest that amount instead."
            },
            {
                book: "Deep Work",
                author: "Cal Newport",
                quote: "Human beings, it seems, are at their best when immersed deeply in something challenging.",
                say: "When someone's overwhelmed by distractions: 'I discovered something counterintuitive - the more connected we try to be, the less capable we become. What if the secret to getting ahead is actually learning to disconnect?'",
                why: "Perfect for knowledge workers, entrepreneurs, or anyone struggling with focus and productivity in our distracted world.",
                summary: "Deep, focused work creates disproportionate value in our economy. Shallow work keeps you busy but doesn't move the needle. Batch shallow tasks. Eliminate social media and notifications. Create rituals and dedicated spaces for deep work.",
                action: "Block 90 minutes tomorrow for deep work on your most important project. Turn off all notifications, close all apps except what you need, and work on one thing only."
            }
        ],
        es: [
            {
                book: "Hábitos Atómicos",
                author: "James Clear",
                quote: "No te elevas al nivel de tus metas. Caes al nivel de tus sistemas.",
                say: "Cuando alguien lucha con la consistencia, prueba: 'Aprendí algo interesante - en realidad no logramos nuestras metas solo con fuerza de voluntad. Las logramos construyendo mejores sistemas. ¿Qué sistema pequeño podríamos diseñar para hacer esto automático para ti?'",
                why: "Perfecto cuando alguien se fija metas grandes pero lucha con la ejecución diaria. Cambia el enfoque de resultados abrumadores a procesos manejables.",
                summary: "Los pequeños hábitos crean resultados extraordinarios a través del crecimiento compuesto. Enfócate en sistemas, no en metas. Haz que los buenos hábitos sean obvios, atractivos, fáciles y satisfactorios. Tu identidad emerge de tus acciones repetidas. El diseño del ambiente supera la fuerza de voluntad.",
                action: "Elige un hábito que quieras construir. Hazlo tan pequeño que no puedas fallar - como hacer 1 flexión o leer 1 página. Conéctalo después de un hábito existente. Hazlo durante 7 días seguidos."
            },
            {
                book: "La Regla 10X",
                author: "Grant Cardone",
                quote: "El éxito es tu deber, obligación y responsabilidad.",
                say: "Cuando alguien está jugando a lo seguro, di: 'Solía pensar que el éxito era opcional, algo bueno de tener. Pero me di cuenta de que el éxito no se trata solo de mí - se trata de todos a los que puedo impactar. ¿Y si tu éxito fuera realmente tu responsabilidad hacia otros?'",
                why: "Úsalo cuando alguien necesita aumentar su nivel de esfuerzo o dejar de poner excusas. Reenmarca el éxito de egoísta a orientado al servicio.",
                summary: "Toma acción masiva en todo. Fija objetivos 10X más altos de lo que crees que necesitas. El éxito requiere esfuerzo extremo, no esfuerzo equilibrado. La mayoría subestima lo que se requiere. La acción masiva cura el miedo, la procrastinación y la incertidumbre.",
                action: "Lista tus 3 metas principales. Multiplica cada objetivo por 10. Ahora lluvia de ideas de 10 acciones que podrías tomar esta semana hacia cada meta. Elige 3 y ejecútalas hoy."
            },
            {
                book: "Cómo Ganar Amigos e Influir en las Personas",
                author: "Dale Carnegie",
                quote: "Puedes hacer más amigos en dos meses interesándote en otras personas que en dos años tratando de que otras personas se interesen en ti.",
                say: "Antes de tu próxima reunión o conversación, recuérdate: 'En lugar de pensar en lo que quiero decir, me voy a enfocar completamente en entenderlos primero. ¿Qué están realmente tratando de lograr aquí?'",
                why: "Esencial para cualquiera que luche con networking, ventas, relaciones o liderazgo. Es la base de toda influencia humana.",
                summary: "El interés genuino en otros crea conexión instantánea. Nunca critiques, condenes o te quejes. Da aprecio honesto. Haz preguntas y escucha profundamente. Recuerda nombres y detalles personales. Haz que otros se sientan importantes y valorados.",
                action: "En tu próxima conversación, haz 3 preguntas de seguimiento sobre algo que le importe a la otra persona. Enfócate completamente en entender su perspectiva antes de compartir la tuya."
            },
            {
                book: "Piensa y Hazte Rico",
                author: "Napoleon Hill",
                quote: "Lo que la mente puede concebir y creer, puede lograrlo.",
                say: "Cuando alguien duda de su capacidad: 'He aprendido que nuestra mayor limitación no son nuestras circunstancias - es lo que creemos que es posible. ¿Qué intentarías si supieras que no puedes fallar?'",
                why: "Perfecto para romper creencias limitantes y expandir la visión de alguien sobre lo que es posible para su vida.",
                summary: "El éxito comienza con un deseo ardiente y un propósito definido. Tus pensamientos se vuelven cosas a través de la acción persistente. Únete a mentes maestras con personas exitosas. Desarrolla fe inquebrantable en tu capacidad de triunfar. Conocimiento especializado más planificación organizada igual a riquezas.",
                action: "Escribe tu propósito principal definitivo en la vida. Léelo en voz alta dos veces al día con emoción y visualización. Compártelo con una persona que pueda ayudarte a lograrlo."
            }
        ]
    };

    // Display Random Wisdom Function
    function displayRandomWisdom() {
        console.log('Displaying random wisdom...');
        const currentWisdomArray = wisdomDatabase[currentLanguage];
        if (!currentWisdomArray || currentWisdomArray.length === 0) {
            console.error('No wisdom data found for language:', currentLanguage);
            return;
        }
        const randomWisdom = currentWisdomArray[Math.floor(Math.random() * currentWisdomArray.length)];
        console.log('Selected wisdom:', randomWisdom.book);

        // Populate the display
        document.getElementById('bookTitle').textContent = randomWisdom.book;
        document.getElementById('bookAuthor').textContent = `by ${randomWisdom.author}`;
        document.getElementById('wisdomQuote').textContent = `"${randomWisdom.quote}"`;
        document.getElementById('wisdomSource').textContent = `— ${randomWisdom.author}, ${randomWisdom.book}`;
        document.getElementById('wisdomSay').textContent = randomWisdom.say;
        document.getElementById('wisdomWhy').textContent = randomWisdom.why;
        document.getElementById('wisdomSummary').textContent = randomWisdom.summary;
        document.getElementById('wisdomAction').textContent = randomWisdom.action;

        // Animate the unified card
        const unifiedCard = document.querySelector('.unified-wisdom-card');
        if (unifiedCard) {
            // Reset animation
            unifiedCard.style.animation = 'none';
            unifiedCard.offsetHeight; // Trigger reflow
            unifiedCard.style.animation = 'slideUp 0.6s ease forwards';
        }
    }

    // Next Book Button
    const nextBookBtn = document.getElementById('nextBook');
    if (nextBookBtn) {
        console.log('Next Book button found and initialized');
        nextBookBtn.addEventListener('click', function() {
            console.log('Next Book button clicked!');
            displayRandomWisdom();
        });
    }

    // Initialize language first, then display wisdom
    initializeLanguage();
    displayRandomWisdom();

    console.log('All Wisdom page functionality initialized successfully!');
});

// Fallback error handler
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});