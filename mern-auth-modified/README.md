
# MERN Auth (Modified for Assignment)

This repository has been extended to include additional signup fields and social login (Google & LinkedIn) integration.

## Features added
- Signup: full name, email, password, phone, profileImage (URL), country/state/city, DOB, interests, terms checkbox
- Login: email or phone
- Social Login: Google & LinkedIn (via Passport)
- JWT issued after social login and redirect to frontend with token in query string
- Password reset & OTP (existing)

## Run locally

### Server
```
cd server
npm install
# add env variables in server/.env
npm run server
```

### Client
```
cd client
npm install
npm run dev
```

## Important env variables (server/.env)
```
MONGO_URI=your_mongo_uri
JWT_SECRET=your_jwt_secret
EMAIL_USER=...
EMAIL_PASS=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_CALLBACK_URL=http://localhost:4000/api/auth/oauth/google/callback
LINKEDIN_CLIENT_ID=...
LINKEDIN_CLIENT_SECRET=...
LINKEDIN_CALLBACK_URL=http://localhost:4000/api/auth/oauth/linkedin/callback
CLIENT_URL=http://localhost:5173
```

## Notes
- Social login requires valid provider credentials (Google & LinkedIn). After login the backend redirects to the frontend with `?token=...` which your frontend can read to set authentication.
- Profile image upload as file storage is not implemented; use an image URL for profileImage or extend with S3/local storage.

