document.addEventListener('DOMContentLoaded', () => {
    const spotlight = document.getElementById('spotlight');
    const fireLayer = document.getElementById('fireLayer');
    
    let radius = 300;
    
    // Manage responsive sizes
    function updateRadius() {
        if (window.innerWidth > 1024) radius = 300;
        else if (window.innerWidth > 768) radius = 220;
        else radius = 150;
        
        spotlight.style.width = `${radius * 2}px`;
        spotlight.style.height = `${radius * 2}px`;
    }
    
    window.addEventListener('resize', updateRadius);
    updateRadius();

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let isMoving = false;

    // Use requestAnimationFrame for the absolute smoothest frame delivery
    function updatePositions() {
        const wrapperX = targetX - radius;
        const wrapperY = targetY - radius;
        
        // Translate the mask wrapper to the cursor
        spotlight.style.transform = `translate3d(${wrapperX}px, ${wrapperY}px, 0)`;
        
        // Translate the background IN REVERSE so it stays perfectly locked to the screen
        // This is the secret to 0-lag mask reveals using hardware acceleration
        fireLayer.style.transform = `translate3d(${-wrapperX}px, ${-wrapperY}px, 0)`;
        
        isMoving = false;
    }
    
    // Initial position
    updatePositions();

    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!isMoving) {
            isMoving = true;
            requestAnimationFrame(updatePositions);
        }
    });

    document.addEventListener('touchmove', (e) => {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
        if (!isMoving) {
            isMoving = true;
            requestAnimationFrame(updatePositions);
        }
    }, { passive: true });
});
