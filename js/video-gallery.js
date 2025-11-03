// Video Gallery JavaScript
class VideoGallery {
    constructor() {
        this.modal = null;
        this.currentVideo = null;
        this.init();
    }

    init() {
        this.createModal();
        this.bindEvents();
        this.setupVideoCards();
    }

    createModal() {
        // Create modal HTML
        const modalHTML = `
            <div class="video-modal" id="videoModal">
                <div class="video-modal-content">
                    <button class="video-modal-close" id="videoModalClose">&times;</button>
                    <video id="modalVideo" controls>
                        <source src="" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        `;
        
        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.modal = document.getElementById('videoModal');
        this.modalVideo = document.getElementById('modalVideo');
    }

    bindEvents() {
        // Close modal events
        const closeBtn = document.getElementById('videoModalClose');
        closeBtn.addEventListener('click', () => this.closeModal());
        
        // Close modal when clicking outside
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }

    setupVideoCards() {
        const playButtons = document.querySelectorAll('.play-button');
        const videoCards = document.querySelectorAll('.video-card');
        
        playButtons.forEach((button, index) => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const videoCard = button.closest('.video-card');
                const videoSrc = videoCard.dataset.videoSrc;
                this.openModal(videoSrc);
            });
        });

        // Also allow clicking on video container to play
        videoCards.forEach((card) => {
            const videoContainer = card.querySelector('.video-container');
            videoContainer.addEventListener('click', () => {
                const videoSrc = card.dataset.videoSrc;
                this.openModal(videoSrc);
            });
        });
    }

    openModal(videoSrc) {
        this.modalVideo.src = videoSrc;
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Play video after a short delay to ensure it's loaded
        setTimeout(() => {
            this.modalVideo.play().catch(e => {
                console.log('Video autoplay prevented:', e);
            });
        }, 100);
    }

    closeModal() {
        this.modal.classList.remove('active');
        this.modalVideo.pause();
        this.modalVideo.src = '';
        document.body.style.overflow = '';
    }
}

// Video hover effects
class VideoHoverEffects {
    constructor() {
        this.init();
    }

    init() {
        const videoCards = document.querySelectorAll('.video-card');
        
        videoCards.forEach(card => {
            const video = card.querySelector('.video-player');
            
            card.addEventListener('mouseenter', () => {
                if (video && video.paused) {
                    video.play().catch(e => {
                        console.log('Video hover play prevented:', e);
                    });
                }
            });
            
            card.addEventListener('mouseleave', () => {
                if (video && !video.paused) {
                    video.pause();
                    video.currentTime = 0;
                }
            });
        });
    }
}

// Intersection Observer for animations
class VideoGalleryAnimations {
    constructor() {
        this.init();
    }

    init() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);

        // Observe video cards
        const videoCards = document.querySelectorAll('.video-card');
        videoCards.forEach(card => {
            card.style.animationPlayState = 'paused';
            observer.observe(card);
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new VideoGallery();
    new VideoHoverEffects();
    new VideoGalleryAnimations();
});

// Handle video loading errors
document.addEventListener('DOMContentLoaded', () => {
    const videos = document.querySelectorAll('.video-player');
    
    videos.forEach(video => {
        video.addEventListener('error', (e) => {
            console.log('Video loading error:', e);
            // Hide play button if video fails to load
            const playButton = video.closest('.video-card').querySelector('.play-button');
            if (playButton) {
                playButton.style.display = 'none';
            }
        });
        
        video.addEventListener('loadeddata', () => {
            // Video loaded successfully
            video.closest('.video-card').classList.add('video-loaded');
        });
    });
});

// Utility function to format video duration
function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Export for potential external use
window.VideoGallery = VideoGallery;
