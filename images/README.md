# photos go here

Drop your photos in this folder using these exact filenames, or change the `img` paths in `data.js` to match whatever you name them.

| file | where it shows up |
| --- | --- |
| `mall-*.jpg` | the four grapevine mall pages (done) |
| `proposal-*.jpg`, `library-selfie.jpg` | library date 1, the hoco proposal (done) |
| `library.jpg` | library date 2, still needed |
| `hoco.jpg` | homecoming, still needed |
| `og.jpg` | the preview picture when you text the link (see below) |

If a photo is missing, the page shows a "photo goes here" box with the filename it's looking for, so you can tell what's still empty.

## tips

- Timeline photos get cropped to a 4:5 portrait, so keep faces near the middle.
- Around 1000px on the long side is plenty. Aim for under 300KB each so it loads fast on her phone.
- iPhone photos are often `.heic`. Export or convert them to `.jpg` first, browsers won't show heic.
- Adding more entries? Add the photo here and a new object in the `timeline` array in `data.js`.

## the link preview image (`og.jpg`)

This is the picture that shows up in the iMessage preview. Make it 1200 x 630px.

iMessage needs the full web address, not a relative path. After you deploy, change this line in `index.html` to your real URL:

```html
<meta property="og:image" content="https://your-site.netlify.app/images/og.jpg">
```

Also add `<meta property="og:url" content="https://your-site.netlify.app/">` next to it.
