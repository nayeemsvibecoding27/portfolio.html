// Lists every MP4 in public/projects/ai-videos into data/videos.json. Your edits there are kept.
import fs from "node:fs";
const dir = "public/projects/ai-videos", out = "data/videos.json";
fs.mkdirSync(dir, { recursive: true });
const old = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : [];
const rules = [["Healthcare", /health|clinic|lab|medical|microtech/i], ["Insurance", /insurance|policy|\blic\b/i], ["Promotional Videos", /promo|offer|festival|product/i], ["Business", /business|shop|cafe|mart/i]];
const list = fs.readdirSync(dir).filter((f) => /\.mp4$/i.test(f)).sort().map((file) => {
  const title = file.replace(/\.mp4$/i, "").replace(/[_-]+/g, " ").trim();
  const poster = file.replace(/\.mp4$/i, ".jpg");
  const found = old.find((v) => v.file === file) ?? { file, title, category: rules.find(([, r]) => r.test(title))?.[0] ?? "Other", description: "" };
  return { ...found, poster: fs.existsSync(`${dir}/${poster}`) ? poster : "" };
});
fs.writeFileSync(out, JSON.stringify(list, null, 2) + "\n");
console.log(`${list.length} video(s) listed in ${out}`);
