# Teaching Notes

A Hexo blog for the Camera Lab operating systems course. [Read the blog](https://zxh748541.github.io/) or [open the editor](https://app.pagescms.org/github/zxh748541/zxh748541.github.io).

## Publishing

Sign in with the GitHub account that owns this repository. Grant Pages CMS access only to the blog repository. Use **Blog posts** for a new article or **Site profile** for the display name and homepage introduction. Save to the main branch. GitHub Actions rebuilds and publishes the site after each change.

The site opens in English. Use the Chinese fields for the translated title, summary, topic and article. Each item falls back to English if you leave its Chinese field blank. Lesson links open the player in the reader’s selected language. Students use the class code to access course materials.

The Markdown articles are in `source/_posts`. Each has a title, date, optional topic, summary and lesson ID. Set lesson to `s03` for the Week 3 story, `gL1` for the full first lab, or leave it blank for an unrelated post. Use a unique filename for each post.

All published content and source files in this repository are public. Keep credentials, class codes, student records, grades and answer keys out of this project. The encrypted videos and presentations are managed separately.

## Local build

Use Node.js 24 and run `npm ci --ignore-scripts` followed by `npm run build`. The output is in `public/` and includes an Atom feed.
