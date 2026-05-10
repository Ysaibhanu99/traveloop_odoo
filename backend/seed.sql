-- ============================================================
-- Traveloop Seed Data for PostgreSQL
-- Run AFTER schema.sql
-- ============================================================

-- ── 1. USERS ──
-- Passwords are bcrypt hashes of: admin123, user123, user123, user123
-- Generated with: python -c "from flask_bcrypt import Bcrypt; print(Bcrypt().generate_password_hash('admin123').decode())"
INSERT INTO users (full_name, email, password_hash, role, avatar, bio, location, is_active) VALUES
('Admin',          'admin@traveloop.com',  '$2b$12$LJ3m4ys2Kx5FZV0M5v9XxOQbXxJZP3RdKfVqK0YJ0E1w6m9oW5W6e', 'ADMIN', 'https://i.pravatar.cc/150?u=admin',  'Platform administrator',                'Mumbai, India',       TRUE),
('Alice Smith',    'alice@example.com',    '$2b$12$LJ3m4ys2Kx5FZV0M5v9XxOQbXxJZP3RdKfVqK0YJ0E1w6m9oW5W6e', 'USER',  'https://i.pravatar.cc/150?u=alice',  'Solo traveler & photography lover',     'Delhi, India',        TRUE),
('John Doe',       'john@example.com',     '$2b$12$LJ3m4ys2Kx5FZV0M5v9XxOQbXxJZP3RdKfVqK0YJ0E1w6m9oW5W6e', 'USER',  'https://i.pravatar.cc/150?u=john',   'Weekend explorer and food blogger',     'Bangalore, India',    TRUE),
('Emma Wilson',    'emma@example.com',     '$2b$12$LJ3m4ys2Kx5FZV0M5v9XxOQbXxJZP3RdKfVqK0YJ0E1w6m9oW5W6e', 'USER',  'https://i.pravatar.cc/150?u=emma',   'Adventure seeker, mountain lover',      'Pune, India',         TRUE),
('Michael Brown',  'mike@example.com',     '$2b$12$LJ3m4ys2Kx5FZV0M5v9XxOQbXxJZP3RdKfVqK0YJ0E1w6m9oW5W6e', 'USER',  'https://i.pravatar.cc/150?u=mike',   'Digital nomad traveling since 2020',     'Chennai, India',      FALSE);


-- ── 2. TRIPS ──
INSERT INTO trips (user_id, name, start_date, end_date, budget, travelers, starting_point, mode_of_travel, status) VALUES
(2, 'Rajasthan Heritage Tour',   '2026-04-10', '2026-04-15', 35000,  2, 'Delhi',      'Train',  'completed'),
(2, 'Kerala Backwaters Escape',  '2026-06-01', '2026-06-05', 28000,  1, 'Mumbai',     'Flight', 'upcoming'),
(3, 'Goa Beach Vacation',        '2026-05-05', '2026-05-09', 42000,  4, 'Bangalore',  'Train',  'ongoing'),
(4, 'Manali Adventure Trip',     '2026-07-15', '2026-07-20', 55000,  3, 'Delhi',      'Bus',    'upcoming');


-- ── 3. TRIP STOPS ──
INSERT INTO trip_stops (trip_id, destination_id, destination_name, days, "order") VALUES
(1, 'jaipur',   'Jaipur',   3, 0),
(1, 'varanasi', 'Varanasi', 2, 1),
(2, 'munnar',   'Munnar',   3, 0),
(3, 'goa',      'Goa',      4, 0),
(4, 'manali',   'Manali',   5, 0);


-- ── 4. ITINERARY ITEMS ──
INSERT INTO itinerary_items (trip_id, day, time, title, description, activity_type, expense_amount) VALUES
-- Trip 1: Jaipur
(1, 1, '09:00 AM', 'Train to Jaipur',           'Rajdhani Express from Delhi',               'travel',   1200),
(1, 1, '02:00 PM', 'Check-in at Hotel Rajputana','Heritage hotel near City Palace',            'stay',     3500),
(1, 1, '04:00 PM', 'Amer Fort Visit',            'Guided tour of the magnificent fort',       'activity',  500),
(1, 2, '08:00 AM', 'Breakfast at LMB',           'Traditional Rajasthani thali',              'food',      350),
(1, 2, '10:00 AM', 'City Palace & Hawa Mahal',   'Royal architecture walking tour',           'activity',  400),
(1, 2, '01:00 PM', 'Lunch at Chokhi Dhani',      'Village-themed restaurant',                 'food',      600),
-- Trip 3: Goa
(3, 1, '07:00 AM', 'Flight to Goa',              'Morning flight from Bangalore',             'travel',   4500),
(3, 1, '11:00 AM', 'Resort Check-in',            'Beachside resort in Calangute',             'stay',     5000),
(3, 1, '04:00 PM', 'Baga Beach',                 'Relax and water sports',                    'activity',  800),
(3, 2, '09:00 AM', 'Old Goa Churches',           'Basilica of Bom Jesus tour',                'activity',  200),
(3, 2, '01:00 PM', 'Seafood Lunch',              'Fresh catch at Martin''s Corner',           'food',      900);


-- ── 5. PACKING ITEMS (Trip 1 — completed trip) ──
INSERT INTO packing_items (trip_id, name, category, quantity, is_packed, is_mandatory) VALUES
(1, 'Phone',             'Essentials',   1, TRUE,  TRUE),
(1, 'Charger',           'Electronics',  1, TRUE,  TRUE),
(1, 'Wallet',            'Essentials',   1, TRUE,  TRUE),
(1, 'ID Card / Passport','Documents',    1, TRUE,  TRUE),
(1, 'Tickets',           'Documents',    1, TRUE,  TRUE),
(1, 'Power Bank',        'Electronics',  1, TRUE,  TRUE),
(1, 'Medicines',         'Medicines',    1, TRUE,  TRUE),
(1, 'Toothbrush',        'Toiletries',   1, TRUE,  TRUE),
(1, 'Toothpaste',        'Toiletries',   1, TRUE,  TRUE),
(1, 'Towel',             'Essentials',   1, TRUE,  TRUE),
(1, 'Daily Clothes',     'Clothes',      3, TRUE,  TRUE),
(1, 'Innerwear',         'Clothes',      3, TRUE,  TRUE),
(1, 'Sunscreen',         'Toiletries',   1, TRUE,  FALSE),
(1, 'Sunglasses',        'Accessories',  1, FALSE, FALSE);


-- ── 6. EXPENSES (Trip 1 — completed) ──
INSERT INTO expenses (trip_id, name, category, amount, date, payment_method, notes) VALUES
(1, 'Train Tickets (Delhi → Jaipur)',  'Transport',       2400,  '2026-04-10', 'UPI',   'Rajdhani Express 2 tickets'),
(1, 'Hotel Rajputana (3 nights)',      'Accommodation',  10500,  '2026-04-10', 'Card',  'Heritage room'),
(1, 'Amer Fort Entry + Guide',        'Activities',      1000,  '2026-04-10', 'Cash',  NULL),
(1, 'Breakfast at LMB',               'Food',             700,  '2026-04-11', 'Cash',  '2 thalis'),
(1, 'City Palace + Hawa Mahal Entry', 'Activities',       800,  '2026-04-11', 'UPI',   NULL),
(1, 'Chokhi Dhani Dinner',            'Food',            1200,  '2026-04-11', 'Card',  'Cultural dinner'),
(1, 'Souvenirs from Johari Bazaar',   'Shopping',        1500,  '2026-04-12', 'Cash',  'Bangles & textiles'),
(1, 'Return Train',                   'Transport',       2400,  '2026-04-15', 'UPI',   NULL);


-- ── 7. COMMUNITY POSTS ──
INSERT INTO posts (user_id, title, description, location, activity_type, budget_range, travel_date, rating, tags, images, is_published) VALUES
(2, 'My 5-Day Rajasthan Heritage Tour',
    'An incredible journey through the Pink City! The forts, the food, and the culture — everything was magical. Jaipur truly lives up to its reputation.',
    'Jaipur, Rajasthan', 'Culture', '₹30k-40k', '2026-04-10', 4.8,
    'rajasthan,jaipur,heritage,forts,culture',
    'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800', TRUE),

(3, 'Goa on a Budget — Yes, It''s Possible!',
    'Spent 4 days in Goa with friends and kept the budget under ₹10k per person. Here''s how we did it — hostels, local food, and renting a scooter.',
    'Goa', 'Beach', '₹8k-12k', '2026-05-05', 4.5,
    'goa,budget,beach,friends,tips',
    'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', TRUE),

(4, 'Best Trekking Routes Near Manali',
    'If you love trekking, Manali is paradise. I''ve compiled my top 5 trails with difficulty levels, gear needed, and estimated time.',
    'Manali, Himachal Pradesh', 'Trekking', '₹15k-25k', '2026-03-20', 4.9,
    'manali,trekking,adventure,mountains,himachal',
    'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800', TRUE);


-- ── 8. COMMENTS ──
INSERT INTO comments (post_id, user_id, content) VALUES
(1, 3, 'This looks amazing! Adding Jaipur to my list. How was the food scene?'),
(1, 4, 'I visited Jaipur last year too — the sunset from Nahargarh Fort is unreal!'),
(2, 2, 'Great tips! We spent way too much on our Goa trip. Wish I had read this before.'),
(3, 2, 'Hampta Pass is on my bucket list. How difficult is it for beginners?');


-- ── 9. LIKES ──
INSERT INTO likes (post_id, user_id) VALUES
(1, 3), (1, 4),
(2, 2), (2, 4),
(3, 2), (3, 3);
