import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { auth, googleProvider } from "./firebase.js";
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => { 
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try { 
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log('Usuario logueado:', userCredential.user);

            const loginModal = document.querySelector('#loginModal');
            const modal = bootstrap.Modal.getInstance(loginModal);
            modal.hide();

            alert('¡Inicio de sesión exitoso!');

        } catch (error) {
            console.log(error.code);
            console.log(error.message);
            
            if (error.code === 'auth/user-not-found') {
                alert('No existe una cuenta con este email');
            } else if (error.code === 'auth/wrong-password') {
                alert('Contraseña incorrecta');
            } else if (error.code === 'auth/invalid-email') {
                alert('El email no es válido');
            } else if (error.code === 'auth/too-many-requests') {
                alert('Demasiados intentos fallidos. Intenta más tarde');
            } else {
                alert('Error al iniciar sesión: ' + error.message);
            }
        }
    });
}

// registro con email y contraseña
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => { 
        e.preventDefault();
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;

        try { 
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            console.log('Usuario registrado:', userCredential.user);

            const registerModal = document.querySelector('#registerModal');
            const modal = bootstrap.Modal.getInstance(registerModal);
            modal.hide();

            alert('¡Registro exitoso!');

        } catch (error) {
            console.log(error.code);
            console.log(error.message);
            
            if (error.code === 'auth/email-already-in-use') {
                alert('El email ya está en uso');
            } else if (error.code === 'auth/invalid-email') {
                alert('El email no es válido');
            } else if (error.code === 'auth/weak-password') {
                alert('La contraseña es muy débil');
            } else {
                alert('Error al registrarse: ' + error.message);
            }
        }
    });
}

// login con Google
const signInWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        console.log('Usuario autenticado con Google:', result.user);
        
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            const modalInstance = bootstrap.Modal.getInstance(modal);
            if (modalInstance) {
                modalInstance.hide();
            }
        });
        
        alert('¡Inicio de sesión con Google exitoso!');
        return result;
    } catch (error) {
        console.error('Error en autenticación con Google:', error);
        
        if (error.code === 'auth/popup-closed-by-user') {
            alert('El popup fue cerrado. Intenta nuevamente.');
        } else if (error.code === 'auth/popup-blocked') {
            alert('El popup fue bloqueado. Permite popups para este sitio.');
        } else {
            alert('Error al iniciar sesión con Google: ' + error.message);
        }
    }
};


// botones de OAuth 
document.addEventListener('DOMContentLoaded', () => {
    const googleLoginBtn = document.getElementById('google-login-btn');
    const googleRegisterBtn = document.getElementById('google-register-btn');

    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', signInWithGoogle);
    }
    if (googleRegisterBtn) {
        googleRegisterBtn.addEventListener('click', signInWithGoogle);
    }
});
