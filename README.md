# Aditya Chauhan — Portfolio
Next.js App Router, React and Framer Motion. This edition is configured for the existing GitHub repository named Portfolio and GitHub Pages project URL.

## Local development
Extract all files to a folder, open it in VS Code, and run:
```powershell
npm install
npm run dev
```
Open http://localhost:3000. Node.js 22 is recommended.

## Replace the old repository safely
1. In a separate folder, run `git clone https://github.com/adityachauhan4u/Portfolio.git`. Enter the cloned Portfolio folder.
2. Make a backup branch: `git branch backup-old-portfolio` and `git push origin backup-old-portfolio`.
3. In the fresh clone run `git rm -r -- .` (this stages removal of old tracked files but keeps .git and the backup).
4. Copy the contents of this ZIP into the clone, including .github and .gitignore. Do not copy .git from anywhere else. Ensure package.json and app/ are in the repo root.
5. Commit `git add .`, `git commit -m "Replace with Next.js portfolio"` and push `git push origin main`.
6. Go to GitHub repository Settings > Pages > Build and deployment > Source and select GitHub Actions (not Deploy from a branch). On the Actions tab, manually run "Deploy portfolio to GitHub Pages" if needed.
7. Open the URL after deployment: https://adityachauhan4u.github.io/Portfolio/

The GitHub workflow builds the static export using /Portfolio as the base path. If you rename the repo, update PAGES_BASE_PATH in .github/workflows/deploy.yml to the new repo name. The local portfolio guide is a FAQ; no external AI key is required.
