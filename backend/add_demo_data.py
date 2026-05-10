"""
Traveloop — Add demo data to ALL users
=======================================
Adds trips, stops, itinerary, packing, expenses, and posts
for every user so the app feels fully populated.

Run:  python add_demo_data.py
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app import create_app
from extensions import db
from models.user import User
from models.trip import Trip, TripStop, ItineraryItem
from models.packing import PackingItem
from models.community import Post, Comment, Like
from models.expense import Expense
from datetime import date


def seed_extra():
    app = create_app('dev')
    with app.app_context():
        users = {u.email: u for u in User.query.all()}
        alice = users['alice@example.com']
        john  = users['john@example.com']
        emma  = users['emma@example.com']
        mike  = users['mike@example.com']
        demo  = users['demo@traveloop.com']
        admin = users['admin@traveloop.com']

        # ══════════════════════════════════════
        # JOHN — add 2 more trips (he only has Goa ongoing)
        # ══════════════════════════════════════
        print("🗺️  Adding data for John Patel...")

        john_trip2 = Trip(
            user_id=john.id, name='Mumbai Food Crawl Weekend',
            start_date=date(2026, 3, 14), end_date=date(2026, 3, 16),
            budget=15000, travelers=2, starting_point='Bangalore',
            mode_of_travel='Flight', status='completed'
        )
        john_trip3 = Trip(
            user_id=john.id, name='Varanasi Spiritual Retreat',
            start_date=date(2026, 8, 1), end_date=date(2026, 8, 5),
            budget=20000, travelers=1, starting_point='Bangalore',
            mode_of_travel='Train', status='upcoming'
        )
        db.session.add_all([john_trip2, john_trip3])
        db.session.flush()

        db.session.add_all([
            TripStop(trip_id=john_trip2.id, destination_id='mumbai', destination_name='Mumbai', days=2, order=0),
            TripStop(trip_id=john_trip3.id, destination_id='varanasi', destination_name='Varanasi', days=4, order=0),
        ])

        db.session.add_all([
            ItineraryItem(trip_id=john_trip2.id, day=1, time='06:00 AM', title='Flight to Mumbai', description='IndiGo from Bangalore', activity_type='travel', expense_amount=4200),
            ItineraryItem(trip_id=john_trip2.id, day=1, time='11:00 AM', title='Vada Pav at Ashok', description='Best vada pav in Mumbai', activity_type='food', expense_amount=50),
            ItineraryItem(trip_id=john_trip2.id, day=1, time='01:00 PM', title='Crawford Market Food Walk', description='Guided food tour', activity_type='activity', expense_amount=1200),
            ItineraryItem(trip_id=john_trip2.id, day=1, time='07:00 PM', title='Marine Drive Sunset', description='Street food and views', activity_type='activity', expense_amount=300),
            ItineraryItem(trip_id=john_trip2.id, day=2, time='08:00 AM', title='Breakfast at Leopold Cafe', description='Iconic cafe experience', activity_type='food', expense_amount=600),
            ItineraryItem(trip_id=john_trip2.id, day=2, time='12:00 PM', title='Street Food at Mohammad Ali Road', description='Kebabs, nihari, falooda', activity_type='food', expense_amount=450),
        ])

        db.session.add_all([
            Expense(trip_id=john_trip2.id, name='Flight Tickets', category='Transport', amount=8400, date=date(2026, 3, 14), payment_method='Card'),
            Expense(trip_id=john_trip2.id, name='Hotel near Colaba', category='Accommodation', amount=4500, date=date(2026, 3, 14), payment_method='UPI'),
            Expense(trip_id=john_trip2.id, name='Food Crawl Tour', category='Activities', amount=1200, date=date(2026, 3, 14), payment_method='Cash'),
            Expense(trip_id=john_trip2.id, name='Street Food Total', category='Food', amount=1800, date=date(2026, 3, 15), payment_method='Cash'),
        ])

        db.session.add_all([
            PackingItem(trip_id=john_trip2.id, name='Phone', category='Essentials', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=john_trip2.id, name='Camera', category='Electronics', is_packed=True, is_mandatory=False),
            PackingItem(trip_id=john_trip2.id, name='Wallet', category='Essentials', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=john_trip2.id, name='Antacid Tablets', category='Medicines', is_packed=True, is_mandatory=False, notes='For the spicy food!'),
        ])

        # ══════════════════════════════════════
        # EMMA — add 2 trips (she only has Manali upcoming)
        # ══════════════════════════════════════
        print("🗺️  Adding data for Emma Wilson...")

        emma_trip2 = Trip(
            user_id=emma.id, name='Rishikesh Yoga & Rafting',
            start_date=date(2026, 2, 10), end_date=date(2026, 2, 14),
            budget=18000, travelers=2, starting_point='Pune',
            mode_of_travel='Flight', status='completed'
        )
        emma_trip3 = Trip(
            user_id=emma.id, name='Ladakh Bike Expedition',
            start_date=date(2026, 9, 1), end_date=date(2026, 9, 10),
            budget=85000, travelers=1, starting_point='Delhi',
            mode_of_travel='Bus', status='upcoming'
        )
        db.session.add_all([emma_trip2, emma_trip3])
        db.session.flush()

        db.session.add_all([
            TripStop(trip_id=emma_trip2.id, destination_id='rishikesh', destination_name='Rishikesh', days=4, order=0),
            TripStop(trip_id=emma_trip3.id, destination_id='ladakh', destination_name='Leh-Ladakh', days=9, order=0),
        ])

        db.session.add_all([
            ItineraryItem(trip_id=emma_trip2.id, day=1, time='08:00 AM', title='Flight to Dehradun', description='Pune to Dehradun', activity_type='travel', expense_amount=5500),
            ItineraryItem(trip_id=emma_trip2.id, day=1, time='02:00 PM', title='Ashram Check-in', description='Parmarth Niketan Ashram', activity_type='stay', expense_amount=1200),
            ItineraryItem(trip_id=emma_trip2.id, day=1, time='06:00 PM', title='Evening Ganga Aarti', description='Spiritual ceremony at Triveni Ghat', activity_type='activity', expense_amount=0),
            ItineraryItem(trip_id=emma_trip2.id, day=2, time='06:00 AM', title='Sunrise Yoga Session', description='2-hour session on the Ganga bank', activity_type='activity', expense_amount=500),
            ItineraryItem(trip_id=emma_trip2.id, day=2, time='10:00 AM', title='White Water Rafting', description='16 km Grade III-IV rapids', activity_type='activity', expense_amount=1800),
            ItineraryItem(trip_id=emma_trip2.id, day=3, time='09:00 AM', title='Beatles Ashram', description='Explore the abandoned ashram', activity_type='activity', expense_amount=150),
            ItineraryItem(trip_id=emma_trip2.id, day=3, time='03:00 PM', title='Laxman Jhula Walk', description='Iconic suspension bridge', activity_type='activity', expense_amount=0),
        ])

        db.session.add_all([
            Expense(trip_id=emma_trip2.id, name='Flights (2 pax)', category='Transport', amount=11000, date=date(2026, 2, 10), payment_method='Card'),
            Expense(trip_id=emma_trip2.id, name='Ashram Stay (4 nights)', category='Accommodation', amount=4800, date=date(2026, 2, 10), payment_method='UPI'),
            Expense(trip_id=emma_trip2.id, name='Rafting Package', category='Activities', amount=3600, date=date(2026, 2, 11), payment_method='Cash'),
            Expense(trip_id=emma_trip2.id, name='Yoga Classes', category='Activities', amount=1000, date=date(2026, 2, 11), payment_method='Cash'),
            Expense(trip_id=emma_trip2.id, name='Meals (4 days)', category='Food', amount=2400, date=date(2026, 2, 12), payment_method='Cash'),
        ])

        db.session.add_all([
            PackingItem(trip_id=emma_trip2.id, name='Yoga Mat', category='Fitness', is_packed=True, is_mandatory=False),
            PackingItem(trip_id=emma_trip2.id, name='Quick-dry Towel', category='Essentials', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=emma_trip2.id, name='Waterproof Phone Pouch', category='Electronics', is_packed=True, is_mandatory=False, notes='For rafting'),
            PackingItem(trip_id=emma_trip2.id, name='Trekking Shoes', category='Footwear', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=emma_trip2.id, name='Sunscreen SPF 50', category='Toiletries', is_packed=True, is_mandatory=True),
        ])

        # ══════════════════════════════════════
        # MIKE — add trips (even though suspended, he had past trips)
        # ══════════════════════════════════════
        print("🗺️  Adding data for Michael Brown...")

        mike_trip1 = Trip(
            user_id=mike.id, name='Chennai Temple Run',
            start_date=date(2025, 11, 5), end_date=date(2025, 11, 8),
            budget=12000, travelers=1, starting_point='Chennai',
            mode_of_travel='Train', status='completed'
        )
        mike_trip2 = Trip(
            user_id=mike.id, name='Coorg Coffee Estate Stay',
            start_date=date(2026, 1, 20), end_date=date(2026, 1, 23),
            budget=22000, travelers=2, starting_point='Chennai',
            mode_of_travel='Bus', status='completed'
        )
        db.session.add_all([mike_trip1, mike_trip2])
        db.session.flush()

        db.session.add_all([
            TripStop(trip_id=mike_trip1.id, destination_id='chennai', destination_name='Mahabalipuram', days=3, order=0),
            TripStop(trip_id=mike_trip2.id, destination_id='coorg', destination_name='Coorg', days=3, order=0),
        ])

        db.session.add_all([
            ItineraryItem(trip_id=mike_trip1.id, day=1, time='09:00 AM', title='Shore Temple', description='UNESCO World Heritage site', activity_type='activity', expense_amount=100),
            ItineraryItem(trip_id=mike_trip1.id, day=1, time='01:00 PM', title='Lunch at Moonrakers', description='Beach restaurant', activity_type='food', expense_amount=500),
            ItineraryItem(trip_id=mike_trip1.id, day=2, time='08:00 AM', title='Pancha Rathas', description='Five monolithic rock-cut temples', activity_type='activity', expense_amount=50),
            ItineraryItem(trip_id=mike_trip2.id, day=1, time='07:00 AM', title='Bus to Coorg', description='Overnight bus from Chennai', activity_type='travel', expense_amount=1200),
            ItineraryItem(trip_id=mike_trip2.id, day=1, time='03:00 PM', title='Coffee Plantation Tour', description='Learn about Coorg coffee', activity_type='activity', expense_amount=800),
            ItineraryItem(trip_id=mike_trip2.id, day=2, time='06:00 AM', title='Sunrise at Raja Seat', description='Panoramic viewpoint', activity_type='activity', expense_amount=0),
        ])

        db.session.add_all([
            Expense(trip_id=mike_trip1.id, name='Local Transport', category='Transport', amount=800, date=date(2025, 11, 5), payment_method='Cash'),
            Expense(trip_id=mike_trip1.id, name='Guesthouse', category='Accommodation', amount=3000, date=date(2025, 11, 5), payment_method='UPI'),
            Expense(trip_id=mike_trip1.id, name='Food & Snacks', category='Food', amount=2500, date=date(2025, 11, 6), payment_method='Cash'),
            Expense(trip_id=mike_trip2.id, name='Bus Tickets', category='Transport', amount=2400, date=date(2026, 1, 20), payment_method='UPI'),
            Expense(trip_id=mike_trip2.id, name='Estate Homestay', category='Accommodation', amount=9000, date=date(2026, 1, 20), payment_method='Card'),
            Expense(trip_id=mike_trip2.id, name='Plantation Tour', category='Activities', amount=1600, date=date(2026, 1, 21), payment_method='Cash'),
        ])

        # ══════════════════════════════════════
        # DEMO USER — add trips
        # ══════════════════════════════════════
        print("🗺️  Adding data for Demo User...")

        demo_trip2 = Trip(
            user_id=demo.id, name='Jaipur Royal Weekend',
            start_date=date(2026, 3, 1), end_date=date(2026, 3, 3),
            budget=20000, travelers=2, starting_point='Hyderabad',
            mode_of_travel='Flight', status='completed'
        )
        demo_trip3 = Trip(
            user_id=demo.id, name='Goa New Year Bash',
            start_date=date(2026, 12, 29), end_date=date(2027, 1, 2),
            budget=60000, travelers=4, starting_point='Hyderabad',
            mode_of_travel='Flight', status='upcoming'
        )
        db.session.add_all([demo_trip2, demo_trip3])
        db.session.flush()

        db.session.add_all([
            TripStop(trip_id=demo_trip2.id, destination_id='jaipur', destination_name='Jaipur', days=2, order=0),
            TripStop(trip_id=demo_trip3.id, destination_id='goa', destination_name='Goa', days=4, order=0),
        ])

        db.session.add_all([
            ItineraryItem(trip_id=demo_trip2.id, day=1, time='08:00 AM', title='Flight to Jaipur', description='SpiceJet from Hyderabad', activity_type='travel', expense_amount=5500),
            ItineraryItem(trip_id=demo_trip2.id, day=1, time='12:00 PM', title='Hotel Check-in', description='ITC Rajputana', activity_type='stay', expense_amount=6000),
            ItineraryItem(trip_id=demo_trip2.id, day=1, time='03:00 PM', title='City Palace', description='Royal heritage tour', activity_type='activity', expense_amount=500),
            ItineraryItem(trip_id=demo_trip2.id, day=1, time='06:00 PM', title='Nahargarh Fort Sunset', description='Sunset views of the city', activity_type='activity', expense_amount=200),
            ItineraryItem(trip_id=demo_trip2.id, day=2, time='09:00 AM', title='Amer Fort', description='Elephant ride and fort tour', activity_type='activity', expense_amount=1500),
            ItineraryItem(trip_id=demo_trip2.id, day=2, time='02:00 PM', title='Dal Baati Churma Lunch', description='Traditional Rajasthani cuisine', activity_type='food', expense_amount=800),
        ])

        db.session.add_all([
            Expense(trip_id=demo_trip2.id, name='Flights (2 pax)', category='Transport', amount=11000, date=date(2026, 3, 1), payment_method='Card'),
            Expense(trip_id=demo_trip2.id, name='ITC Rajputana (2 nights)', category='Accommodation', amount=12000, date=date(2026, 3, 1), payment_method='Card'),
            Expense(trip_id=demo_trip2.id, name='Fort Entries & Guides', category='Activities', amount=2200, date=date(2026, 3, 1), payment_method='Cash'),
            Expense(trip_id=demo_trip2.id, name='Food & Dining', category='Food', amount=3500, date=date(2026, 3, 2), payment_method='UPI'),
        ])

        db.session.add_all([
            PackingItem(trip_id=demo_trip2.id, name='Phone', category='Essentials', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=demo_trip2.id, name='Charger', category='Electronics', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=demo_trip2.id, name='Sunhat', category='Accessories', is_packed=True, is_mandatory=False),
            PackingItem(trip_id=demo_trip2.id, name='Water Bottle', category='Essentials', is_packed=True, is_mandatory=True),
        ])

        # ══════════════════════════════════════
        # ALICE — add one more trip (she already has 2)
        # ══════════════════════════════════════
        print("🗺️  Adding extra trip for Alice Sharma...")

        alice_trip3 = Trip(
            user_id=alice.id, name='Goa Solo Retreat',
            start_date=date(2025, 12, 20), end_date=date(2025, 12, 25),
            budget=25000, travelers=1, starting_point='Delhi',
            mode_of_travel='Flight', status='completed'
        )
        db.session.add(alice_trip3)
        db.session.flush()

        db.session.add_all([
            TripStop(trip_id=alice_trip3.id, destination_id='goa', destination_name='Goa', days=5, order=0),
        ])
        db.session.add_all([
            ItineraryItem(trip_id=alice_trip3.id, day=1, time='10:00 AM', title='Flight to Goa', description='Delhi to Dabolim', activity_type='travel', expense_amount=6000),
            ItineraryItem(trip_id=alice_trip3.id, day=1, time='03:00 PM', title='Hostel Check-in', description='Zostel South Goa', activity_type='stay', expense_amount=800),
            ItineraryItem(trip_id=alice_trip3.id, day=2, time='07:00 AM', title='Palolem Beach Sunrise', description='Early morning swim', activity_type='activity', expense_amount=0),
            ItineraryItem(trip_id=alice_trip3.id, day=3, time='09:00 AM', title='Scuba Diving', description='Grand Island trip', activity_type='activity', expense_amount=3500),
            ItineraryItem(trip_id=alice_trip3.id, day=4, time='10:00 AM', title='Spice Plantation', description='Tour with lunch included', activity_type='activity', expense_amount=1200),
        ])
        db.session.add_all([
            Expense(trip_id=alice_trip3.id, name='Flight', category='Transport', amount=6000, date=date(2025, 12, 20), payment_method='Card'),
            Expense(trip_id=alice_trip3.id, name='Zostel Stay (5 nights)', category='Accommodation', amount=4000, date=date(2025, 12, 20), payment_method='UPI'),
            Expense(trip_id=alice_trip3.id, name='Scuba Diving', category='Activities', amount=3500, date=date(2025, 12, 22), payment_method='Cash'),
            Expense(trip_id=alice_trip3.id, name='Food (5 days)', category='Food', amount=5000, date=date(2025, 12, 23), payment_method='Cash'),
            Expense(trip_id=alice_trip3.id, name='Scooter Rental', category='Transport', amount=1500, date=date(2025, 12, 20), payment_method='Cash'),
        ])

        # ══════════════════════════════════════
        # EXTRA COMMUNITY POSTS from all users
        # ══════════════════════════════════════
        print("📝 Adding community posts for all users...")

        post_john = Post(
            user_id=john.id,
            title='Mumbai Street Food Map — My Top 10 Spots',
            description='After 48 hours of non-stop eating in Mumbai, here are my absolute favorites. From the legendary vada pav at Ashok Vada Pav to the midnight kebabs at Mohammad Ali Road. Save this list!',
            location='Mumbai', activity_type='Food Tour',
            budget_range='₹500-2000', travel_date=date(2026, 3, 14),
            rating=4.9, tags='mumbai,streetfood,foodie,vadapav,kebabs',
            images='https://images.unsplash.com/photo-1570160897040-30430ef201c3?w=800'
        )
        post_emma2 = Post(
            user_id=emma.id,
            title='Rishikesh: More Than Just Yoga',
            description='Yes, the yoga is incredible. But the white water rafting? The Beatles Ashram? The sunset at Ram Jhula? Rishikesh has layers. Here is my complete 4-day itinerary for adventure + peace.',
            location='Rishikesh, Uttarakhand', activity_type='Adventure',
            budget_range='₹10k-20k', travel_date=date(2026, 2, 10),
            rating=4.7, tags='rishikesh,yoga,rafting,adventure,spiritual',
            images='https://images.unsplash.com/photo-1599233072223-999335ef64cc?w=800'
        )
        post_mike = Post(
            user_id=mike.id,
            title='Working From Coorg — A Digital Nomad Guide',
            description='Fast WiFi, amazing coffee, and misty mountains. Coorg is the perfect remote work destination in India. I spent 3 days at a coffee estate and got more done than a month in the city.',
            location='Coorg, Karnataka', activity_type='Remote Work',
            budget_range='₹15k-25k', travel_date=date(2026, 1, 20),
            rating=4.6, tags='coorg,digitalnomad,coffee,remotework,karnataka',
            images='https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=800'
        )
        post_demo = Post(
            user_id=demo.id,
            title='First-Timer Guide to Jaipur — What I Wish I Knew',
            description='Jaipur overwhelmed me in the best way possible. But there are things I wish someone told me: bargain hard at bazaars, hire a local guide at Amer Fort, and always carry water. Here are all my tips.',
            location='Jaipur, Rajasthan', activity_type='Culture',
            budget_range='₹15k-25k', travel_date=date(2026, 3, 1),
            rating=4.6, tags='jaipur,firsttime,tips,rajasthan,culture',
            images='https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800'
        )
        post_admin = Post(
            user_id=admin.id,
            title='Traveloop Platform Update — New Features!',
            description='Excited to announce expense tracking, itinerary planner, and community sharing are now live on Traveloop! Start planning your next adventure today. We would love your feedback.',
            location='Online', activity_type='Announcement',
            rating=5.0, tags='traveloop,update,features,announcement',
        )

        db.session.add_all([post_john, post_emma2, post_mike, post_demo, post_admin])
        db.session.flush()

        # Cross-user comments and likes on new posts
        db.session.add_all([
            Comment(post_id=post_john.id, user_id=alice.id, content='The kebabs at Mohammad Ali Road are life-changing!'),
            Comment(post_id=post_john.id, user_id=emma.id, content='I need to plan a food trip to Mumbai ASAP.'),
            Comment(post_id=post_emma2.id, user_id=john.id, content='The rafting part sounds epic! What grade rapids?'),
            Comment(post_id=post_emma2.id, user_id=demo.id, content='Adding Rishikesh to my bucket list right now.'),
            Comment(post_id=post_mike.id, user_id=alice.id, content='Coorg coffee is the best. Great recommendation!'),
            Comment(post_id=post_demo.id, user_id=john.id, content='Great tips! Bargaining is an art in Rajasthan 😄'),
            Comment(post_id=post_demo.id, user_id=emma.id, content='The Amer Fort guide tip is so true. Worth every rupee.'),
            Comment(post_id=post_admin.id, user_id=alice.id, content='Love the new features! The expense tracker is super useful.'),
            Comment(post_id=post_admin.id, user_id=john.id, content='Community sharing is my favorite addition. Keep it up!'),
            Comment(post_id=post_admin.id, user_id=demo.id, content='This app is amazing. Thank you team!'),
        ])

        db.session.add_all([
            Like(post_id=post_john.id, user_id=alice.id), Like(post_id=post_john.id, user_id=emma.id), Like(post_id=post_john.id, user_id=demo.id),
            Like(post_id=post_emma2.id, user_id=john.id), Like(post_id=post_emma2.id, user_id=alice.id), Like(post_id=post_emma2.id, user_id=demo.id),
            Like(post_id=post_mike.id, user_id=alice.id), Like(post_id=post_mike.id, user_id=john.id),
            Like(post_id=post_demo.id, user_id=alice.id), Like(post_id=post_demo.id, user_id=john.id), Like(post_id=post_demo.id, user_id=emma.id),
            Like(post_id=post_admin.id, user_id=alice.id), Like(post_id=post_admin.id, user_id=john.id),
            Like(post_id=post_admin.id, user_id=emma.id), Like(post_id=post_admin.id, user_id=demo.id),
        ])

        db.session.commit()

        # Print summary
        print("\n" + "=" * 55)
        print("✅  DEMO DATA ADDED FOR ALL USERS!")
        print("=" * 55)
        for u in User.query.order_by(User.id).all():
            trips = Trip.query.filter_by(user_id=u.id).count()
            posts = Post.query.filter_by(user_id=u.id).count()
            print(f"   {u.full_name:<20} | {trips} trips | {posts} posts | {'🚫 SUSPENDED' if not u.is_active else '✅ Active'}")
        print("=" * 55)


if __name__ == '__main__':
    seed_extra()
