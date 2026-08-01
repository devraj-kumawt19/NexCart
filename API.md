# Buyora REST API Documentation

The Buyora backend API runs on **Express.js** and connects to **MongoDB** and **Redis**.

* **Default Local Port:** `http://localhost:4000`
* **Content-Type:** `application/json`
* **Authentication Header:** `token: <JWT_TOKEN_STRING>`

---

## 1. Authentication Endpoints (`/api/user`)

### Register New User
* **Method:** `POST`
* **Endpoint:** `/api/user/register`
* **Request Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "securepassword123"
  }
  ```
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### User Login
* **Method:** `POST`
* **Endpoint:** `/api/user/login`
* **Request Body:**
  ```json
  {
    "email": "jane@example.com",
    "password": "securepassword123"
  }
  ```
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

---

## 2. Product Endpoints (`/api/product`)

### List All Products
* **Method:** `GET`
* **Endpoint:** `/api/product/list`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "products": [
      {
        "_id": "673f1a2b3c4d5e6f7a8b9c0d",
        "name": "Structural Cotton Shirt",
        "description": "Minimalist tailored shirt in organic cotton.",
        "price": 120,
        "image": ["https://res.cloudinary.com/.../img1.png"],
        "category": "Men",
        "subCategory": "Topwear",
        "sizes": ["S", "M", "L", "XL"],
        "bestseller": true,
        "date": 1700000000000
      }
    ]
  }
  ```

---

## 3. Cart Endpoints (`/api/cart`)

### Get User Cart
* **Method:** `POST`
* **Endpoint:** `/api/cart/get`
* **Headers:** `token: <JWT_TOKEN>`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "cartData": {
      "673f1a2b3c4d5e6f7a8b9c0d": {
        "M": 2
      }
    }
  }
  ```

### Update Cart Quantity
* **Method:** `POST`
* **Endpoint:** `/api/cart/update`
* **Headers:** `token: <JWT_TOKEN>`
* **Request Body:**
  ```json
  {
    "itemId": "673f1a2b3c4d5e6f7a8b9c0d",
    "size": "M",
    "quantity": 3
  }
  ```

---

## 4. Order & Payment Endpoints (`/api/order`)

### Place Cash On Delivery (COD) Order
* **Method:** `POST`
* **Endpoint:** `/api/order/place`
* **Headers:** `token: <JWT_TOKEN>`
* **Request Body:**
  ```json
  {
    "items": [...],
    "amount": 240,
    "address": {
      "firstName": "Jane",
      "lastName": "Doe",
      "email": "jane@example.com",
      "street": "100 Main St",
      "city": "New York",
      "state": "NY",
      "zipcode": "10001",
      "country": "USA",
      "phone": "555-0199"
    }
  }
  ```

### Place Stripe Order (Checkout Session)
* **Method:** `POST`
* **Endpoint:** `/api/order/stripe`
* **Headers:** `token: <JWT_TOKEN>`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "session_url": "https://checkout.stripe.com/c/pay/cs_test_..."
  }
  ```

### Verify Razorpay Payment
* **Method:** `POST`
* **Endpoint:** `/api/order/verifyRazorpay`
* **Headers:** `token: <JWT_TOKEN>`
* **Request Body:**
  ```json
  {
    "razorpay_order_id": "order_EKz... ",
    "razorpay_payment_id": "pay_EKz...",
    "razorpay_signature": "4a5b6c..."
  }
  ```

---

## 5. Standard Error Response Format

When an API error occurs, responses return an HTTP status code along with a JSON payload:

```json
{
  "success": false,
  "message": "Invalid credentials or expired authentication token."
}
```
