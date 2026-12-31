# vaibhavsinghh.in

Built with [Astro](https://astro.build), served by a Cloudflare Worker.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site at `localhost:4321`, drafts included |
| `npm run check` | Checks types and post frontmatter |
| `npm run build` | Builds the site into `dist/`, drafts left out |
| `npm run deploy` | Builds and publishes to vaibhavsinghh.in |

## Add a post

Create `src/content/blog/my-post.md`. The file name becomes the address: `/blog/my-post/`.

```md
---
title: My post
description: One sentence, shown in lists and link previews.
date: 2027-01-01
draft: true
---

Write here.
```

Remove `draft: true` to publish it on the next deploy. Name the file `.mdx` to use components inside the post.

## Add a project

Create a file in `src/content/projects/` with the same fields, plus optional `demo` and `code` links.
