BeneNest
BeneNest is a Scholarship Management System that empowers students to explore, apply, and track scholarships from around the world.  
Built with modern authentication, secure JWT integration, and dynamic content management.

Live Site:[https://benenest-91d83.web.app/](https://benenest-91d83.web.app/)

---

Features

User Authentication
- Sign up and log in using email/password or Google.  
- JWT token is issued upon login and stored in `localStorage` for secure access.  
- Logout clears token and session.

Scholarship Management 
- Browse all scholarships or filter them by category (Full Fund, Partial Fund, etc.).  
- View detailed information about each scholarship, including tuition, service charge, deadlines, and university details.  
- Responsive card layout with consistent design.

Add Scholarship (Private Dashboard)  
- Logged-in users can add scholarships with:  
  - Name, university details (logo, country, city, world rank), category, degree, tuition fees, service charge, and deadline.  
- Each scholarship stores the posting user's email.

My Applications & Reviews 
- Apply for scholarships through a secure Stripe payment flow.  
- Users can view, update, or cancel their own applications.  
- Leave reviews on scholarships, instantly reflected in the carousel.

Dynamic Categories 
- Categories are fetched dynamically from the backend and displayed on the homepage with responsive cards.

Stripe Payment Integration 
- Secure checkout session for application fees with real-time metadata and redirect on success.

Admin Features  
- Admin users can manage user roles and oversee scholarships and applications.

---

Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Tailwind CSS, DaisyUI |
| Routing | React Router |
| Authentication | Firebase |
| Backend | Node.js, Express.js |
| Database | MongoDB (Atlas) |
| Payment | Stripe |

---

NPM Packages Used

| Package | Purpose |
|---------|---------|
| react-router | Routing in frontend |
| react-toastify | Toast notifications |
| sweetalert2 | Beautiful alerts and confirmations |
| firebase | Authentication |
| daisyui | Tailwind components |
| tailwindcss | Styling |
| express | Backend framework |
| mongodb | Database |

---

Getting Started (Local Development)

Prerequisites
- Node.js & npm installed
- MongoDB Atlas URI
- Stripe API keys
- Firebase project for authentication

Steps
1. Clone the repository
   ```bash
   git clone 
   cd benenest
