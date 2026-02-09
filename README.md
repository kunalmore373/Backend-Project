# Mini Project - Social Media Backend

A Node.js/Express backend application for a social media platform with user authentication, post creation, and engagement features.

## Features

- **User Authentication**: Register, login, and logout functionality
- **Secure Password Management**: Passwords hashed using bcrypt
- **JWT Authentication**: Token-based authentication for secure routes
- **User Profiles**: View user profile with all created posts
- **Post Management**: Create, edit, and delete posts
- **Post Engagement**: Like and unlike posts
- **Database Integration**: MongoDB for persistent data storage

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Templating**: EJS
- **Authentication**: JWT (jsonwebtoken), bcrypt
- **Middleware**: Cookie Parser, Body Parser

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Miniproject
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start MongoDB**
   - Ensure MongoDB is running on `mongodb://127.0.0.1:27017`
   - The application will automatically connect to the `miniProject` database

4. **Start the server**
   ```bash
   npm start
   ```
   
   The server will run on `http://localhost:3000`

## Project Structure

```
Miniproject/
├── index.js              # Main application entry point
├── package.json          # Project dependencies and metadata
├── model/                # Database schemas
│   ├── user.js          # User model
│   └── post.js          # Post model
└── view/                # EJS template files
    ├── register.ejs     # User registration form
    ├── login.ejs        # User login form
    ├── profile.ejs      # User profile and posts display
    └── edit.ejs         # Post editing form
```

## API Routes

### Authentication Routes

- **GET `/register`** - Render registration form
- **POST `/register`** - Create new user account
- **GET `/login`** - Render login form
- **POST `/login`** - Authenticate user and create session
- **GET `/logout`** - Clear user session and logout

### Post Routes (Requires Authentication)

- **GET `/profile`** - View user profile with all posts
- **POST `/post`** - Create a new post
- **POST `/like/:_id`** - Like/unlike a post
- **GET `/edit/:_id`** - Render post editing form
- **POST `/edit/:_id`** - Update post content

## Usage

1. **Register a new account**
   - Navigate to `/register`
   - Fill in username, name, email, password, and age
   - Account will be created and redirected to login

2. **Login**
   - Navigate to `/login`
   - Enter username and password
   - Successfully logged-in users are redirected to profile

3. **Create Posts**
   - Go to profile page (`/profile`)
   - Fill in post title and content
   - Submit to create post

4. **Interact with Posts**
   - Like posts by clicking the like button
   - Edit your own posts
   - Posts are associated with your user profile

## Dependencies

```json
{
  "bcrypt": "^6.0.0",           // Password hashing
  "cookie-parser": "^1.4.7",    // Parse cookies
  "ejs": "^4.0.1",              // Templating engine
  "express": "^5.2.1",          // Web framework
  "jsonwebtoken": "^9.0.3",     // JWT authentication
  "mongoose": "^9.1.5",         // MongoDB ODM
  "nodemon": "^3.1.11"          // Auto-reload during development
}
```

## Environment Requirements

- Node.js (v14 or higher)
- MongoDB (v4.0 or higher)
- npm or yarn package manager

## Security Notes

- Passwords are hashed using bcrypt with a salt rounds of 10
- Authentication is protected using JWT tokens stored in cookies
- Protected routes verify the JWT token before allowing access
- Always use environment variables for sensitive data in production

## Future Enhancements

- Add user follow/unfollow functionality
- Implement comments on posts
- Add post search and filtering
- User profile customization
- Real-time notifications
- Image upload support for posts

## License

ISC

## Author

Kunal More
