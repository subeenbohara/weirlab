// Mobile menu toggle
document.getElementById('mobile-menu').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Navigation between sections
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const sectionId = this.getAttribute('data-section'); // matches navbar data-section

        // Hide all sections and gallery section
        document.querySelectorAll('.section, .gallery-section').forEach(section => {
            section.classList.add('hidden');
        });

        // Show only the selected section
        const target = document.getElementById(sectionId);
        if (target) target.classList.remove('hidden');

        // Close mobile menu if open
        document.querySelector('.nav-links').classList.remove('active');

        // Scroll to top
        window.scrollTo(0, 0);

        // Load projects if projects section is selected
        if (sectionId === 'projects') {
            loadOngoingProjects();
            loadAllProjects();
        }
    });
});

// Add animation to elements when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    // Set initial visible section = home
    document.querySelectorAll('.section, .gallery-section').forEach(sec => sec.classList.add('hidden'));
    const home = document.getElementById('home');
    if (home) home.classList.remove('hidden');

    // Animate elements
    const elementsToAnimate = [
        '.about-section',
        '.facilities-section',
        '.director-section',
        '.activities-section',
        '.contact-section',
        '.team-member',
        '.project-card',
        '.facility-card',
        '.ongoing-project-card',
        '.gallery-item'
    ];
    
    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    });
});

// Add hover effects to interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Cards hover effect
    document.querySelectorAll('.facility-card, .activity-card, .team-member, .project-card, .ongoing-project-card, .gallery-item').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
        });
    });
    
    // Button hover effects
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 5px 15px rgba(52, 152, 219, 0.4)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            alert(`Thank you for subscribing with ${email}! You'll receive our newsletter soon.`);
            this.reset();
        });
    }
});

// Load ongoing projects
function loadOngoingProjects() {
    const ongoingContainer = document.querySelector('.ongoing-projects-grid');
    if (!ongoingContainer) return;
    
    ongoingContainer.innerHTML = '';
    
    const ongoingProjects = [
        {
            title: "Upper Sanjen Headwork Model",
            type: "Physical Modelling",
            description: "1:30 scale physical model of Upper Sanjen Hydropower Project (148 MW). Enables detailed analysis of hydraulic behavior and optimization of headwork design.",
            pdf: "upper-sanjan-headwork.pdf"
        },
        {
            title: "Flood Risk Assessment",
            type: "Remote Sensing & Modelling",
            description: "Integration of satellite data with hydrological modeling for Kathmandu Valley flood risk assessment.",
            pdf: "flood accessment.pdf"
        },
        {
            title: "Inline Hydro Turbine Research",
            type: "Turbine Research",
            description: "Evaluating impeller efficiency in in-line hydro turbine systems for pipeline energy recovery.",
            pdf: "inline.pdf"
        },
        {
            title: "RoDaLo (Robotic Data Logger)",
            type: "Automation & Monitoring",
            description: "Real-time 3D sand bed profiling using robotic data logging for hydraulic research.",
            pdf: "Rodalo.pdf"
        }
    ];
    
    ongoingProjects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'ongoing-project-card';
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <span class="project-type">${project.type}</span>
            <p>${project.description}</p>
        `;
        projectCard.addEventListener('click', () => window.open(project.pdf, '_blank'));
        ongoingContainer.appendChild(projectCard);
    });

    setTimeout(() => {
        document.querySelectorAll('.ongoing-project-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
}

// Load all projects
function loadAllProjects() {
    const projectsContainer = document.getElementById('projects-container');
    if (!projectsContainer) return;
    
    projectsContainer.innerHTML = '';
    
    const projects = [
        { title: "Hydrology and Watershed Modeling", description: "Advanced computational modeling of water cycles and watershed dynamics", pdf: "urban-water-sustainability.pdf" },
        { title: "River Engineering annd Morphodynamics", description: "Study of river behaviour,sediment transport and channel evolution", pdf: "climate-resilience-water-systems.pdf" },
        { title: "Hydraulic Structures and Sediment Transport", description: "Design and analysis of hydraulic infrastructures and sediment management", pdf: "advanced-water-treatment.pdf" },
        { title: "Hydraulic System Optimization", description: "Efficiency enhancement and optimization of hydropower generation systems", pdf: "hydrological-modeling-flood.pdf" },
        { title: "Irrigation and Water Supply Infrastructures", description: "Development of sustainable water distribution and irrigation systems.", pdf: "sustainable-irrigation.pdf" },
        { title: "Integrated Numerical+ Physical Hydraulic Modeling", description: "Combining computational and physical modeling for comprehensive analysis", pdf: "groundwater-management.pdf" },
        { title: "Research Training and Industry Collaborations", description: "Bridging academia and industry through collaborative reasearch programs .", pdf: "water-energy-nexus.pdf" },
        { title: "Msc and PhD Programs", description: "Graduate education in Water Resource and River Engineering.", pdf: "pollution-control-aquatic.pdf" }
    ];
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>`;
        projectCard.addEventListener('click', () => window.open(project.pdf, '_blank'));
        projectsContainer.appendChild(projectCard);
    });

    setTimeout(() => {
        document.querySelectorAll('.project-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.hash === '#projects') {
        setTimeout(() => {
            loadOngoingProjects();
            loadAllProjects();
        }, 500);
    }
});