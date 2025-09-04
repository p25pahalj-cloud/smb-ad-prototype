// DOM elements
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const contactForm = document.querySelector('.contact-form');
const featureButtons = document.querySelectorAll('.feature-card .btn');

// Navigation functionality
function switchSection(sectionId) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update navigation buttons
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === sectionId) {
            btn.classList.add('active');
        }
    });
}

// Add click event listeners to navigation buttons
navButtons.forEach(button => {
    button.addEventListener('click', () => {
        const sectionId = button.dataset.section;
        switchSection(sectionId);
    });
});

// Form submission handling
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        
        // Reset form
        this.reset();
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Feature card button interactions
featureButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const card = this.closest('.feature-card');
        const featureTitle = card.querySelector('h3').textContent;
        
        showNotification(`You clicked on ${featureTitle}! This feature is coming soon.`, 'info');
    });
});

// Smooth scrolling for anchor links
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

// Add some interactive animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const finalValue = stat.textContent;
                const numericValue = parseInt(finalValue);
                
                if (!isNaN(numericValue)) {
                    animateNumber(stat, 0, numericValue, 2000);
                }
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
});

// Number animation function
function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        element.textContent = current + (element.textContent.includes('+') ? '+' : '');
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Escape key to close notifications
    if (e.key === 'Escape') {
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.remove();
        }
    }
    
    // Number keys for navigation (1 = Home, 2 = About, 3 = Contact)
    if (e.key >= '1' && e.key <= '3') {
        const sections = ['home', 'about', 'contact'];
        const sectionIndex = parseInt(e.key) - 1;
        if (sections[sectionIndex]) {
            switchSection(sections[sectionIndex]);
        }
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Utility functions
const WebApp = {
    // Get current section
    getCurrentSection: function() {
        const activeSection = document.querySelector('.section.active');
        return activeSection ? activeSection.id : 'home';
    },
    
    // Navigate to section
    navigateTo: function(sectionId) {
        switchSection(sectionId);
    },
    
    // Show notification
    showNotification: function(message, type) {
        showNotification(message, type);
    },
    
    // Validate form
    validateForm: function(formElement) {
        const inputs = formElement.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
            } else {
                input.style.borderColor = '#d1d5db';
            }
        });
        
        return isValid;
    }
};

// Multi-Step Form Functionality
let currentStep = 1;
let formData = {
    url: '',
    goal: '',
    budget: ''
};

// Function to show a specific step
function showStep(stepNumber) {
    // Hide all form steps
    const allSteps = document.querySelectorAll('.form-step');
    allSteps.forEach(step => {
        step.classList.remove('active');
    });
    
    // Show the target step
    const targetStep = document.getElementById(`step-${stepNumber}-${getStepName(stepNumber)}`);
    if (targetStep) {
        targetStep.classList.add('active');
        currentStep = stepNumber;
    }
}

// Helper function to get step name
function getStepName(stepNumber) {
    const stepNames = {
        1: 'url',
        2: 'loading',
        3: 'goals',
        4: 'ad-review',
        5: 'budget',
        6: 'confirmation'
    };
    return stepNames[stepNumber] || '';
}

// Initialize form on page load
document.addEventListener('DOMContentLoaded', function() {
    // Show only the first step initially
    showStep(1);
    
    // Add event listeners for form interactions
    setupFormEventListeners();
});

// Setup all form event listeners
function setupFormEventListeners() {
    // Analyze button click
    const analyzeBtn = document.getElementById('analyze-btn');
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', handleAnalyzeClick);
    }
    
    // Goal card clicks
    const goalCards = document.querySelectorAll('.goal-card');
    goalCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all goal cards
            goalCards.forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked card
            this.classList.add('selected');
            
            // Store the selected goal
            formData.goal = this.dataset.goal;
            
            // Show next step after a short delay
            setTimeout(() => {
                showStep(4);
            }, 500);
        });
    });
    
    // Next button in ad review
    const nextAdBtn = document.getElementById('next-ad-btn');
    if (nextAdBtn) {
        nextAdBtn.addEventListener('click', function() {
            showStep(5);
        });
    }
    
    // Budget card clicks
    const budgetCards = document.querySelectorAll('.budget-card');
    budgetCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all budget cards
            budgetCards.forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked card
            this.classList.add('selected');
            
            // Store the selected budget
            formData.budget = this.dataset.budget;
            
            // Show confirmation step after a short delay
            setTimeout(() => {
                showStep(6);
                updateConfirmationSummary();
            }, 500);
        });
    });
    
    // Dashboard button
    const dashboardBtn = document.getElementById('dashboard-btn');
    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', function() {
            // Reset form and go back to first step
            resetForm();
            showStep(1);
        });
    }
}

// Handle analyze button click
function handleAnalyzeClick() {
    const urlInput = document.getElementById('website-url');
    const url = urlInput.value.trim();
    
    // Basic URL validation
    if (!url) {
        showNotification('Please enter a valid website URL.', 'error');
        return;
    }
    
    if (!isValidUrl(url)) {
        showNotification('Please enter a valid URL starting with http:// or https://', 'error');
        return;
    }
    
    // Store the URL
    formData.url = url;
    
    // Show loading step
    showStep(2);
    
    // Simulate AI analysis with setTimeout
    setTimeout(() => {
        // Simulate AI analysis by updating ad content
        simulateAIAnalysis(url);
        
        // Show goal selection step
        showStep(3);
    }, 3000);
}

// URL validation function
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Simulate AI analysis by updating ad content
function simulateAIAnalysis(url) {
    // Extract domain name from URL
    const domain = new URL(url).hostname.replace('www.', '');
    
    // Simulate different business types based on domain
    let businessType = 'business';
    let adContent = {
        image: 'https://via.placeholder.com/300x200/4a90e2/ffffff?text=Ad+Image',
        headline: `${domain} - Special Offer!`,
        text: 'Discover amazing products and services. Visit us today for exclusive deals and exceptional customer service.',
        cta: 'Learn More'
    };
    
    // Simulate different business types
    if (domain.includes('coffee') || domain.includes('cafe') || domain.includes('brew')) {
        businessType = 'coffee';
        adContent = {
            image: 'https://via.placeholder.com/300x200/8B4513/ffffff?text=Coffee+Shop',
            headline: `${domain} - Fresh Coffee Daily!`,
            text: 'Start your day with our premium coffee and freshly baked pastries. Cozy atmosphere, friendly service, and the best coffee in town.',
            cta: 'Order Now'
        };
    } else if (domain.includes('restaurant') || domain.includes('food') || domain.includes('dining')) {
        businessType = 'restaurant';
        adContent = {
            image: 'https://via.placeholder.com/300x200/FF6B35/ffffff?text=Restaurant',
            headline: `${domain} - Delicious Food Awaits!`,
            text: 'Experience culinary excellence with our chef-inspired dishes. Fresh ingredients, warm atmosphere, and unforgettable dining experience.',
            cta: 'Reserve Table'
        };
    } else if (domain.includes('fitness') || domain.includes('gym') || domain.includes('workout')) {
        businessType = 'fitness';
        adContent = {
            image: 'https://via.placeholder.com/300x200/2E8B57/ffffff?text=Fitness+Center',
            headline: `${domain} - Transform Your Life!`,
            text: 'Achieve your fitness goals with our state-of-the-art equipment and expert trainers. Join our community and start your transformation today.',
            cta: 'Join Now'
        };
    } else if (domain.includes('shop') || domain.includes('store') || domain.includes('retail')) {
        businessType = 'retail';
        adContent = {
            image: 'https://via.placeholder.com/300x200/9370DB/ffffff?text=Retail+Store',
            headline: `${domain} - Amazing Deals!`,
            text: 'Find the best products at unbeatable prices. Quality merchandise, excellent customer service, and convenient shopping experience.',
            cta: 'Shop Now'
        };
    }
    
    // Update ad preview content
    updateAdPreview(adContent, domain);
}

// Update ad preview with new content
function updateAdPreview(content, domain) {
    const adImage = document.querySelector('.ad-image img');
    const adHeadline = document.querySelector('.ad-headline');
    const adText = document.querySelector('.ad-text');
    const adUrl = document.querySelector('.ad-url');
    const adCta = document.querySelector('.ad-cta');
    
    if (adImage) adImage.src = content.image;
    if (adHeadline) adHeadline.textContent = content.headline;
    if (adText) adText.textContent = content.text;
    if (adUrl) adUrl.textContent = domain;
    if (adCta) adCta.textContent = content.cta;
}

// Update confirmation summary
function updateConfirmationSummary() {
    const summaryUrl = document.getElementById('summary-url');
    const summaryGoal = document.getElementById('summary-goal');
    const summaryBudget = document.getElementById('summary-budget');
    
    if (summaryUrl) {
        const domain = new URL(formData.url).hostname.replace('www.', '');
        summaryUrl.textContent = domain;
    }
    
    if (summaryGoal) {
        const goalLabels = {
            'website-visits': 'Website Visits',
            'phone-calls': 'Phone Calls',
            'store-visits': 'Store Visits'
        };
        summaryGoal.textContent = goalLabels[formData.goal] || 'Website Visits';
    }
    
    if (summaryBudget) {
        summaryBudget.textContent = `$${formData.budget}/day`;
    }
}

// Reset form to initial state
function resetForm() {
    // Reset form data
    formData = {
        url: '',
        goal: '',
        budget: ''
    };
    
    // Reset form elements
    const urlInput = document.getElementById('website-url');
    if (urlInput) urlInput.value = '';
    
    // Remove selected classes
    const goalCards = document.querySelectorAll('.goal-card');
    const budgetCards = document.querySelectorAll('.budget-card');
    
    goalCards.forEach(card => card.classList.remove('selected'));
    budgetCards.forEach(card => card.classList.remove('selected'));
    
    // Reset ad preview to default
    const defaultAdContent = {
        image: 'https://via.placeholder.com/300x200/4a90e2/ffffff?text=Ad+Image',
        headline: 'Your Business Name - Special Offer!',
        text: 'Discover amazing products and services. Visit us today for exclusive deals and exceptional customer service.',
        cta: 'Call Now'
    };
    
    updateAdPreview(defaultAdContent, 'example.com');
}

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WebApp };
}
