# How to add a video

You do everything on the GitHub website. No apps to install, nothing to code. It takes about five minutes.

You need:

- your video, saved as an **.mp4**, 6MB or smaller (see "Make the file smaller" below)
- a cover picture, tall like the video (optional, but it looks much better)

## Steps

**1. Name your files.** Use small letters and dashes, and describe the video. The cover must have the same name as the video:

- `glow-serum-ai-ugc-ad.mp4`
- `glow-serum-ai-ugc-ad.jpg`

**2. Upload the video.** On GitHub, open the `public` folder, then `videos`. Click **Add file**, then **Upload files**. Drag the mp4 in. Click the green **Commit changes** button.

**3. Upload the cover.** Go to `public`, then `posters`, and upload the picture the same way. A .jpg, .png or .webp all work, at any size. The site shrinks it for you. If you skip this, the fruit shows a blue cover with the title on it.

**4. Open the list.** Go to the `data` folder and click `videos.json`. Click the **pencil** at the top right.

**5. Copy one entry and paste it at the end.** An entry runs from `{` to `}`. Paste it after the last one, just before the `]`, and **put a comma after the `}` that is now second to last**. It should look like this:

```json
    {
      "title": "The video that was last before",
      "brand": "Some Brand",
      "category": "AI UGC",
      "file": "old-video.mp4",
      "description": "One honest line."
    },
    {
      "title": "Glow Serum Morning Routine",
      "brand": "Glow Co",
      "category": "AI UGC",
      "file": "glow-serum-ai-ugc-ad.mp4",
      "description": "A skincare routine ad that shows the serum texture up close."
    }
  ]
}
```

**6. Click Commit changes.** That is it. The site rebuilds itself and your new fruit is live in about 1 to 3 minutes.

## What each line means

| Line | What to write |
| --- | --- |
| `title` | The name of the video. Every title must be different. |
| `brand` | The brand it is for. If you made it for yourself, write something honest like `Concept piece`. |
| `category` | Exactly one of `AI UGC`, `Product Ad`, `Micro-Drama`, `Static`. Skincare or haircare goes in the title or description. |
| `file` | The mp4 name, spelled exactly the same, capital letters included. |
| `description` | One honest line. Google and link previews show this. |

Lines you can add if you want them:

| Line | What it does |
| --- | --- |
| `"embedUrl": "https://youtu.be/..."` | Use this **instead of** `file` to play an unlisted YouTube video. Its cover picture is named after the title: "Glow Serum Routine" uses `glow-serum-routine.jpg`. |
| `"featured": true` | On phones, this video shows in the first group of 12. |
| `"seat": 3` | Pins the video to fruit number 3. Seat 1 is the best spot, 30 the last. |
| `"hidden": true` | Takes the video off the site without deleting it. |
| `"date": "2027-01-31"` | The day you published it (year-month-day). Helps Google. |

`true`, `false` and numbers have **no** quote marks. The running time is read from the mp4 by itself. For a YouTube video you can add `"duration": 22` (seconds).

A still image ad? Export it as an mp4 of about 5 seconds and use the category `Static`.

## Where the fruit goes

You never place fruit by hand. Videos take seats in the same order as the list, best seat first. Your 13th video takes seat 13.

- **Up to 12 videos:** big fruit. **13 to 20:** medium. **21 to 30:** smaller, so they all fit.
- **On phones** the tree shows 12 at a time. From the 13th video a **Shake the tree** button brings down the next ones.
- **From the 31st video** a second tree grows by itself, called Season 2, with Season 1 and Season 2 buttons.
- The numbered list always shows every video.

To move a video to a better spot, move its entry higher in the list, or give it a `seat`.

## If something goes wrong

**Your live site is safe.** If there is a mistake in the list, the new version does not go out and visitors keep seeing the old one.

1. In Cloudflare, open **Workers & Pages**, your site, then the newest deployment marked failed. Open its build log.
2. Look for "The site was NOT updated". Under it, in plain words, is the entry with the problem and how to fix it.
3. Edit `videos.json` again, fix it, and commit. It rebuilds.

The usual causes:

- a missing comma between two entries, or an extra comma after the last one
- the file name in the list does not match the uploaded file
- curly quotes (“ ”) in place of straight ones ("). This happens when you type the entry in Word, Notes or WhatsApp and paste it in
- the video is over 20MB

Can't find the mistake? Open `videos.json`, click **History**, open the last version that worked, copy it all, and paste it over the current one.

## Make the file smaller

Aim for **6MB or less**. The limit is 20MB. Smaller starts faster on phones.

- **CapCut:** export at 720p, 30fps, and pick the lower bitrate.
- **HandBrake** (free, for computers): open the video, choose the preset **Fast 720p30**, tick **Web Optimized**, set the quality slider to about 26, and press Start.

## Swapping out the TODO videos

The 12 videos on the site now are stand-ins. For each one, upload your real video and cover, then change `title`, `brand`, `file` and `description`. Take the word TODO out: until you do, Google is told to skip that video's page. Afterwards you can delete `01.mp4` to `12.mp4` and `01.jpg` to `12.jpg`.
