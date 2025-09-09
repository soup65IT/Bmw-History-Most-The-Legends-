// BMW Model Details Database
const bmwModels = {
    '328': {
        title: 'BMW 328 (1936-1940)',
        image: 'BMW 328',
        description: 'The BMW 328 was a sports car that dominated racing in the late 1930s. With its lightweight construction and powerful inline-6 engine, it became one of the most successful pre-war sports cars.',
        details: {
            engine: '2.0L Inline-6',
            power: '80 HP',
            topSpeed: '150 km/h',
            production: '464 units',
            achievements: 'Winner of Mille Miglia 1940, numerous racing victories'
        }
    },
    '2002': {
        title: 'BMW 2002 (1968-1976)',
        image: 'BMW 2002',
        description: 'The BMW 2002 turbo was BMW\'s first production turbocharged car and became the foundation for the legendary 3 Series. It combined practicality with sporty performance.',
        details: {
            engine: '2.0L Inline-4 Turbo',
            power: '170 HP',
            topSpeed: '200 km/h',
            production: '861,940 units',
            achievements: 'First BMW with turbocharging, foundation for 3 Series'
        }
    },
    'E9': {
        title: 'BMW E9 Coupe (1968-1975)',
        image: 'BMW E9',
        description: 'The BMW E9 series included the 2800CS, 3.0CS, and 3.0CSL. These elegant coupes are considered some of the most beautiful BMWs ever made.',
        details: {
            engine: '2.8L-3.0L Inline-6',
            power: '170-200 HP',
            topSpeed: '200-220 km/h',
            production: '30,546 units',
            achievements: 'Iconic design, successful in touring car racing'
        }
    },
    'M1': {
        title: 'BMW M1 (1978-1981)',
        image: 'BMW M1',
        description: 'BMW\'s first mid-engine supercar, designed by Giorgetto Giugiaro. The M1 was built for Group 4 racing and became an icon of 1970s automotive design.',
        details: {
            engine: '3.5L Inline-6',
            power: '277 HP',
            topSpeed: '260 km/h',
            production: '456 units',
            achievements: 'First BMW M car, designed for Group 4 racing'
        }
    },
    'E30M3': {
        title: 'BMW E30 M3 (1986-1991)',
        image: 'BMW E30 M3',
        description: 'The E30 M3 was built to homologate BMW\'s Group A racing car. With its high-revving 4-cylinder engine, it dominated touring car racing and became a legend.',
        details: {
            engine: '2.3L Inline-4',
            power: '200 HP',
            topSpeed: '230 km/h',
            production: '17,970 units',
            achievements: 'Multiple touring car championships, legendary status'
        }
    },
    '850i': {
        title: 'BMW 850i (1989-1999)',
        image: 'BMW 850i',
        description: 'The BMW 8 Series was a grand tourer that showcased BMW\'s engineering prowess. With its V12 engine and advanced electronics, it was ahead of its time.',
        details: {
            engine: '5.0L V12',
            power: '300 HP',
            topSpeed: '250 km/h',
            production: '30,621 units',
            achievements: 'Advanced electronics, luxury grand tourer'
        }
    },
    'E46M3': {
        title: 'BMW E46 M3 (2000-2006)',
        image: 'BMW E46 M3',
        description: 'Considered by many as the best M3 ever made, the E46 M3 featured a naturally aspirated S54 inline-6 engine and perfect balance between performance and daily usability.',
        details: {
            engine: '3.2L Inline-6 S54',
            power: '343 HP',
            topSpeed: '250 km/h',
            production: '85,744 units',
            achievements: 'Best M3 ever according to many enthusiasts'
        }
    },
    'i8': {
        title: 'BMW i8 (2014-2020)',
        image: 'BMW i8',
        description: 'BMW\'s first hybrid supercar, the i8 combined a turbocharged 3-cylinder engine with electric motors to create a futuristic sports car that looked like it came from the future.',
        details: {
            engine: '1.5L Inline-3 + Electric',
            power: '369 HP',
            topSpeed: '250 km/h',
            production: '20,500 units',
            achievements: 'First BMW hybrid supercar, futuristic design'
        }
    },
    'M2': {
        title: 'BMW M2 (2016-Present)',
        image: 'BMW M2',
        description: 'The spiritual successor to the E30 M3, the M2 brings back the compact, rear-wheel-drive formula that made BMW famous, with modern technology and performance.',
        details: {
            engine: '3.0L Inline-6 Twin-Turbo',
            power: '410 HP',
            topSpeed: '250 km/h',
            production: 'Ongoing',
            achievements: 'Spiritual successor to E30 M3, modern performance'
        }
    }
};

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll effect to navigation
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('.navigation');
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.98)';
        } else {
            nav.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    });

    // Add intersection observer for model cards animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all model cards
    const modelCards = document.querySelectorAll('.model-card');
    modelCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Show model details in modal
function showModelDetails(modelId) {
    const model = bmwModels[modelId];
    if (!model) return;

    const modal = document.getElementById('modelModal');
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = `
        <h2 style="color: #0066cc; margin-bottom: 1rem;">${model.title}</h2>
        <div style="text-align: center; margin-bottom: 2rem;">
            <div class="placeholder-image" style="display: inline-block; margin: 0 auto;">${model.image}</div>
        </div>
        <p style="margin-bottom: 2rem; line-height: 1.6;">${model.description}</p>
        <div style="background: rgba(0, 102, 204, 0.1); padding: 1.5rem; border-radius: 10px; border-left: 4px solid #0066cc;">
            <h3 style="color: #0066cc; margin-bottom: 1rem;">Technical Specifications</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                <div><strong>Engine:</strong> ${model.details.engine}</div>
                <div><strong>Power:</strong> ${model.details.power}</div>
                <div><strong>Top Speed:</strong> ${model.details.topSpeed}</div>
                <div><strong>Production:</strong> ${model.details.production}</div>
            </div>
            <div style="margin-top: 1rem;">
                <strong>Achievements:</strong> ${model.details.achievements}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal functionality
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('modelModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add typing effect to hero title
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
});
