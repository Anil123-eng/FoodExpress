# 🍔 FoodExpress

**A full-stack food delivery web application built with React, Django REST Framework, and MySQL.**

FoodExpress is a portfolio project that allows users to browse food items, search and filter the menu, manage their cart, place orders, and view their order history through a responsive web interface.

---

## ✨ Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Logout functionality

### 🍽️ Menu
- Browse food items with images and prices
- Search menu items
- Filter items by category
- Sort menu items
- View food details
- Add items to cart
- Order directly from the menu

### 🛒 Cart
- Add food items to cart
- Increase or decrease quantities
- Remove items from cart
- Calculate cart total

### 📦 Orders
- Checkout and place orders
- View order history
- View order details
- Navigate from order items back to the menu

### 📱 Responsive UI
- Responsive desktop and mobile layouts
- Desktop navigation
- Mobile bottom navigation
- Interactive menu cards
- Selected menu item highlighting

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, JavaScript, Vite |
| Routing | React Router |
| Styling | CSS |
| Backend | Python, Django |
| API | Django REST Framework |
| Authentication | Simple JWT |
| Database | MySQL |
| Tools | Git, GitHub, VS Code, Postman, MySQL Workbench |

---

## 📁 Project Structure

```text
FoodExpress/
│
├── Backend/
│   ├── accounts/
│   ├── cart/
│   ├── config/
│   ├── menu/
│   ├── orders/
│   ├── users/
│   ├── media/
│   │   └── menu/
│   ├── .env.example
│   ├── manage.py
│   └── requirements.txt
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   └── screenshots/
│
├── .gitignore
└── README.md
```

---

## 🚀 Installation and Setup

### Prerequisites

Install the following before running the project:

- Python
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Anil123-eng/FoodExpress.git
```

Navigate to the project directory:

```bash
cd FoodExpress
```

### 2. Backend Setup

Navigate to the Backend directory:

```bash
cd Backend
```

Create a virtual environment:

```bash
python -m venv env
```

Activate the virtual environment on Windows:

```powershell
.\env\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

### 3. Environment Configuration

Create a `.env` file inside the `Backend` directory.

Copy the contents from `.env.example` and configure your environment variables:

```env
DJANGO_SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=foodexpress
DB_USER=your-mysql-username
DB_PASSWORD=your-mysql-password
```

**Important:** Never commit your `.env` file or expose secret keys and database credentials.

### 4. Database Setup

Open MySQL Workbench or your MySQL command line and create the database:

```sql
CREATE DATABASE foodexpress;
```

Configure your MySQL credentials in the `.env` file.

Run the database migrations:

```bash
python manage.py migrate
```

### 5. Start the Backend Server

From the Backend directory:

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

### 6. Frontend Setup

Open a new terminal and navigate to the Frontend directory from the project root:

```bash
cd FoodExpress/Frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173/
```

---

## 🧪 Testing

The backend includes an automated API test suite covering authentication,
restaurants, menu management, cart, and orders.

Run the tests against an in-memory SQLite database (no MySQL privileges
required):

```bash
cd Backend
python manage.py test --settings=config.settings_test
```

To run the tests against your configured MySQL database instead (your MySQL
user must be allowed to create the test database):

```bash
cd Backend
python manage.py test
```

---

## 🔗 API

The backend provides REST API endpoints for:

| Endpoint | Method(s) | Description |
|---|---|---|
| `/api/register/` | POST | Register a new user |
| `/api/login/` | POST | Obtain JWT access and refresh tokens |
| `/api/token/refresh/` | POST | Refresh an access token |
| `/api/me/` | GET | View the current user |
| `/api/update-profile/` | PUT | Update the current user's email |
| `/api/change-password/` | PUT | Change the current user's password |
| `/api/delete-account/` | DELETE | Delete the current user's account |
| `/api/restaurants/` | GET, POST | List or create restaurants |
| `/api/restaurants/<id>/` | GET, PUT, PATCH, DELETE | Restaurant details |
| `/api/menu-items/` | GET, POST | List or create menu items |
| `/api/menu-items/<id>/` | GET, PUT, PATCH, DELETE | Menu item details |
| `/api/cart/` | GET, POST | View or add to the current user's cart |
| `/api/cart/<id>/` | GET, PATCH, DELETE | Update quantity or remove a cart item |
| `/api/checkout/` | POST | Create an order from the cart |
| `/api/orders/` | GET | View the current user's order history |
| `/api/orders/<id>/` | GET, PUT, PATCH, DELETE | Order details and status |

The API is built using Django REST Framework and uses JWT authentication for
protected endpoints.

---

## 📸 Screenshots

### Home
![FoodExpress home page](docs/screenshots/home.png)

### Menu
![Menu with search, filters, and food cards](docs/screenshots/menu.png)

### Cart
![Cart with quantity controls, subtotals, and total](docs/screenshots/cart.png)

### Checkout
![Checkout page with order summary](docs/screenshots/checkout.png)

### Order History
![Order history with item details](docs/screenshots/orders.png)

### Account
![Account management page](docs/screenshots/account.png)

### Login and Register
![Login page](docs/screenshots/login.png)

![Register page](docs/screenshots/register.png)

### Mobile Layout
<img src="docs/screenshots/menu-mobile.png" alt="FoodExpress mobile menu" width="320" />

---

## 🔮 Future Improvements

- Payment integration
- Restaurant owner dashboard
- Cloud deployment

---

## 👨‍💻 Author

**M. Anil**

B.Tech Computer Science and Engineering graduate

GitHub: [Anil123-eng](https://github.com/Anil123-eng)

---

## 📄 License

This project was developed for educational and portfolio purposes.
