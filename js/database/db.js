// Central Database Manager using localStorage
const DB = {
    // Helper to read a table
    read(table) {
        try {
            const data = localStorage.getItem(`db_${table}`);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error(`Error reading table ${table} from DB:`, e);
            return [];
        }
    },

    // Helper to write a table
    write(table, data) {
        try {
            localStorage.setItem(`db_${table}`, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error(`Error writing table ${table} to DB:`, e);
            return false;
        }
    },

    // Initialize Database with Seed Data
    init() {
        // Force reset books and orders once to apply new images/ path structure
        if (!localStorage.getItem('db_images_migrated_v2')) {
            localStorage.removeItem('db_books');
            localStorage.removeItem('db_orders');
            localStorage.setItem('db_images_migrated_v2', 'true');
        }

        // 1. Seed Users if empty
        if (this.read('users').length === 0) {
            const defaultUsers = [
                {
                    id: 'usr_1',
                    username: 'admin',
                    password: '123', // In mock fullstack, simple matching is fine
                    role: 'admin',
                    house: 'gryffindor',
                    fullName: 'Albus Dumbledore'
                },
                {
                    id: 'usr_2',
                    username: 'user',
                    password: '123',
                    role: 'user',
                    house: 'slytherin',
                    fullName: 'Harry Potter'
                }
            ];
            this.write('users', defaultUsers);
        }

        // 2. Seed Books if empty
        if (this.read('books').length === 0) {
            const defaultBooks = [
                { id: 'b_1', title: 'The Rising Sun', author: 'Arthur Miller', price: 1299, imgSrc: 'images/sun.jpg', genre: 'science', description: 'An illuminating overview of astronomical discoveries and solar power.' },
                { id: 'b_2', title: 'Into the Wild', author: 'Jon Krakauer', price: 1499, imgSrc: 'images/into.jpg', genre: 'fiction', description: 'The story of Christopher McCandless journey into the Alaskan wilderness.' },
                { id: 'b_3', title: 'Echoes of Silence', author: 'N. R. Walker', price: 950, imgSrc: 'images/echoes.jpg', genre: 'mystery', description: 'A suspenseful, quiet mystery unraveling in the deep mountain woods.' },
                { id: 'b_4', title: 'Dreamcatcher', author: 'Stephen King', price: 1125, imgSrc: 'images/dream.jpg', genre: 'fantasy', description: 'A chilling story of four childhood friends who encounter an alien force.' },
                { id: 'b_5', title: 'Mystic River', author: 'Dennis Lehane', price: 1345, imgSrc: 'images/river.jpg', genre: 'romance', description: 'A haunting romance and mystery that spans childhood friendships and tragedies.' },
                { id: 'b_6', title: 'The Gene Whisperer', author: 'Stuti Gupta', price: 1120, imgSrc: 'images/gene.jpg', genre: 'science', description: 'An alchemical dive into genetic code and advanced bio-magic.' },
                { id: 'b_7', title: 'Inside the Mind', author: 'Vikram Joshi', price: 1100, imgSrc: 'images/brian.jpg', genre: 'selfhelp', description: 'A deep psychological spellbook on human behavior and awareness.' },
                { id: 'b_8', title: 'Daring Greatly', author: 'Brené Brown', price: 1145, imgSrc: 'images/daring.jpg', genre: 'selfhelp', description: 'How the courage to be vulnerable transforms the way we live and lead.' },
                { id: 'b_9', title: 'Anne’s Diary', author: 'Anne Frank', price: 1085, imgSrc: 'images/anne.jpg', genre: 'biography', description: 'The poignant and unforgettable diary of a young girl hiding during WWII.' },
                { id: 'b_10', title: "Tell the Wolves I'm Home", author: 'Carol Rifka Brunt', price: 1150, imgSrc: 'images/brunt.jpg', genre: 'mystery', description: 'A heartrending mystery of love, loss, and family secrets.' },
                { id: 'b_11', title: 'The Café Chronicles', author: 'Niyati Bansal', price: 990, imgSrc: 'images/cafe.jpg', genre: 'romance', description: 'Charming short romance stories based around a cozy wizarding café.' },
                { id: 'b_12', title: 'Einstein: The Curious Mind', author: 'Walter Isaacson', price: 1190, imgSrc: 'images/einstein.jpg', genre: 'biography', description: 'An inspiring chronicle of the life of the master of physics.' },
                { id: 'b_13', title: 'Hooked: How to Build Habit-Forming Products', author: 'Nir Eyal', price: 1050, imgSrc: 'images/hooked.jpg', genre: 'selfhelp', description: 'A design guide for creating engaging products and spellbinding user habits.' },
                { id: 'b_14', title: 'Humankind: A Hopeful History', author: 'Rutger Bregman', price: 1125, imgSrc: 'images/humankind.jpg', genre: 'nonfiction', description: 'A revolutionary argument that humans are fundamentally decent and cooperative.' },
                { id: 'b_15', title: 'Kindred Souls', author: 'Octavia Butler', price: 1110, imgSrc: 'images/kindred.jpg', genre: 'fiction', description: 'A gripping time-travel fiction addressing ancestral connections.' },
                { id: 'b_16', title: 'Becoming Michelle', author: 'Michelle Obama', price: 1180, imgSrc: 'images/michele.jpg', genre: 'biography', description: 'An intimate, powerful memoir by the former First Lady of the United States.' },
                { id: 'b_17', title: 'Mandela: Long Walk to Freedom', author: 'Nelson Mandela', price: 1165, imgSrc: 'images/nelson.jpg', genre: 'biography', description: 'The autobiography of one of the greatest moral and political leaders of our time.' },
                { id: 'b_18', title: 'Of Mice and Men', author: 'John Steinbeck', price: 980, imgSrc: 'images/of.jpg', genre: 'fiction', description: 'An emotional classic following two migrant workers during the Great Depression.' },
                { id: 'b_19', title: 'The Power of Now', author: 'Eckhart Tolle', price: 1020, imgSrc: 'images/power.jpg', genre: 'selfhelp', description: 'A guide to spiritual enlightenment through living in the present moment.' },
                { id: 'b_20', title: 'Think and Grow Rich', author: 'Napoleon Hill', price: 1045, imgSrc: 'images/hill.jpg', genre: 'selfhelp', description: 'The landmark self-help text on wealth creation and mindset mapping.' },
                { id: 'b_21', title: 'Moonlight Tales', author: 'Terry Pratchett', price: 1070, imgSrc: 'images/moonlight.jpg', genre: 'romance', description: 'A collection of stories highlighting love under the magical moonlight.' },
                { id: 'b_22', title: 'Mary: The Untold Story', author: 'Mary Shelley', price: 1000, imgSrc: 'images/mary.jpg', genre: 'biography', description: 'The biography of the woman who wrote Frankenstein and pioneered sci-fi.' },
                { id: 'b_23', title: 'Atomic Habits', author: 'James Clear', price: 1170, imgSrc: 'images/atomic.jpg', genre: 'selfhelp', description: 'An easy and proven way to build good habits and break bad ones.' },
                { id: 'b_24', title: 'The Binding', author: 'Bridget Collins', price: 1095, imgSrc: 'images/binding.jpg', genre: 'fantasy', description: 'A beautiful dark fantasy where memories can be bound in books.' },
                { id: 'b_25', title: 'In the Fantasies', author: 'J.K. Rowling', price: 1486, imgSrc: 'images/dream.jpg', genre: 'fantasy', description: 'A whimsical dive into spellcraft and magical creatures.' },
                { id: 'b_26', title: 'hurranice', author: 'Stephen King', price: 1647, imgSrc: 'images/fiction.jpg', genre: 'fiction', description: 'A fast-paced tale of suspense, speed, and mystery.' },
                { id: 'b_27', title: 'Love Eternity', author: 'Nicholas Sparks', price: 1985, imgSrc: 'images/love.jpg', genre: 'romance', description: 'An emotional story of love that transcends lifetimes.' },
                { id: 'b_28', title: 'Immortal Binding', author: 'Gena Showalter', price: 1555, imgSrc: 'images/immortal.jpg', genre: 'fantasy', description: 'A gritty, romantic fantasy about ancient bindings and portals.' }
            ];
            this.write('books', defaultBooks);
        }

        // 3. Seed Orders if empty
        if (this.read('orders').length === 0) {
            const defaultOrders = [
                {
                    id: 'ord_1',
                    userId: 'usr_2',
                    username: 'user',
                    items: [
                        { title: 'The Midnight Library', price: 1000, imgSrc: 'images/midnight.jpg', author: 'Matt Haig' }
                    ],
                    paymentMethod: 'Credit Card',
                    total: 1000,
                    status: 'Delivered',
                    date: '20 March 2025',
                    orderId: '#BK234567',
                    deliveryStatus: 'Delivered on 24 March 2025'
                },
                {
                    id: 'ord_2',
                    userId: 'usr_2',
                    username: 'user',
                    items: [
                        { title: 'The Silent Patient', price: 1200, imgSrc: 'images/slient.jpg', author: 'Alex Michaelides' }
                    ],
                    paymentMethod: 'UPI',
                    total: 1200,
                    status: 'Out for Delivery',
                    date: '5 April 2025',
                    orderId: '#BK239891',
                    deliveryStatus: 'Out for Delivery'
                }
            ];
            this.write('orders', defaultOrders);
        }
    },

    // Basic CRUD Operations
    find(table, filterFn) {
        const records = this.read(table);
        return filterFn ? records.filter(filterFn) : records;
    },

    findOne(table, filterFn) {
        const records = this.read(table);
        return records.find(filterFn);
    },

    insert(table, record) {
        const records = this.read(table);
        const newRecord = {
            id: `${table.substring(0, 3)}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            ...record
        };
        records.push(newRecord);
        this.write(table, records);
        return newRecord;
    },

    update(table, id, updatedData) {
        const records = this.read(table);
        const idx = records.findIndex(r => r.id === id);
        if (idx !== -1) {
            records[idx] = { ...records[idx], ...updatedData };
            this.write(table, records);
            return records[idx];
        }
        return null;
    },

    delete(table, id) {
        let records = this.read(table);
        const initialLength = records.length;
        records = records.filter(r => r.id !== id);
        this.write(table, records);
        return records.length < initialLength;
    }
};

// Initialize DB on script load
DB.init();
window.DB = DB; // expose globally to all scripts
