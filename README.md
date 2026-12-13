# My Websites

Is folder me 4 alag-alag website hain. Har ek apne folder me hai aur bilkul alag chal sakti hai.

| Folder | Website | Kya hai |
|---|---|---|
| `portfolio/` | Portfolio | About, skills, projects, contact form |
| `business-shop/` | Business / Shop | Services, products (filter), reviews, timings, WhatsApp order |
| `youtube-creator/` | YouTube / Creator | Channel stats, videos (popup player), playlists, brand collab form |
| `blog/` | Blog | Post list, search, category filter, sample post, about page |

`index.html` (is folder ka) sab websites ka ek menu page hai.

Sab kuch sirf **HTML + CSS + JavaScript** me hai — koi install ya build ki zaroorat nahi.

## Kaise kholein

`index.html` par double-click kariye — browser me khul jayegi.

## Kya-kya badalna hai (apni website banane ke liye)

Har folder me 3 main files hain:

- `index.html` — saara text (naam, headings, products, posts). "Your Name", "Shop Name", "Channel Name", "Blog Name" ko apne naam se badliye.
- `style.css` — rang aur design. Upar `:root { ... }` me colors badalne se poori website ka rang badal jayega.
- `script.js` — buttons aur forms ka kaam. Upar wali lines me apni details daaliye:
  - **portfolio**: `MY_EMAIL`
  - **business-shop**: `WHATSAPP_NUMBER` (jaise `919876543210`) — `index.html` me bhi `wa.me/...` links badliye
  - **youtube-creator**: `BUSINESS_EMAIL`; `index.html` me har video ke `data-id` me YouTube video ID daaliye
  - **blog**: naya post banane ke liye `blog/posts/pehla-post.html` copy karke rename kariye, aur `blog/index.html` me uska `<article>` jodiye

Photos lagane ke liye har folder me `images/` folder bana kar photo rakhiye aur `<img src="images/photo.jpg" alt="...">` use kariye.

## GitHub par daalna

```powershell
git config --global user.name "Aapka Naam"
git config --global user.email "aapka-github-email@example.com"
git add .
git commit -m "Add 4 website templates"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

## Free me live kariye (GitHub Pages)

1. GitHub repo → **Settings → Pages**
2. Source: **Deploy from a branch**, Branch: `main`, folder: `/ (root)` → Save
3. 1–2 minute baad website yahan milegi:
   - `https://USERNAME.github.io/REPO/` — menu page
   - `https://USERNAME.github.io/REPO/portfolio/`
   - `https://USERNAME.github.io/REPO/business-shop/`
   - `https://USERNAME.github.io/REPO/youtube-creator/`
   - `https://USERNAME.github.io/REPO/blog/`

Agar kisi ek website ko alag domain par chahiye, to us folder ko alag repo me daal kar wahi steps follow kariye (ya Netlify / Vercel par folder drag-and-drop kariye).
