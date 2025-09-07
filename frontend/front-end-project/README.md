PROJECT TITLE
.Restaurant Mern APP

SUMMARY OF THE PROJECT
A simple full stack MERN app where users can sign up/sign in,sign out, view restaurants, see details, and create their own reviews. Restaurant create/update/delete is reserved for the maintainer (via an admin key). This project was built to demonstrate CRUD functionality, user authentication, front-end/back-end intergration.


FEATURES
User Authentication (sign up / sign in with JWT)  
Restaurants – list all, view details  
Reviews – users can add reviews to restaurants  
opening hours – stored as an embedded schema in each restaurant  
Crud Operations- create, edit, delete, update restaurants & reviews  
Frontend Styling with React + Tailwind 

Getting started
clone the repo. git clone (https://github.com/Hamza-M-20/MERN-PROJECT-3.git)

Backend
cd backend
npm i

create backend/.env
MONGODB_URI
JWT_SECRET
ADMIN_API_KEY
PORT=3000

RUN
npm run dev

Frontend 
cd frontend/front-end-project
npm i

Create frontend/front-end-project/.env
VITE_BACK_END_SERVER_URL=http://localhost:3000/restaurant

RUN
npm run dev
 open http://localhost:5173





Tech Stack 

Frontend
- React (Vite setup)  
- React Router  
- Context API (user state)  
- Tailwind CSS / Bulma  

Backend 
- Node.js + Express  
- MongoDB + Mongoose  
- JWT + Bcrypt for authentication  

USAGE
visit the home page. sign-up if you dont already have an account or sign in.
On the Main page, there is links via Nav Bar, view restaurant list once you click on the restaurant link.
select one of the restaurants, and get all details about it.

USER STORIES
User Stories
. As a user i want to be easily to sign up for an account 
. AAU it should be easy to sign-in and sign-out of my account
.AAU  i should be able to click on restaurants to display all the restaurants
on list, clicking on any restaurant, should show all details about the 
restaurant.
.AAU when i sign-in i should see a welcome message with my name on the main page.
.AAU it should be easy to add and edit my reviews/comments.
.AAU i want to stay signed in even when the page refreshes, i shouldn't have to be signed out.
. AAU before sign-up for an account i should be able to see what the page
i have visited is all about on the home page. 
.AAU  when i sign-in, i should be able to see all the different restaurants on the 
app and all details about them.

stretch goals
. Users should be able to make/place orders from their favorite restaurants
.Dark mode toggle for users who prefer low light UI.
. users will be able to track their orders in real time till its delivered.
.users will be able to sign-in into their accounts using face ID.
.users who arent satisfied with the choice of order should be able to return it at no extra cost.
.show users recommended restaurants or meals based on their past orders.
.let users bookmark their favorite restaurants/dishes for quick re-ordering.
.intergrate multiple payment options like apple pay, googlr pay or paypal in addition to credit 
cards.
.launch a rewards loyalty program for users for each order that can be redeemed for 
discounts.

PLANNING AND DESIGN
I used Excali draw for my user stories and wire frame.
https://excalidraw.com/#json=T8iYPYS4bXpnq7HXKN_JJ,mU-nDQrtneFRI7PzarrVsw

Entity Relationship Diagram i used Lucid charts ERD
https://lucid.app/lucidchart/5e93813c-462b-4d8f-86c3-05a322ad4148/edit?viewport_loc=-202%2C-402%2C1581%2C918%2C0_0&invitationId=inv_73b05dd3-d0b3-49fd-b37f-1f69b3612127