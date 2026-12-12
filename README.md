# Pranayanila ❤️
React + Vite + Framer Motion + Lucide.

## Run
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # open the printed http://localhost address
    npm run build     # production files in dist/
    npm run preview

## Add the song
The song is included at `public/music/pranayanila.mp3`; replace that file to change it.
The site tries to play on opening; browsers that block this start it when the letter is tapped. Edit the letter in `src/data.js`.

## Customise
Story text: `src/data.js`. Photos: `public/images/1.jpeg` to `10.jpeg`.

## Deploy
GitHub (keep the repository **private**, it holds personal photos):

    git init && git add . && git commit -m "Pranayanila"
    git branch -M main
    git remote add origin <your-repo-url>
    git push -u origin main

Vercel: Add New Project, import the repo, keep the Vite preset, Deploy.
The deployed site is reachable by anyone with its link, including the photos and song.
Only publish audio you have the right to share.
