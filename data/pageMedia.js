// =====================================================================
//  Pictures for the private stats pages (getmargin.fun/pages/<slug>).
//  Kept apart from data/pages.js so the verified numbers never get touched.
//
//  avatar:   profile picture, put the file in public/pages/<slug>/avatar.jpg
//  verified: true shows the blue verified badge next to the handle (only if the account really is verified)
//  posts:  recent posts for the carousel. Save each one as an image in
//          public/pages/<slug>/ (square or 4:5 screenshots work best) and list it here,
//          in the order they show on the profile (pinned first). Add "href" to open the post on Instagram:
//          { src: "/pages/<slug>/post-01.jpg", href: "https://www.instagram.com/p/XXXX/" }
//          Leave posts empty and the carousel is hidden.
//  Only use posts from the page itself. No sponsored posts that show a client's brand,
//  no adult, sex or nudity topics, and keep the same number of posts on every page.
// =====================================================================

export const PAGE_MEDIA = {
  cursednews4u: {
    avatar: "/pages/cursednews4u/avatar.jpg",
    verified: true,
    posts: [
      { src: "/pages/cursednews4u/post-01.jpg" },
      { src: "/pages/cursednews4u/post-02.jpg" },
      { src: "/pages/cursednews4u/post-03.jpg" },
      { src: "/pages/cursednews4u/post-04.jpg" },
      { src: "/pages/cursednews4u/post-05.jpg" },
      { src: "/pages/cursednews4u/post-06.jpg" },
    ],
  },
  arrested: {
    avatar: "/pages/arrested/avatar.jpg",
    verified: true,
    posts: [
      { src: "/pages/arrested/post-01.jpg" },
      { src: "/pages/arrested/post-02.jpg" },
      { src: "/pages/arrested/post-03.jpg" },
      { src: "/pages/arrested/post-04.jpg" },
      { src: "/pages/arrested/post-05.jpg" },
      { src: "/pages/arrested/post-06.jpg" },
    ],
  },
};
