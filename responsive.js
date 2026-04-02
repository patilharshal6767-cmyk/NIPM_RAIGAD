document.addEventListener("DOMContentLoaded", () => {
    // 1. Check if hamburger already exists
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    if (!document.querySelector('.menu-toggle')) {
        // Create styled toggle button dynamically
        const toggleBtn = document.createElement('div');
        toggleBtn.className = 'menu-toggle';
        toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        
        // We insert it at the beginning of the navbar
        navbar.insertBefore(toggleBtn, navbar.firstChild);

        // 2. Toggle menu logic
        const navUl = navbar.querySelector('ul');
        if (navUl) {
            toggleBtn.addEventListener('click', () => {
                navUl.classList.toggle('active');
                // Toggle icon between bars and times
                if(navUl.classList.contains('active')) {
                     toggleBtn.innerHTML = '<i class="fa-solid fa-times"></i>';
                } else {
                     toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
                }
            });
        }
    }

    // 3. Dropdown mobile logic
    const dropdowns = navbar.querySelectorAll('li > ul.dropdown');
    dropdowns.forEach(dropdown => {
        const parentLi = dropdown.parentElement;
        parentLi.classList.add('has-dropdown');
        const link = parentLi.querySelector('a');
        
        // On mobile, clicking the parent link should toggle the dropdown
        if (link) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    parentLi.classList.toggle('open');
                }
            });
        }
    });
});
