-- ============================================================
-- Traveloop Database Schema for PostgreSQL
-- ============================================================

-- 1. Users
CREATE TABLE IF NOT EXISTS users (
    id              SERIAL PRIMARY KEY,
    full_name       VARCHAR(120)    NOT NULL,
    email           VARCHAR(120)    NOT NULL UNIQUE,
    password_hash   VARCHAR(256)    NOT NULL,
    phone           VARCHAR(20),
    avatar          VARCHAR(500)    DEFAULT 'https://i.pravatar.cc/150?u=default',
    role            VARCHAR(20)     DEFAULT 'USER' CHECK (role IN ('USER', 'ADMIN')),
    bio             TEXT,
    location        VARCHAR(100),
    is_active       BOOLEAN         DEFAULT TRUE,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role  ON users(role);

-- 2. Trips
CREATE TABLE IF NOT EXISTS trips (
    id              SERIAL PRIMARY KEY,
    user_id         INTEGER         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name            VARCHAR(200)    NOT NULL,
    start_date      DATE            NOT NULL,
    end_date        DATE            NOT NULL,
    budget          NUMERIC(12,2)   DEFAULT 0,
    travelers       INTEGER         DEFAULT 1,
    starting_point  VARCHAR(200),
    mode_of_travel  VARCHAR(50)     DEFAULT 'Train',
    status          VARCHAR(20)     DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed')),
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_trips_user_id ON trips(user_id);
CREATE INDEX idx_trips_status  ON trips(status);

-- 3. Trip Stops
CREATE TABLE IF NOT EXISTS trip_stops (
    id                  SERIAL PRIMARY KEY,
    trip_id             INTEGER         NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    destination_id      VARCHAR(50)     NOT NULL,
    destination_name    VARCHAR(200)    NOT NULL,
    days                INTEGER         DEFAULT 1,
    "order"             INTEGER         DEFAULT 0
);

CREATE INDEX idx_trip_stops_trip_id ON trip_stops(trip_id);

-- 4. Itinerary Items
CREATE TABLE IF NOT EXISTS itinerary_items (
    id              SERIAL PRIMARY KEY,
    trip_id         INTEGER         NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    day             INTEGER         NOT NULL,
    time            VARCHAR(20)     NOT NULL,
    title           VARCHAR(200)    NOT NULL,
    description     TEXT,
    activity_type   VARCHAR(30)     DEFAULT 'activity' CHECK (activity_type IN ('travel', 'stay', 'food', 'activity')),
    expense_amount  NUMERIC(10,2)   DEFAULT 0
);

CREATE INDEX idx_itinerary_trip_id ON itinerary_items(trip_id);

-- 5. Packing Items
CREATE TABLE IF NOT EXISTS packing_items (
    id              SERIAL PRIMARY KEY,
    trip_id         INTEGER         NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    name            VARCHAR(200)    NOT NULL,
    category        VARCHAR(50)     DEFAULT 'Essentials',
    quantity        INTEGER         DEFAULT 1,
    is_packed       BOOLEAN         DEFAULT FALSE,
    is_mandatory    BOOLEAN         DEFAULT FALSE,
    notes           TEXT,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_packing_trip_id ON packing_items(trip_id);

-- 6. Community Posts
CREATE TABLE IF NOT EXISTS posts (
    id              SERIAL PRIMARY KEY,
    user_id         INTEGER         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title           VARCHAR(300)    NOT NULL,
    description     TEXT            NOT NULL,
    location        VARCHAR(200),
    activity_type   VARCHAR(50),
    budget_range    VARCHAR(50),
    travel_date     DATE,
    rating          NUMERIC(2,1),
    tags            TEXT,
    images          TEXT,
    is_published    BOOLEAN         DEFAULT TRUE,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_posts_user_id ON posts(user_id);

-- 7. Comments
CREATE TABLE IF NOT EXISTS comments (
    id              SERIAL PRIMARY KEY,
    post_id         INTEGER         NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id         INTEGER         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content         TEXT            NOT NULL,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_comments_post_id ON comments(post_id);

-- 8. Likes (unique per user per post)
CREATE TABLE IF NOT EXISTS likes (
    id              SERIAL PRIMARY KEY,
    post_id         INTEGER         NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id         INTEGER         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_like UNIQUE (post_id, user_id)
);

CREATE INDEX idx_likes_post_id ON likes(post_id);

-- 9. Expenses
CREATE TABLE IF NOT EXISTS expenses (
    id              SERIAL PRIMARY KEY,
    trip_id         INTEGER         NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    name            VARCHAR(200)    NOT NULL,
    category        VARCHAR(50)     DEFAULT 'Other',
    amount          NUMERIC(12,2)   NOT NULL DEFAULT 0,
    date            DATE,
    payment_method  VARCHAR(50)     DEFAULT 'Cash',
    notes           TEXT,
    receipt_url     VARCHAR(500),
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_expenses_trip_id ON expenses(trip_id);
CREATE INDEX idx_expenses_category ON expenses(category);
