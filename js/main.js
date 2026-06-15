


document.addEventListener('DOMContentLoaded', () => {
    
    const loginForm = document.querySelector('#login-form'); 
    const usernameInput = document.querySelector('#username');
    const passwordInput = document.querySelector('#password');
    
    
    const errorModal = document.querySelector('#error-modal'); 
    const closeModalBtn = document.querySelector('#close-modal-btn'); 
    
   
    const sidebar = document.querySelector('#sidebar'); 
    const sidebarToggleBtn = document.querySelector('#sidebar-toggle-btn'); 
    const navLinks = document.querySelectorAll('.nav-link'); 

    
    const MOCK_CREDENTIALS = {
        username: 'admin@mobiwash.com',
        password: 'Cr7!97776yh'
    };

  

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
           
            event.preventDefault();

            
            const enteredUsername = usernameInput.value.trim();
            const enteredPassword = passwordInput.value.trim();

            
            if (enteredUsername === MOCK_CREDENTIALS.username && enteredPassword === MOCK_CREDENTIALS.password) {
                handleLoginSuccess();
            } else {
                handleLoginFailure();
            }
        });
    }

   
    function handleLoginSuccess() {
        
        if (passwordInput) passwordInput.value = '';
        
        
        window.location.href = 'index.html';
    }

   
    function handleLoginFailure() {
        
        showModal();
        
        
        if (passwordInput) {
            passwordInput.value = '';
            passwordInput.focus();
        }
    }


   
    function showModal() {
        if (errorModal) {
           
            errorModal.style.display = 'flex'; 
            errorModal.setAttribute('aria-hidden', 'false');
        }
    }

  
    function hideModal() {
        if (errorModal) {
            errorModal.style.display = 'none';
            errorModal.setAttribute('aria-hidden', 'true');
        }
    }

    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', hideModal);
    }


    window.addEventListener('click', (event) => {
        if (event.target === errorModal) {
            hideModal();
        }
    });


    if (sidebarToggleBtn && sidebar) {
        sidebarToggleBtn.addEventListener('click', () => {
           
            const isClosed = sidebar.style.width === '50px' || sidebar.style.width === '';

            if (isClosed) {
                
                sidebar.style.width = '272px';
                sidebarToggleBtn.style.transform = 'rotate(90deg)';
                
                
                navLinks.forEach(link => {
                    link.style.opacity = '1';
                    link.style.visibility = 'visible';
                    link.style.transition = 'opacity 0.3s ease-in-out';
                });
            } else {
                
                sidebar.style.width = '50px';
                sidebarToggleBtn.style.transform = 'rotate(0deg)';
                
                
                navLinks.forEach(link => {
                    link.style.opacity = '0';
                    link.style.visibility = 'hidden';
                    link.style.transition = 'opacity 0.2s ease-in-out, visibility 0.2s';
                });
            }
        });
    }
});
