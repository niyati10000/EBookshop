# The Book Nook: Enchanted Hogwarts-Themed Bookstore

![Status](https://img.shields.io/badge/Status-Active-success) ![Language](https://img.shields.io/badge/Language-JavaScript_ES6-yellow) ![Architecture](https://img.shields.io/badge/Architecture-Client--Side_ORM-blue) ![Theme](https://img.shields.io/badge/Theme-Hogwarts--Fantasy-red)

**The Book Nook** is an enchanted client-side web application designed to simulate an interactive Hogwarts-themed online bookstore. It features dynamic Hogwarts House customization (Gryffindor, Slytherin, Ravenclaw, Hufflepuff) that changes the color themes, customized cursor physics (Golden Snitch / Spotlight), a local database simulator utilizing `localStorage`, secure authentication routing, and e-commerce checkout tracking.

---

## hosted link:

https://niyati10000.github.io/EBookshop/

## 1. Key Features

* **Hogwarts House Theme Integration:** Dynamically aligns colors, icons, and styling based on the active user's Hogwarts house.
* **Physics-Trailing Golden Snitch Cursor:** Renders an animated SVG Golden Snitch with flapping wings that trails the mouse cursor smoothly.
* **Spotlight Mystery Room:** Disables the Snitch cursor inside the Mystery genre section to provide a flashlight-only navigation experience.
* **Dual Portals (Admin & User):**
  * **Ministry Control (Admin):** Dedicated CRUD dashboard to add, update, and remove books in inventory.
  * **Wizard Library (User):** Register, sign in, manage wishlists (with custom cover image binding), check out, and read/download PDF literature online.
* **Real-time Delivery Tracker:** Tracks and visualizes checkout orders through chronological delivery stages (Packaged -> Shipped -> Out for Delivery -> Arrived).

---

## 2. Problem Statement & Business Case

Standard online bookstores are often generic, lacking engagement and thematic storytelling for book communities. Furthermore, many students and developers studying web technologies require clear, client-side reference implementations that handle complex tasks (like authentication checks, session tracking, dynamic rendering, and local database CRUD operations) without relying on backend hosting overheads.

**The Book Nook** addresses this by providing an engaging, high-contrast Hogwarts-themed bookstore. By wrapping logic around an offline-first client-side database service, it demonstrates a complete full-stack workflow (login checks, role authorizations, shopping carts, inventory manipulation) in a lightweight static website that can be hosted instantly for free.

---

## 3. Software Requirements Specification (SRS)

This system is architected to adhere to functional capabilities and visual constraints of standard client-side frameworks.

### A. Functional Requirements
* **Wizard Identity Management:** Registration and session routing with custom Hogwarts House profile selections.
* **Dynamic Catalog Inventory:** Dynamic query loops rendering books based on selected genre, title search queries, or price filters.
* **Wishlist & Custom Covers:** Storage of user favorites with an upload utility linking external URLs to book titles.
* **E-Commerce Checkout & Delivery Tracker:** Cart validation, payment portal mock processing, and order state transition visualization.
* **Integrated Reading Vault:** Modular frame integration allowing users to download or read PDF files in-browser.

### B. Non-Functional Requirements (NFRs)
* **Local Persistent State (Offline-First):** Utilizes `localStorage` for database state, ensuring user profiles, catalogs, wishlists, and order histories persist across page refreshes.
* **Path-Independence:** Organized folder structures (`images/`, `js/`, `pages/`, `pdfs/`) with dynamic path-level checks in JS services to ensure pages run seamlessly in sub-directories.
* **Theme Adaptability:** Dynamic CSS variables injected on-the-fly to customize HSL/HEX coloring depending on selected user properties.

### C. Stakeholder Impact Analysis
* **Ministry Admins (Operators):** Access a dashboard allowing fast inventory updates without code redeployments.
* **Wizards (Users):** Explore a cozy visual interface with personalized themes, customized search capabilities, and direct access to digital library archives.

---

## 4. System Design & Architecture

### A. Structural Modeling (The Skeleton)
* **Database Entity Layout**: Tracks tables for `users` (username, password, role, house, fullName), `books` (id, title, author, price, imgSrc, genre, description), and `orders` (id, userId, username, items, paymentMethod, total, status, date, orderId, deliveryStatus).
* **Relative Directory Tree**: The project is organized to isolate assets, services, and views:
  * Root: Entry point (`index.html`) and base variables (`style.css`).
  * `images/`: High-resolution graphics and category assets.
  * `js/`: Central database ORM (`db.js`) and services (`authService.js`).
  * `pages/`: Custom HTML views and genre templates.
  * `pdfs/`: Downloadable documents.

### B. Behavioral Modeling (The Logic)
* **Theme Transition Loop**: Watches session variables, builds dynamic house stylesheets on DOM load, and appends the physics SVG cursor script.
* **Authentication Safeguard**: Middleware functions (`protectRoute()` and `protectAdminRoute()`) check permissions before rendering files in the `pages/` directory.

---

## 5. Technical Implementation

The application uses standard vanilla technologies to deliver a modern, offline-first user experience.

### Technology Stack
* **Language:** JavaScript ES6+ (Module level routing, DOM querying, event mapping)
* **Database ORM:** LocalStorage-based Database Manager (`js/database/db.js`)
* **Styling:** CSS3 variables and dynamic stylesheet generation
* **PDF Engine:** Native HTML `iframe` integration

### Repository Structure
| File/Directory | Description |
| :--- | :--- |
| `index.html` | Homepage featuring animated books, categories, search, and dynamic house themes. |
| `style.css` | Global styling, house palette base variables, and custom cursor animations. |
| `/js` | Folder containing client-side databases and services. |
| ├── `database/db.js` | Central database manager carrying default seed books, users, and CRUD utilities. |
| └── `services/authService.js` | Authentication helper checking passwords, roles, and handling dynamic redirects. |
| `/pages` | Sub-directory containing application templates. |
| ├── `login.html` / `signup.html` | Entry forms for users to sign up, select houses, and log in. |
| ├── `shop.html` | Primary storefront displaying all books in inventory. |
| ├── `admin.html` | Ministry portal for creating, updating, and removing inventory items. |
| ├── `wishlist.html` | Personal wizard list supporting custom cover image updates. |
| ├── `Mylibrary.html` | Vault showing available PDFs for offline download or online reading. |
| ├── `purchased.html` | Interactive tracking grid showing shipping and delivery timelines. |
| └── `checkout.html` | Payment checkout and address collection form. |
| `/images` | Folder containing all covers, design headers, and logos. |
| `/pdfs` | Folder containing downloadable catalog files. |

---

## 6. Installation & Setup

Follow these instructions to run the system locally.

### Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/niyati10000/EBookshop.git
   cd EBookshop
   ```

2. **Run the Application**
   You can open `index.html` directly in your browser or start a local server using Python:
   ```bash
   python -m http.server 3000
   ```

3. **Access endpoints**
   * **Storefront Dashboard:** `http://localhost:3000/`
   * **Wizard Login:** `http://localhost:3000/pages/login.html`
   * **Library Vault:** `http://localhost:3000/pages/Mylibrary.html`
   * **Ministry Control:** `http://localhost:3000/pages/admin.html`
   * **Wishlist Manager:** `http://localhost:3000/pages/wishlist.html`

---
