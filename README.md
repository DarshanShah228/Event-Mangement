# 🎉 Event & Wedding Management System

A responsive web application for managing event and wedding planning services. The system includes a client-facing booking portal and an interactive admin panel to handle customer enquiries, user accounts, and booking approvals.

---

## 🚀 Features

### 👤 User Portal
- **User Authentication:** User registration (signup) and login system using `localStorage`.
- **Event Booking:** Submit event booking requests specifying event type (Wedding Management, Light Decoration, Venue Booking, etc.), date, and customized message.
- **Booking Tracker:** View real-time status updates (**Pending**, **Accepted**, or **Rejected**) for your personal bookings.
- **Interactive UI:** Smooth navigation, photo gallery, client testimonials, and contact form.

### 🛡️ Admin Panel
- **Dashboard Overview:** Real-time summary cards displaying counts for total bookings, pending requests, accepted events, rejected events, registered users, and contact messages.
- **Booking Management:** Filter by booking status (*All*, *Pending*, *Accepted*, *Rejected*) or search by name/email/event type. Accept, Reject, or Delete bookings with instant UI and counter updates.
- **User Management:** View registered users list and remove account access when required.
- **Contact Messages:** Review and clean up customer enquiries received through the website contact form.

---

## 🔑 Default Admin Credentials

To access the Admin Panel (`admin-login.html`):

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `1234` |

---

## 🛠️ Technology Stack

- **Frontend:** HTML5, Vanilla CSS3, JavaScript (ES6)
- **UI Framework:** Bootstrap 4 & 5
- **Icons:** Font Awesome 4.7
- **Data Persistence:** Browser `localStorage` API

---

## 📁 Project Structure

```text
├── index.html          # Main landing page (Services, Gallery, Contact)
├── Booking.html        # User booking form & personal booking tracker
├── Booking.css         # Styling for booking page
├── login.html          # User login and signup page
├── login.js            # User login/signup JavaScript logic
├── admin-login.html    # Admin login page
├── admin.html          # Admin dashboard & management panel
├── admin.js            # Admin panel functionality & data handling
├── admin.css           # Styling for admin dashboard
├── css.css             # Styles for landing page
├── style.css           # Global custom styles
└── pic/                # Image assets and logos
```

---

## 🚦 Getting Started

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/YourUsername/Event-Management.git
   ```
2. **Open in Browser:**
   - Open `index.html` in any web browser to view the customer website.
   - Go to `admin-login.html` to log into the Admin Management Panel using the credentials above.

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
