# Software Design Document
## ParkQueen Hotel & Resort — Website Rebuild
**Version:** 1.0  
**Date:** May 2, 2026  
**Prepared For:** ParkQueen Hotel & Resort, Rohtak, Haryana  

---

## Table of Contents

1. Project Overview
2. Scope
3. Stakeholders
4. Functional Requirements
5. Non-Functional Requirements
6. System Architecture
7. Database Design
8. Page & Module Breakdown
9. User Flows
10. Admin Panel Requirements
11. Email Notification Flows
12. Tech Stack Recommendation
13. Assumptions & Constraints
14. Glossary

---

## 1. Project Overview

ParkQueen Hotel & Resort is a luxury hotel located in Rohtak, Haryana, offering 40 rooms across three categories — Executive, Superior, and Queen Suite. The hotel also provides banquet halls, multiple dining venues, and event hosting facilities.

The current website is outdated in design and lacks modern functionality such as an online booking system, admin management panel, and proper SEO structure. This project aims to rebuild the website from scratch with a clean, modern, mobile-responsive design and a fully functional booking and inquiry management system.

**Primary Goal:** Build a professional, fast, and user-friendly website that allows guests to browse the hotel, book rooms, and make event inquiries — while giving hotel staff a simple admin panel to manage everything.

---

## 2. Scope

### In Scope
- Full website redesign and development
- Online room booking system (without payment gateway — confirmation only)
- Banquet and event inquiry form
- Admin panel for managing bookings, inquiries, and content
- Email notification system for guests and hotel staff
- SEO-ready structure
- Mobile-responsive design
- Gallery management
- Contact and location page with Google Maps

### Out of Scope
- Payment gateway integration
- Native mobile app
- Third-party OTA (Online Travel Agency) integrations such as MakeMyTrip or Booking.com
- Loyalty or rewards program
- Live chat support

---

## 3. Stakeholders

| Stakeholder | Role | Responsibility |
|---|---|---|
| Hotel Owner / Management | Primary Client | Final approval on design and features |
| Front Office Staff | Admin Users | Manage bookings and inquiries daily |
| Hotel Guests | End Users | Browse, book rooms, submit inquiries |
| Development Team | Builders | Design, develop, test, and deploy |
| SEO / Marketing Team | Optional | Content strategy and search optimization |

---

## 4. Functional Requirements

### 4.1 Public Website

#### 4.1.1 Home Page
- Display a hero banner/slider with high-quality hotel images
- Highlight key selling points (location, amenities, dining, banquets)
- Show a quick booking widget with check-in date, check-out date, adults, and children
- Display featured room types with photos and a "View Details" button
- Show a brief "About Us" section with a link to the full page
- Testimonials or reviews section
- Link to dining, banquet, and gallery sections

#### 4.1.2 About Us Page
- Hotel history and story
- Key highlights and unique selling points
- Nearby attractions list (Tilyar Lake, Bhindawas Lake, Durga Bhawan Mandir, etc.)
- Hotel overview stats (40 rooms, 3 dining venues, banquet capacity, etc.)

#### 4.1.3 Accommodation Pages
- List all room types: Executive Room, Superior Room, Queen Suite
- Each room must display:
  - Multiple photos (carousel/gallery)
  - Room description
  - Room size and capacity (number of guests)
  - List of in-room amenities
  - Tariff/pricing (per night)
  - A "Book Now" button that opens the booking form pre-filled with that room type

#### 4.1.4 Tariff/Pricing Page
- Clean pricing table showing all room categories
- Indicate if prices vary by season (peak vs off-peak)
- Note that payment is collected at the hotel upon arrival

#### 4.1.5 Facilities & Activities Pages
- Facilities: List all hotel facilities with icons and short descriptions (Wi-Fi, AC, parking, power backup, etc.)
- Activities: List available activities for guests (nearby attractions, in-hotel amenities)

#### 4.1.6 Dining Pages
- Separate pages or sections for:
  - Queen Restaurant — description, cuisine type, timings, photos
  - Terrace Bar — description, drink offerings, timings, photos
  - Rooftop Restaurant — description, highlights, timings, photos
- Each dining page should have a photo gallery

#### 4.1.7 Banquet & Events Page
- Overview of banquet hall capacity and facilities
- Types of events hosted (weddings, conferences, birthday parties, corporate events)
- Photo gallery of past events
- Banquet inquiry form (see Section 4.2.2)
- Highlight the hotel as a destination wedding venue

#### 4.1.8 Gallery Page
- Photo gallery organized by category:
  - Rooms
  - Dining
  - Banquet & Events
  - Hotel Exterior & Common Areas
- Lightbox view when clicking an image (full-screen preview)
- Smooth loading with lazy-load for performance

#### 4.1.9 Contact Us Page
- Contact form with fields: Name, Phone Number, Email, Subject, Message
- Display hotel contact details: phone numbers, email, address
- Embedded Google Maps showing hotel location
- WhatsApp quick contact button
- Working hours of front desk

---

### 4.2 Booking & Inquiry System

#### 4.2.1 Room Booking Form
The booking form must collect the following information from the guest:

- Full Name (required)
- Phone Number (required)
- Email Address (required)
- Check-in Date (required) — date picker, cannot select past dates
- Check-out Date (required) — date picker, must be after check-in date
- Number of Adults (required)
- Number of Children (optional)
- Room Type Preference — dropdown: Executive Room, Superior Room, Queen Suite, No Preference
- Special Requests / Notes (optional) — text area

On successful submission:
- Guest receives a confirmation email with their booking details and a unique Booking Reference Number
- Guest receives a cancellation link in the email to cancel if needed
- Hotel admin receives an email alert with all booking details
- Guest sees a success message on screen with their Booking Reference Number

#### 4.2.2 Banquet / Event Inquiry Form
- Full Name (required)
- Phone Number (required)
- Email Address (required)
- Event Type — dropdown: Wedding, Reception, Birthday, Corporate Event, Conference, Other
- Expected Date (required)
- Approximate Guest Count (required)
- Additional Requirements (optional) — text area

On submission:
- Guest receives an acknowledgment email
- Hotel admin receives the inquiry via email

#### 4.2.3 Booking Reference & Status
- Every booking gets a unique Booking Reference Number (e.g., PQ-2026-00142)
- Guest can check their booking status by entering their Booking Reference Number or registered email on a "Check Booking Status" page
- Status states: Pending Review, Confirmed, Cancelled

#### 4.2.4 Booking Cancellation
- Guest can cancel their booking via the cancellation link in their confirmation email
- On cancellation, a cancellation confirmation email is sent to the guest
- Admin is also notified via email of the cancellation

---

### 4.3 Admin Panel

#### 4.3.1 Authentication
- Admin login with email and password
- Password reset via email
- Session timeout after inactivity

#### 4.3.2 Booking Management
- View all bookings in a table (sortable by date, status, room type)
- Filter bookings by status: Pending, Confirmed, Cancelled
- Filter bookings by date range
- View full details of each booking
- Manually update booking status: Confirm, Cancel
- Add internal notes to a booking (not visible to guest)
- Export bookings list to CSV

#### 4.3.3 Inquiry Management
- View all banquet/contact inquiries
- Mark inquiries as Read, Replied, or Closed
- Reply to inquiry directly from admin panel (sends email to guest)

#### 4.3.4 Content Management
- Update room details: description, pricing, amenities
- Upload, delete, and reorder gallery images by category
- Update dining page content (timings, descriptions)
- Update contact details and working hours
- Manage "Special Offers" or announcements displayed on the home page (optional)

#### 4.3.5 Dashboard Overview
- Total bookings count (today / this week / this month)
- Pending bookings requiring attention
- Recent inquiries
- Quick links to manage bookings and content

---

## 5. Non-Functional Requirements

### 5.1 Performance
- Page load time must be under 3 seconds on a standard 4G connection
- Images must be compressed and served in modern formats (WebP preferred)
- Lazy loading for gallery images
- Use of a CDN for static assets to reduce load time

### 5.2 Scalability
- System must handle at least 500 concurrent users without degradation
- Architecture should support easy scaling during peak seasons like wedding season and public holidays

### 5.3 Availability & Reliability
- Target uptime of 99.9%
- Daily automated database backups with a 30-day retention period
- Graceful error pages — no raw error messages shown to users

### 5.4 Security
- All pages must be served over HTTPS with a valid SSL certificate
- Admin panel must be protected with strong authentication
- All form inputs must be validated and sanitized to prevent SQL Injection and XSS attacks
- CSRF protection on all forms
- Rate limiting on form submissions to prevent spam and abuse
- Booking reference numbers must not be guessable (use UUID or hashed IDs)

### 5.5 SEO
- Semantic HTML5 structure throughout
- Unique and descriptive meta titles and descriptions on all pages
- Open Graph tags for social media sharing
- Schema.org structured data markup for Hotel, LodgingBusiness, and LocalBusiness
- Auto-generated XML sitemap
- robots.txt configured correctly
- Fast Core Web Vitals scores (LCP under 2.5s, CLS under 0.1)

### 5.6 Responsiveness & Accessibility
- Fully responsive across all screen sizes: mobile, tablet, and desktop
- Minimum WCAG 2.1 Level AA compliance:
  - All images must have descriptive alt text
  - Sufficient color contrast ratios
  - Keyboard navigable interface
  - Screen reader compatible structure

### 5.7 Maintainability
- Codebase must be modular and well-documented
- All environment-specific configuration (API keys, email credentials) must be in environment variables, not hardcoded
- Version control using Git with clear commit conventions
- Deployment process must be documented

### 5.8 Analytics & Monitoring
- Google Analytics 4 (GA4) integration for tracking page views, sessions, and booking form interactions
- Error monitoring using a tool like Sentry to catch runtime errors in production
- Google Search Console integration for monitoring SEO health

### 5.9 Compliance
- Cookie consent banner before setting any tracking cookies
- Privacy Policy page
- Terms & Conditions page

---

## 6. System Architecture

### 6.1 High-Level Overview

The system is split into three parts:

1. Frontend — The public-facing website that guests interact with
2. Backend / API — Handles business logic: booking creation, email sending, status updates
3. Admin Panel — A protected web interface for hotel staff to manage bookings and content

### 6.2 Component Breakdown

**Frontend (Public Website)**
- Built as a server-rendered or statically generated website for performance and SEO
- Communicates with the backend via REST API for booking and inquiry submissions

**Backend API**
- Handles all form submissions
- Manages booking records in the database
- Sends transactional emails (confirmation, cancellation, admin alerts)
- Exposes protected endpoints for the admin panel

**Admin Panel**
- Separate protected route or subdomain (e.g., admin.parkqueenhotels.com)
- Communicates with the same backend API as the public site

**Database**
- Stores bookings, inquiries, users (admin), and room/content data

**Email Service**
- Transactional email provider (e.g., SendGrid, Mailgun, or SMTP via Gmail) handles all outgoing emails

**File/Image Storage**
- Hotel images and gallery stored in cloud object storage (e.g., AWS S3 or Cloudinary)

---

## 7. Database Design

### 7.1 Bookings Table

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| reference_number | String | Unique booking reference e.g. PQ-2026-00142 |
| guest_name | String | Full name of the guest |
| guest_phone | String | Guest phone number |
| guest_email | String | Guest email address |
| room_type | Enum | Executive / Superior / Queen Suite / No Preference |
| check_in_date | Date | Requested check-in date |
| check_out_date | Date | Requested check-out date |
| adults | Integer | Number of adult guests |
| children | Integer | Number of child guests |
| special_requests | Text | Optional notes from the guest |
| status | Enum | Pending / Confirmed / Cancelled |
| admin_notes | Text | Internal notes added by staff (not visible to guest) |
| cancellation_token | String | Unique token used in the cancellation link |
| created_at | Timestamp | When the booking was submitted |
| updated_at | Timestamp | When the booking was last updated |

### 7.2 Inquiries Table

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| inquiry_type | Enum | Banquet / Contact |
| name | String | Full name |
| phone | String | Phone number |
| email | String | Email address |
| event_type | String | For banquet inquiries: wedding, conference, etc. |
| event_date | Date | Requested event date |
| guest_count | Integer | Approximate number of guests |
| message | Text | Additional requirements or message |
| status | Enum | New / Read / Replied / Closed |
| created_at | Timestamp | Submission time |

### 7.3 Admin Users Table

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| name | String | Admin's name |
| email | String | Login email |
| password_hash | String | Hashed password |
| role | Enum | Super Admin / Staff |
| last_login | Timestamp | Last login time |
| created_at | Timestamp | Account creation time |

### 7.4 Rooms Table

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| room_type | String | Executive / Superior / Queen Suite |
| description | Text | Room description |
| price_per_night | Decimal | Base tariff |
| capacity_adults | Integer | Max adults |
| capacity_children | Integer | Max children |
| amenities | JSON | List of amenities |
| images | JSON | Array of image URLs |
| is_active | Boolean | Whether room is displayed on site |

---

## 8. Page & Module Breakdown

| Page | URL Slug | Key Components |
|---|---|---|
| Home | / | Hero slider, quick booking widget, room preview, about snippet, dining preview, testimonials |
| About Us | /about | Hotel story, highlights, nearby attractions |
| Accommodation | /rooms | Room listing with filters |
| Room Detail | /rooms/[room-type] | Photo gallery, description, amenities, booking button |
| Tariff | /tariff | Pricing table for all room types |
| Facilities | /facilities | Icons and description of all facilities |
| Activities | /activities | List of activities and nearby attractions |
| Queen Restaurant | /dining/queen-restaurant | Description, photos, timings |
| Terrace Bar | /dining/terrace-bar | Description, photos, timings |
| Rooftop Restaurant | /dining/rooftop-restaurant | Description, photos, timings |
| Banquet & Events | /banquet | Overview, capacity, photos, inquiry form |
| Gallery | /gallery | Categorized photo gallery with lightbox |
| Contact Us | /contact | Contact form, details, Google Maps |
| Book Now | /book | Full booking form |
| Booking Confirmation | /booking/confirmation | Success message with reference number |
| Check Booking Status | /booking/status | Status lookup by reference number or email |
| Cancel Booking | /booking/cancel/[token] | Cancellation confirmation page |
| Privacy Policy | /privacy-policy | Legal page |
| Terms & Conditions | /terms | Legal page |
| Admin Login | /admin/login | Login form |
| Admin Dashboard | /admin/dashboard | Overview stats and quick links |
| Admin Bookings | /admin/bookings | Bookings list and management |
| Admin Inquiries | /admin/inquiries | Inquiry list and management |
| Admin Content | /admin/content | Room, gallery, and page content management |

---

## 9. User Flows

### 9.1 Guest Room Booking Flow

1. Guest lands on the website (home page or any page)
2. Guest clicks "Book Now" or fills in the quick booking widget
3. Guest is taken to the Booking Form page
4. Guest fills in all required fields and submits the form
5. System validates all inputs
6. If validation fails: show inline error messages, do not submit
7. If validation passes: booking is saved to the database with status "Pending"
8. System sends a confirmation email to the guest with their Booking Reference Number and a cancellation link
9. System sends an alert email to the hotel admin with full booking details
10. Guest is redirected to the Booking Confirmation page showing their reference number
11. Hotel staff logs into the admin panel, reviews the booking, and updates status to "Confirmed" or "Cancelled"
12. Guest can visit the Check Booking Status page to see their current status

### 9.2 Guest Booking Cancellation Flow

1. Guest opens their confirmation email
2. Guest clicks the cancellation link
3. Guest is taken to the Cancel Booking page showing their booking summary
4. Guest confirms cancellation
5. Booking status is updated to "Cancelled" in the database
6. Guest receives a cancellation confirmation email
7. Hotel admin is notified of the cancellation via email

### 9.3 Banquet Inquiry Flow

1. Guest navigates to the Banquet & Events page
2. Guest fills in the inquiry form and submits
3. System saves the inquiry and sends an acknowledgment email to the guest
4. Hotel admin receives an email alert with inquiry details
5. Admin logs into the panel, reviews the inquiry, and replies via email or phone

### 9.4 Admin Booking Management Flow

1. Admin receives an email alert for a new booking
2. Admin logs into the admin panel
3. Admin opens the Bookings section and finds the new booking (status: Pending)
4. Admin reviews booking details
5. Admin updates status to Confirmed or Cancelled
6. Admin optionally adds internal notes
7. Booking list is updated accordingly

---

## 10. Admin Panel Requirements

### 10.1 Access Control
- Only registered admin accounts can access the admin panel
- Super Admin can create and deactivate other admin accounts
- Staff accounts have access to bookings and inquiries but not user management

### 10.2 Booking Management Features
- View bookings in a sortable, searchable table
- Filter by: Status, Date Range, Room Type
- Confirm or Cancel a booking with one click
- Add internal notes to a booking
- Export filtered bookings to a CSV file

### 10.3 Inquiry Management Features
- View contact and banquet inquiries
- Mark as Read, Replied, or Closed
- Compose and send reply email from within the panel

### 10.4 Content Management Features
- Edit room descriptions and pricing
- Upload and delete gallery images, organized by category
- Reorder gallery images via drag and drop
- Update dining page content (timings, descriptions)
- Update contact information

### 10.5 Dashboard
- Today's new bookings count
- This week's new bookings count
- Number of pending (unreviewed) bookings
- Number of unread inquiries
- Quick action buttons: View Pending Bookings, View New Inquiries

---

## 11. Email Notification Flows

### 11.1 Guest Booking Confirmation Email
- Trigger: Guest successfully submits booking form
- Recipient: Guest's email address
- Content:
  - Thank you message
  - Booking Reference Number
  - Full booking summary (name, room type, dates, guest count)
  - Note that payment is collected at the hotel upon arrival
  - Cancellation link
  - Hotel contact details

### 11.2 Admin New Booking Alert Email
- Trigger: Guest successfully submits booking form
- Recipient: Hotel admin email (fom@parkqueenhotels.com)
- Content:
  - New booking notification
  - Full guest and booking details
  - Direct link to view the booking in the admin panel

### 11.3 Guest Cancellation Confirmation Email
- Trigger: Guest cancels their booking
- Recipient: Guest's email address
- Content:
  - Cancellation confirmed message
  - Booking reference number
  - Cancelled booking summary
  - Invitation to rebook in the future
  - Hotel contact details

### 11.4 Admin Cancellation Alert Email
- Trigger: Guest cancels their booking
- Recipient: Hotel admin email
- Content:
  - Cancellation alert with booking reference number and guest details

### 11.5 Banquet Inquiry Acknowledgment Email
- Trigger: Guest submits banquet inquiry form
- Recipient: Guest's email address
- Content:
  - Thank you for reaching out message
  - Summary of submitted inquiry
  - Promise to respond within 24 hours
  - Hotel contact details for urgent queries

---

## 12. Tech Stack Recommendation

### 12.1 Frontend
- Framework: Next.js (React) — chosen for its SEO-friendly server-side rendering and fast performance
- Styling: Tailwind CSS — for rapid, consistent, and responsive UI development
- Image Handling: Next.js Image component with Cloudinary for optimization and storage

### 12.2 Backend
- Runtime: Node.js
- Framework: Express.js or Next.js API Routes (if keeping full stack in one codebase)
- Email Service: Nodemailer with SendGrid or Gmail SMTP for transactional emails

### 12.3 Database
- Database: PostgreSQL — reliable, structured, and excellent for relational data like bookings
- ORM: Prisma — clean schema management and easy querying

### 12.4 Admin Panel
- Built within the same Next.js codebase under a protected /admin route
- Authentication: NextAuth.js or custom JWT-based auth

### 12.5 Hosting & Infrastructure
- Hosting: Vercel (for Next.js frontend and API) or a VPS like DigitalOcean
- Database Hosting: Supabase (managed PostgreSQL) or Railway
- Image Storage: Cloudinary (free tier covers typical hotel usage)
- Domain & SSL: Existing domain with auto-renewing SSL via Let's Encrypt or Vercel's built-in SSL

### 12.6 Analytics & Monitoring
- Analytics: Google Analytics 4
- Search Console: Google Search Console
- Error Monitoring: Sentry (free tier)

---

## 13. Assumptions & Constraints

### Assumptions
- The hotel will provide all text content (room descriptions, dining menus, history) and high-resolution images
- A single admin email address will receive all notification emails
- The hotel does not require real-time room availability (bookings are confirmed manually by staff, not automated)
- English is the primary language of the website; Hindi support is not required at this stage
- The hotel will manage DNS and domain renewal independently

### Constraints
- No payment gateway will be integrated; all payments are handled on arrival at the hotel
- No real-time availability calendar is required; availability is confirmed by the hotel staff after a booking is submitted
- The project must work within the existing domain: parkqueenhotels.com

---

## 14. Glossary

| Term | Definition |
|---|---|
| Booking Reference Number | A unique identifier assigned to each room booking (e.g., PQ-2026-00142) |
| Admin Panel | The password-protected backend interface used by hotel staff to manage bookings and content |
| CMS | Content Management System — the part of the admin panel that allows editing website content without code |
| Transactional Email | Automated emails sent in response to a specific user action, such as booking confirmation |
| Cancellation Token | A unique, secure string included in the guest's cancellation link to verify their identity |
| SEO | Search Engine Optimization — practices that improve the website's visibility on Google and other search engines |
| CDN | Content Delivery Network — a network of servers that delivers assets (images, CSS) faster by serving them from a location close to the user |
| WCAG | Web Content Accessibility Guidelines — international standards for making websites accessible to people with disabilities |
| ORM | Object Relational Mapper — a tool that simplifies database queries by letting developers use code instead of raw SQL |
| SSL | Secure Sockets Layer — the technology that encrypts data between the browser and the server (shown as HTTPS) |

---

*End of Document*  
*ParkQueen Hotel & Resort — Website Design Document v1.0*  
*Confidential — For Internal Use Only*