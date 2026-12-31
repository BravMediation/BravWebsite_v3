type ArticleImage = { src: string; alt: string };

/** Article photos, by article slug. Articles without one show a plain placeholder. */
export const articleImages: Record<string, ArticleImage | undefined> = {
  // Photo by Vitaly Gariev, Unsplash License: https://unsplash.com/photos/ikUq4DXvB10
  "online-mediation-the-future-of-conflict-resolution": {
    src: "/img/articles/online-conversation.jpg",
    alt: "A woman smiling during a video call on her laptop",
  },
};
