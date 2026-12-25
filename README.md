##  live here. ##
https://purespace-cleaning-ecru.vercel.app
# PureSpace Cleaning (demo website)
React, Vite, Tailwind CSS, Lucide. Fictional business.

## Run locally
Install Node.js 18 or newer, then:

    npm install
    npm run dev      # open the printed link
    npm run build    # production build in dist/

## Upload to GitHub
1. Create an empty repository on github.com.
2. In the project folder:

       git init
       git add .
       git commit -m "PureSpace website"
       git branch -M main
       git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
       git push -u origin main

## Deploy on Vercel
1. vercel.com > Add New > Project > import the repository.
2. Framework: Vite. Build command: `npm run build`. Output: `dist`.
3. Press Deploy. No environment variables are needed.

## Before showing a client
- Images load from Unsplash (internet needed). Check each one; change IDs in `src/data/content.js`.
- "Before" images are simulated. For real jobs, pass `beforeId` to `BeforeAfterSlider` with a matching photo.
- Contacts, testimonials and suburbs are sample content. The form sends nothing.
