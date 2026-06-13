# Authentication

## Authentication Strategy

Use HttpOnly Cookies.

Do not store tokens in:

* localStorage
* sessionStorage

---

## Login Flow

User submits credentials

POST /api/auth/login

Backend validates user

Backend generates JWT

Backend sets:

Set-Cookie:
access_token=<jwt>

HttpOnly
Secure
SameSite=Lax

Response:

200 OK

Frontend does not access token directly.

---

## Authenticated Requests

Frontend sends requests using:

credentials: "include"

Example:

fetch("/api/leads", {
credentials: "include"
})

or

axios.defaults.withCredentials = true

---

## Protected Routes

/dashboard

/leads

/settings

Require valid cookie.

---

## Logout Flow

POST /api/auth/logout

Backend clears cookie.

Frontend redirects to:

/login
