"""
Traveloop Database Seeder
=========================
Connects to the Neon PostgreSQL cloud database, creates all tables,
and seeds demo users, trips, itineraries, packing items, expenses,
community posts, comments, and likes.

Run:  python seed_db.py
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
from datetime import date, datetime


def seed():
    app = create_app('dev')
    with app.app_context():
        print("🗑️  Dropping all existing tables...")
        db.drop_all()
        print("🏗️  Creating fresh tables...")
        db.create_all()

        # ════════════════════════════════════════════
        # 1. USERS
        # ════════════════════════════════════════════
        print("👤 Seeding users...")

        admin = User(
            full_name='Admin Traveloop',
            email='admin@traveloop.com',
            phone='+91 90000 00001',
            role='ADMIN',
            avatar='https://i.pravatar.cc/150?u=admin',
            bio='Platform administrator & travel enthusiast.',
            location='Mumbai, India'
        )
        admin.set_password('admin@123')

        alice = User(
            full_name='Alice Sharma',
            email='alice@example.com',
            phone='+91 98765 43210',
            role='USER',
            avatar='https://i.pravatar.cc/150?u=alice',
            bio='Solo traveler & photography lover. Chasing sunsets since 2019.',
            location='Delhi, India'
        )
        alice.set_password('alice@123')

        john = User(
            full_name='John Patel',
            email='john@example.com',
            phone='+91 87654 32109',
            role='USER',
            avatar='https://i.pravatar.cc/150?u=john',
            bio='Weekend explorer, food blogger, and mountain addict.',
            location='Bangalore, India'
        )
        john.set_password('john@123')

        emma = User(
            full_name='Emma Wilson',
            email='emma@example.com',
            phone='+91 76543 21098',
            role='USER',
            avatar='https://i.pravatar.cc/150?u=emma',
            bio='Adventure seeker. Trekked 15 peaks so far. Next stop: Himalayas.',
            location='Pune, India'
        )
        emma.set_password('emma@123')

        mike = User(
            full_name='Michael Brown',
            email='mike@example.com',
            phone='+91 65432 10987',
            role='USER',
            avatar='https://i.pravatar.cc/150?u=mike',
            bio='Digital nomad. Working from beaches & cafes since 2020.',
            location='Chennai, India',
            is_active=False  # Suspended account for demo
        )
        mike.set_password('mike@123')

        demo = User(
            full_name='Demo User',
            email='demo@traveloop.com',
            phone='+91 99999 00000',
            role='USER',
            avatar='https://i.pravatar.cc/150?u=demo',
            bio='Just here to explore the app!',
            location='Hyderabad, India'
        )
        demo.set_password('demo@123')

        db.session.add_all([admin, alice, john, emma, mike, demo])
        db.session.flush()
        print(f"   ✅ Created {6} users")

        # ════════════════════════════════════════════
        # 2. TRIPS
        # ════════════════════════════════════════════
        print("🗺️  Seeding trips...")

        trip1 = Trip(
            user_id=alice.id,
            name='Rajasthan Heritage Tour',
            start_date=date(2026, 4, 10),
            end_date=date(2026, 4, 15),
            budget=35000, travelers=2,
            starting_point='Delhi',
            mode_of_travel='Train',
            status='completed'
        )
        trip2 = Trip(
            user_id=alice.id,
            name='Kerala Backwaters Escape',
            start_date=date(2026, 6, 1),
            end_date=date(2026, 6, 5),
            budget=28000, travelers=1,
            starting_point='Mumbai',
            mode_of_travel='Flight',
            status='upcoming'
        )
        trip3 = Trip(
            user_id=john.id,
            name='Goa Beach Vacation',
            start_date=date(2026, 5, 5),
            end_date=date(2026, 5, 9),
            budget=42000, travelers=4,
            starting_point='Bangalore',
            mode_of_travel='Train',
            status='ongoing'
        )
        trip4 = Trip(
            user_id=emma.id,
            name='Manali Adventure Trek',
            start_date=date(2026, 7, 15),
            end_date=date(2026, 7, 20),
            budget=55000, travelers=3,
            starting_point='Delhi',
            mode_of_travel='Bus',
            status='upcoming'
        )
        trip5 = Trip(
            user_id=demo.id,
            name='Weekend in Rishikesh',
            start_date=date(2026, 6, 20),
            end_date=date(2026, 6, 22),
            budget=12000, travelers=2,
            starting_point='Delhi',
            mode_of_travel='Bus',
            status='upcoming'
        )

        db.session.add_all([trip1, trip2, trip3, trip4, trip5])
        db.session.flush()
        print(f"   ✅ Created {5} trips")

        # ════════════════════════════════════════════
        # 3. TRIP STOPS
        # ════════════════════════════════════════════
        print("📍 Seeding trip stops...")
        stops = [
            TripStop(trip_id=trip1.id, destination_id='jaipur', destination_name='Jaipur', days=3, order=0),
            TripStop(trip_id=trip1.id, destination_id='varanasi', destination_name='Varanasi', days=2, order=1),
            TripStop(trip_id=trip2.id, destination_id='munnar', destination_name='Munnar', days=3, order=0),
            TripStop(trip_id=trip3.id, destination_id='goa', destination_name='Goa', days=4, order=0),
            TripStop(trip_id=trip4.id, destination_id='manali', destination_name='Manali', days=5, order=0),
            TripStop(trip_id=trip5.id, destination_id='rishikesh', destination_name='Rishikesh', days=2, order=0),
        ]
        db.session.add_all(stops)
        db.session.flush()
        print(f"   ✅ Created {len(stops)} stops")

        # ════════════════════════════════════════════
        # 4. ITINERARY ITEMS
        # ════════════════════════════════════════════
        print("📅 Seeding itinerary items...")
        itinerary = [
            # Trip 1 — Rajasthan
            ItineraryItem(trip_id=trip1.id, day=1, time='09:00 AM', title='Train to Jaipur',
                          description='Rajdhani Express from Delhi', activity_type='travel', expense_amount=1200),
            ItineraryItem(trip_id=trip1.id, day=1, time='02:00 PM', title='Check-in at Hotel Rajputana',
                          description='Heritage hotel near City Palace', activity_type='stay', expense_amount=3500),
            ItineraryItem(trip_id=trip1.id, day=1, time='04:00 PM', title='Amer Fort Visit',
                          description='Guided tour of the magnificent fort', activity_type='activity', expense_amount=500),
            ItineraryItem(trip_id=trip1.id, day=2, time='08:00 AM', title='Breakfast at LMB',
                          description='Traditional Rajasthani thali', activity_type='food', expense_amount=350),
            ItineraryItem(trip_id=trip1.id, day=2, time='10:00 AM', title='City Palace & Hawa Mahal',
                          description='Royal architecture walking tour', activity_type='activity', expense_amount=400),
            ItineraryItem(trip_id=trip1.id, day=2, time='01:00 PM', title='Lunch at Chokhi Dhani',
                          description='Village-themed restaurant', activity_type='food', expense_amount=600),
            ItineraryItem(trip_id=trip1.id, day=3, time='09:00 AM', title='Johari Bazaar Shopping',
                          description='Bangles, textiles, and souvenirs', activity_type='activity', expense_amount=1500),
            ItineraryItem(trip_id=trip1.id, day=4, time='07:00 AM', title='Train to Varanasi',
                          description='Overnight train journey', activity_type='travel', expense_amount=1800),
            ItineraryItem(trip_id=trip1.id, day=5, time='06:00 PM', title='Ganga Aarti',
                          description='Evening prayer ceremony at Dashashwamedh Ghat', activity_type='activity', expense_amount=0),

            # Trip 3 — Goa
            ItineraryItem(trip_id=trip3.id, day=1, time='07:00 AM', title='Flight to Goa',
                          description='Morning flight from Bangalore', activity_type='travel', expense_amount=4500),
            ItineraryItem(trip_id=trip3.id, day=1, time='11:00 AM', title='Resort Check-in',
                          description='Beachside resort in Calangute', activity_type='stay', expense_amount=5000),
            ItineraryItem(trip_id=trip3.id, day=1, time='04:00 PM', title='Baga Beach',
                          description='Relax and water sports', activity_type='activity', expense_amount=800),
            ItineraryItem(trip_id=trip3.id, day=2, time='09:00 AM', title='Old Goa Churches',
                          description='Basilica of Bom Jesus tour', activity_type='activity', expense_amount=200),
            ItineraryItem(trip_id=trip3.id, day=2, time='01:00 PM', title='Seafood Lunch',
                          description="Fresh catch at Martin's Corner", activity_type='food', expense_amount=900),
            ItineraryItem(trip_id=trip3.id, day=3, time='07:00 AM', title='Dudhsagar Falls',
                          description='Jeep safari to the waterfalls', activity_type='activity', expense_amount=2500),
        ]
        db.session.add_all(itinerary)
        db.session.flush()
        print(f"   ✅ Created {len(itinerary)} itinerary items")

        # ════════════════════════════════════════════
        # 5. PACKING ITEMS
        # ════════════════════════════════════════════
        print("🧳 Seeding packing items...")
        packing = [
            PackingItem(trip_id=trip1.id, name='Phone', category='Essentials', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=trip1.id, name='Charger', category='Electronics', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=trip1.id, name='Wallet', category='Essentials', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=trip1.id, name='ID Card', category='Documents', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=trip1.id, name='Tickets', category='Documents', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=trip1.id, name='Power Bank', category='Electronics', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=trip1.id, name='Medicines', category='Medicines', is_packed=True, is_mandatory=True),
            PackingItem(trip_id=trip1.id, name='Sunscreen', category='Toiletries', is_packed=True, is_mandatory=False),
            PackingItem(trip_id=trip1.id, name='Sunglasses', category='Accessories', is_packed=False, is_mandatory=False),
            PackingItem(trip_id=trip1.id, name='Daily Clothes', category='Clothes', quantity=3, is_packed=True, is_mandatory=True),
            PackingItem(trip_id=trip1.id, name='Camera', category='Electronics', is_packed=True, is_mandatory=False),
        ]
        db.session.add_all(packing)
        db.session.flush()
        print(f"   ✅ Created {len(packing)} packing items")

        # ════════════════════════════════════════════
        # 6. EXPENSES
        # ════════════════════════════════════════════
        print("💰 Seeding expenses...")
        expenses = [
            # Trip 1
            Expense(trip_id=trip1.id, name='Train Tickets (Delhi → Jaipur)', category='Transport',
                    amount=2400, date=date(2026, 4, 10), payment_method='UPI', notes='Rajdhani Express 2 tickets'),
            Expense(trip_id=trip1.id, name='Hotel Rajputana (3 nights)', category='Accommodation',
                    amount=10500, date=date(2026, 4, 10), payment_method='Card', notes='Heritage room'),
            Expense(trip_id=trip1.id, name='Amer Fort Entry + Guide', category='Activities',
                    amount=1000, date=date(2026, 4, 10), payment_method='Cash'),
            Expense(trip_id=trip1.id, name='Breakfast at LMB', category='Food',
                    amount=700, date=date(2026, 4, 11), payment_method='Cash', notes='2 thalis'),
            Expense(trip_id=trip1.id, name='City Palace + Hawa Mahal Entry', category='Activities',
                    amount=800, date=date(2026, 4, 11), payment_method='UPI'),
            Expense(trip_id=trip1.id, name='Chokhi Dhani Dinner', category='Food',
                    amount=1200, date=date(2026, 4, 11), payment_method='Card', notes='Cultural dinner'),
            Expense(trip_id=trip1.id, name='Souvenirs from Johari Bazaar', category='Shopping',
                    amount=1500, date=date(2026, 4, 12), payment_method='Cash', notes='Bangles & textiles'),
            Expense(trip_id=trip1.id, name='Return Train', category='Transport',
                    amount=2400, date=date(2026, 4, 15), payment_method='UPI'),
            # Trip 3
            Expense(trip_id=trip3.id, name='Flight to Goa', category='Transport',
                    amount=18000, date=date(2026, 5, 5), payment_method='Card', notes='4 passengers'),
            Expense(trip_id=trip3.id, name='Resort (4 nights)', category='Accommodation',
                    amount=20000, date=date(2026, 5, 5), payment_method='Card'),
            Expense(trip_id=trip3.id, name='Water Sports at Baga', category='Activities',
                    amount=3200, date=date(2026, 5, 5), payment_method='Cash'),
            Expense(trip_id=trip3.id, name='Seafood Lunch', category='Food',
                    amount=3600, date=date(2026, 5, 6), payment_method='UPI'),
        ]
        db.session.add_all(expenses)
        db.session.flush()
        print(f"   ✅ Created {len(expenses)} expenses")

        # ════════════════════════════════════════════
        # 7. COMMUNITY POSTS
        # ════════════════════════════════════════════
        print("📝 Seeding community posts...")
        post1 = Post(
            user_id=alice.id,
            title='My 5-Day Rajasthan Heritage Tour',
            description='An incredible journey through the Pink City! The forts, the food, and the culture — everything was magical. Jaipur truly lives up to its reputation. The sunset from Nahargarh Fort is something you absolutely cannot miss.',
            location='Jaipur, Rajasthan',
            activity_type='Culture',
            budget_range='₹30k-40k',
            travel_date=date(2026, 4, 10),
            rating=4.8,
            tags='rajasthan,jaipur,heritage,forts,culture',
            images='https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800'
        )
        post2 = Post(
            user_id=john.id,
            title="Goa on a Budget — Yes, It's Possible!",
            description="Spent 4 days in Goa with friends and kept the budget under ₹10k per person. Here's how we did it — hostels, local food, and renting a scooter instead of cabs. The secret is to stay in South Goa!",
            location='Goa',
            activity_type='Beach',
            budget_range='₹8k-12k',
            travel_date=date(2026, 5, 5),
            rating=4.5,
            tags='goa,budget,beach,friends,tips',
            images='https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800'
        )
        post3 = Post(
            user_id=emma.id,
            title='Best Trekking Routes Near Manali',
            description="If you love trekking, Manali is paradise. I've compiled my top 5 trails with difficulty levels, gear needed, and estimated time. Hampta Pass is a must for intermediate trekkers!",
            location='Manali, Himachal Pradesh',
            activity_type='Trekking',
            budget_range='₹15k-25k',
            travel_date=date(2026, 3, 20),
            rating=4.9,
            tags='manali,trekking,adventure,mountains,himachal',
            images='https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800'
        )
        post4 = Post(
            user_id=alice.id,
            title='Hidden Street Food Gems in Old Delhi',
            description='Forget the famous restaurants, the real taste of Delhi is in the lanes of Chandni Chowk. Paranthe wali gali is just the beginning — I found 6 stalls that blew my mind.',
            location='Delhi',
            activity_type='Food Tour',
            budget_range='₹500-1500',
            rating=4.9,
            tags='delhi,streetfood,foodie,chandnichowk',
            images='https://images.unsplash.com/photo-1561240178-83f21ca917bb?w=800'
        )

        db.session.add_all([post1, post2, post3, post4])
        db.session.flush()
        print(f"   ✅ Created 4 posts")

        # ════════════════════════════════════════════
        # 8. COMMENTS
        # ════════════════════════════════════════════
        print("💬 Seeding comments...")
        comments = [
            Comment(post_id=post1.id, user_id=john.id, content='This looks amazing! Adding Jaipur to my list. How was the food scene?'),
            Comment(post_id=post1.id, user_id=emma.id, content='I visited Jaipur last year too — the sunset from Nahargarh Fort is unreal!'),
            Comment(post_id=post1.id, user_id=demo.id, content='Great photos! What camera do you use?'),
            Comment(post_id=post2.id, user_id=alice.id, content='Great tips! We spent way too much on our Goa trip. Wish I had read this before.'),
            Comment(post_id=post2.id, user_id=emma.id, content='South Goa is so underrated. Palolem Beach is my favorite!'),
            Comment(post_id=post3.id, user_id=alice.id, content='Hampta Pass is on my bucket list. How difficult is it for beginners?'),
            Comment(post_id=post3.id, user_id=john.id, content='I did this trek last summer. The views are absolutely worth the effort!'),
            Comment(post_id=post4.id, user_id=emma.id, content='Chandni Chowk is heaven for foodies. Great recommendations!'),
        ]
        db.session.add_all(comments)
        db.session.flush()
        print(f"   ✅ Created {len(comments)} comments")

        # ════════════════════════════════════════════
        # 9. LIKES
        # ════════════════════════════════════════════
        print("❤️  Seeding likes...")
        likes = [
            Like(post_id=post1.id, user_id=john.id),
            Like(post_id=post1.id, user_id=emma.id),
            Like(post_id=post1.id, user_id=demo.id),
            Like(post_id=post2.id, user_id=alice.id),
            Like(post_id=post2.id, user_id=emma.id),
            Like(post_id=post2.id, user_id=demo.id),
            Like(post_id=post3.id, user_id=alice.id),
            Like(post_id=post3.id, user_id=john.id),
            Like(post_id=post3.id, user_id=demo.id),
            Like(post_id=post4.id, user_id=john.id),
            Like(post_id=post4.id, user_id=emma.id),
        ]
        db.session.add_all(likes)

        # ════════════════════════════════════════════
        # COMMIT EVERYTHING
        # ════════════════════════════════════════════
        db.session.commit()
        print("\n" + "=" * 55)
        print("✅  DATABASE SEEDED SUCCESSFULLY!")
        print("=" * 55)
        print(f"\n📊 Summary:")
        print(f"   Users:          6")
        print(f"   Trips:          5")
        print(f"   Trip Stops:     {len(stops)}")
        print(f"   Itinerary:      {len(itinerary)}")
        print(f"   Packing Items:  {len(packing)}")
        print(f"   Expenses:       {len(expenses)}")
        print(f"   Posts:           4")
        print(f"   Comments:       {len(comments)}")
        print(f"   Likes:          {len(likes)}")
        print(f"\n🔑 Account Credentials:")
        print(f"   {'Role':<8} {'Name':<20} {'Email':<28} {'Password'}")
        print(f"   {'─'*8} {'─'*20} {'─'*28} {'─'*12}")
        print(f"   {'ADMIN':<8} {'Admin Traveloop':<20} {'admin@traveloop.com':<28} admin@123")
        print(f"   {'USER':<8} {'Alice Sharma':<20} {'alice@example.com':<28} alice@123")
        print(f"   {'USER':<8} {'John Patel':<20} {'john@example.com':<28} john@123")
        print(f"   {'USER':<8} {'Emma Wilson':<20} {'emma@example.com':<28} emma@123")
        print(f"   {'USER':<8} {'Michael Brown':<20} {'mike@example.com':<28} mike@123  (SUSPENDED)")
        print(f"   {'USER':<8} {'Demo User':<20} {'demo@traveloop.com':<28} demo@123")
        print(f"\n🌐 Database: Neon PostgreSQL (neondb)")
        print(f"   Host: ep-cold-bar-aq3zd8ap.c-8.us-east-1.aws.neon.tech")
        print("=" * 55)


if __name__ == '__main__':
    seed()
