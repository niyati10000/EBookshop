// Authentication Service
const AuthService = {
    // Register a new user
    signup(username, fullName, password, role, house) {
        if (!window.DB) {
            console.error("Database not initialized");
            return { success: false, message: "System error. Please try again." };
        }
        
        // Check if user already exists
        const exists = window.DB.findOne('users', u => u.username.toLowerCase() === username.toLowerCase());
        if (exists) {
            return { success: false, message: "Wizard already registered with this name!" };
        }

        const newUser = {
            username,
            fullName,
            password, // Plain text is fine for mock fullstack simulation
            role: role || 'user',
            house: house || 'gryffindor'
        };

        const created = window.DB.insert('users', newUser);
        return { success: true, user: created };
    },

    // Log in a user
    login(username, password) {
        if (!window.DB) {
            console.error("Database not initialized");
            return { success: false, message: "System error" };
        }

        const user = window.DB.findOne('users', u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
        if (!user) {
            return { success: false, message: "Invalid Wizard credentials!" };
        }

        // Set session
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, user };
    },

    // Log out
    logout() {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('checkoutItem');
        localStorage.removeItem('wishlist');
        const inPages = window.location.pathname.includes('/pages/');
        window.location.href = inPages ? 'login.html' : 'pages/login.html';
    },

    // Get currently logged-in user
    getCurrentUser() {
        try {
            const userStr = localStorage.getItem('currentUser');
            return userStr ? JSON.parse(userStr) : null;
        } catch (e) {
            console.error("Error reading session user:", e);
            return null;
        }
    },

    // Check if user is logged in, redirect if not
    protectRoute() {
        const user = this.getCurrentUser();
        if (!user) {
            const inPages = window.location.pathname.includes('/pages/');
            window.location.href = inPages ? 'login.html' : 'pages/login.html';
        }
    },

    // Check if user is admin, redirect if not
    protectAdminRoute() {
        const user = this.getCurrentUser();
        if (!user || user.role !== 'admin') {
            const inPages = window.location.pathname.includes('/pages/');
            window.location.href = inPages ? '../index.html' : 'index.html';
        }
    }
};

window.AuthService = AuthService;
