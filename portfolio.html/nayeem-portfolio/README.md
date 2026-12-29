# Nayeem portfolio

Run: `npm install`, then `npm run dev` (http://localhost:3000).

## Add a project
Add one object to `projects` in `data/site.ts`. Put media in `public/projects/` and set `image: "/projects/x.jpg"` or `video: "/projects/x.mp4"`. Filters and the details popup update automatically.

## Contact
Fill in `contact` in `data/site.ts`. The form opens the visitor's email app. To receive submissions directly, set `NEXT_PUBLIC_FORM_ENDPOINT` to a form service URL (such as Formspree).

## Profile photo
Replace the placeholder box in the About section of `app/page.tsx`.

## Deploy
Push to GitHub, import the repository in Vercel, deploy.

## AI videos
Put MP4 files in `public/projects/ai-videos/`, then run `npm run dev` (or `npm run videos`). Edit titles, categories and descriptions in `data/videos.json`. Optional thumbnail: a .jpg with the same name as the video.

## Hero
Photo: `public/nayeem.png` (transparent background looks best). Official logos: `public/logos/{capcut,chatgpt,claude,muse,cursor}.png`. Restart or rebuild after adding files.
