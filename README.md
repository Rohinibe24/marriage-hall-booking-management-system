# Marriage Hall Booking Management System

## 1. Project Description

The Marriage Hall Booking Management System is a full-stack web application developed to manage marriage hall bookings digitally. It allows users to create, view, update and delete booking details and generate booking reports.

## 2. Technologies Used

- Frontend: HTML5, CSS3, Bootstrap 5, JavaScript
- Backend: Java 17, Spring Boot
- Database: MySQL
- API Testing: Postman
- Deployment: Railway
- IDE: Eclipse

## 3. Main Features

- Create new hall bookings
- View all bookings
- Update existing bookings
- Delete bookings
- Generate booking reports
- Automatic Booking ID generation
- Customer name validation
- Hall name selection using a dropdown

## 4. Input Fields

- Customer Name
- Hall Name
- Event Date
- Hall Capacity
- Rent Amount
- Booking Status

## 5. Live Project

**Live Application:**  
https://marriage-hall-booking-management-system-production-e1816a33.up.railway.app

## 6. Database

**Database Name:** `marriage_hall_db`

The application uses MySQL to store and manage booking information.

## 7. API Endpoints

**Base Endpoint:** `/api/v1/hall-bookings`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/hall-bookings` | View all bookings |
| POST | `/api/v1/hall-bookings` | Create a booking |
| GET | `/api/v1/hall-bookings/{id}` | View booking by ID |
| PUT | `/api/v1/hall-bookings/{id}` | Update booking |
| DELETE | `/api/v1/hall-bookings/{id}` | Delete booking |

### Booking Reports

- Date range report
- Hall capacity report
- Booking status report

## 8. Installation and Setup

1. Clone or download this GitHub repository.
2. Install Java 17 and MySQL.
3. Open the project in Eclipse as a Maven project.
4. Create a MySQL database named `marriage_hall_db`.
5. Configure the database URL, username and password in `application.properties`.
6. Update Maven dependencies.
7. Run the Spring Boot application.
8. Open `http://localhost:8080` in your browser.
9. 
## 9. Project Output Screenshots
![Homepage](https://raw.githubusercontent.com/Rohinibe24/marriage-hall-booking-management-system/main/01-homepage.png.png)

![Booking Created](https://raw.githubusercontent.com/Rohinibe24/marriage-hall-booking-management-system/main/02-booking-created.png.png)

![View Bookings](https://raw.githubusercontent.com/Rohinibe24/marriage-hall-booking-management-system/main/03-view-bookings.png.png)

![Booking Updated](https://raw.githubusercontent.com/Rohinibe24/marriage-hall-booking-management-system/main/04-booking-updated.png.png)

![Booking Report](https://raw.githubusercontent.com/Rohinibe24/marriage-hall-booking-management-system/main/05-booking-report.png.png)

## 10. Deployment

The application is deployed using Railway cloud hosting with a MySQL database.

## 11. Conclusion

This project provides a simple and efficient way to manage marriage hall booking details using a web-based application. It reduces manual work and makes booking management easier.
