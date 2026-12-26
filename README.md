# 🏡 Wanderlust – Full-Stack Accommodation Booking Platform

Wanderlust is a full-stack accommodation listing and booking web application inspired by modern vacation rental platforms. It allows users to explore properties, search for destinations, create listings, save favourite stays, and manage their bookings through a responsive and user-friendly interface.

🔗 Live Demo: https://wanderlust-fullstack-9og1.onrender.com/listings

💻 GitHub Repository: https://github.com/sumanmaity-ux/wanderlust-fullstack.git

---

✨ Features

🔐 User Authentication
- User registration, login, and logout.
- Secure authentication and session management.
- Protected routes for authenticated users.

🏠 Property Listings
- Create, view, edit, and delete property listings.
- Upload and manage property images using Cloudinary.
- Add property descriptions, prices, locations, and categories.

🔍 Search and Filters
- Search properties by title, location, and country.
- Filter listings by category.
- Filter properties using a minimum and maximum price range.

❤️ Wishlist
- Add properties to your wishlist.
- Remove saved properties whenever you want.
- View all your favourite listings in one place.

📅 Booking Management
- Book properties by selecting check-in and check-out dates.
- Select the number of guests.
- Automatically calculate the total booking price.
- Validate booking dates and property availability.
- View and cancel bookings from the My Bookings section.
- No online payment gateway integrated.

⭐ Reviews and Ratings
- Add reviews and ratings to properties.
- View reviews submitted by other users.
- Delete your own reviews.

🗺️ Interactive Maps
- Display property locations using Mapbox.
- Update map locations when property details are edited.

📱 Responsive Design
- Responsive layout for desktop, tablet, and mobile devices.
- Mobile-friendly navigation and property cards.
- Built with Bootstrap and custom CSS.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Client-side functionality |
| Bootstrap | Responsive design |
| EJS | Dynamic templating |
| Node.js | Runtime environment |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modelling |
| Cloudinary | Image storage |
| Mapbox | Interactive maps |
| Passport.js | Authentication |
| Git & GitHub | Version control |
| Render | Deployment |

---
## 📸 Screenshots

### 1. Explore Page

<p align="center">
  <img src="screensshots/explore.png" width="100%" alt="Wanderlust Explore Page">
  <br>
  <em>Explore properties with destination search, category navigation, and price filters.</em>
</p>

### 2. Property Details Page

<p align="center">
  <img src="screensshots/listing-details.png" width="100%" alt="Property Details Page">
  <br>
  <em>View property information, location maps, pricing, and guest reviews.</em>
</p>

### 3. Booking Modal

<p align="center">
  <img src="screensshots/booking.png" width="100%" alt="Booking Modal">
  <br>
  <em>Book a stay by selecting dates and guests with automatic price calculation.</em>
</p>

### 4. Wishlist Page

<p align="center">
  <img src="screensshots/wishlist.png" width="100%" alt="Wishlist Page">
  <br>
  <em>Save and manage your favourite accommodation listings.</em>
</p>

### 5. My Bookings Page

<p align="center">
  <img src="screensshots/mybooking.png" width="100%" alt="My Bookings Page">
  <br>
  <em>View and manage confirmed and cancelled bookings.</em>
</p>

### 6. Mobile Responsive View

<p align="center">
  <img src="screensshots/mobile-view.png" width="100%" alt="Mobile Responsive View">
  <br>
  <em>Responsive Wanderlust experience across mobile screen sizes.</em>
</p>

Follow these steps to run the project locally.

1. Clone the repository
git clone https://github.com/sumanmaity-ux/wanderlust-fullstack.git

2. Navigate to the project folder
cd wanderlust-fullstack

3. Install dependencies
npm install

4. Create a ".env" file
Add the following environment variables:

ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_token

5. Start the application

node app.js

Open your browser and visit:

http://localhost:8080/listings

---

## 📁 Project Structure

```text
Wanderlust/
│
├── controllers/
├── models/
├── routes/
├── views/
│   ├── includes/
│   ├── layouts/
│   └── listings/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
├── screensshots/
│   ├── explore.png
│   ├── listing-details.png
│   ├── booking.png
│   ├── wishlist.png
│   ├── mybooking.png
│   └── mobile-view.png
├── utils/
├── app.js
├── middleware.js
├── cloudConfig.js
├── schema.js
├── package.json
└── package-lock.json
---

🚀 Future Improvements

- Online payment gateway integration.
- Email notifications for booking confirmations.
- Advanced property filtering and sorting.
- More improvements to the user experience.

---

## 👨‍💻 Author

**Suman Maity**

B.Tech – Computer Science and Engineering

- 🔗 **GitHub Profile:** [github.com/sumanmaity-ux](https://github.com/sumanmaity-ux)
- 💼 **LinkedIn Profile:** [Connect with me](https://www.linkedin.com/in/suman-maity-64a624272)

---

⭐ If you find this project interesting, consider giving the repository a star!

Built with passion while learning and exploring full-stack web development.
