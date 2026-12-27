export type Language = 'en' | 'ar';
export type Page = 'author' | 'book';

export const author = {
  en: 'Eslam Anwar',
  ar: 'إسلام أنور',
  email: 'eslamdarwish2027@gmail.com',
};

export const book = {
  title: 'أنا ونعيم الجهل',
  transliteration: 'Ana wa Na’im al-Jahl',
  translation: 'Me and the Bliss of Ignorance',
  synopsis: {
    en: 'Ana wa Na’im al-Jahl is the first book by Egyptian author Eslam Anwar. Written in Arabic, it explores the excuses we make for ourselves through a narrator who defends his own rights while taking them from others.',
    ar: 'في كتابه الأول «أنا ونعيم الجهل»، يتأمل الكاتب المصري إسلام أنور كيف نبرّر لأنفسنا ما نُدينه في الآخرين. يتمسّك الراوي بحقوقه، ثم يعترف بأنه يعرف كيف يسلب غيره حقّه.',
  },
};

const slug = 'books/ana-wa-naim-al-jahl/';
export const paths = {
  author: { en: '', ar: 'ar/' },
  book: { en: slug, ar: 'ar/' + slug },
};

export function metadata(page: Page, lang: Language) {
  const arabic = lang === 'ar';
  if (page === 'author') {
    return {
      headline: arabic ? author.ar + ' | كاتب مصري ومؤلف «' + book.title + '»'
        : author.en + ' | Egyptian Author of ' + book.title,
      description: arabic
        ? 'الموقع الرسمي للكاتب المصري إسلام أنور، مؤلف «أنا ونعيم الجهل». تعرّف على كتابه الأول، واقرأ مقتطفات من الغلاف الخلفي وتواصل مع الكاتب.'
        : 'Meet Eslam Anwar (إسلام أنور), Egyptian author of أنا ونعيم الجهل. Read an excerpt from his debut book in Arabic or English and contact the author.',
    };
  }
  return {
    headline: arabic ? 'كتاب ' + book.title + ' لإسلام أنور | نبذة ومعنى العنوان'
      : book.title + ' (' + book.transliteration + ') | ' + author.en,
    description: arabic
      ? 'ما موضوع كتاب «أنا ونعيم الجهل» لإسلام أنور؟ تعرّف على الراوي، ومعنى العنوان، ودلالة الخيوط على الغلاف، واقرأ مقتطفًا من نص الغلاف الخلفي.'
      : 'Explore Ana wa Na’im al-Jahl (أنا ونعيم الجهل), Eslam Anwar’s Arabic debut. Learn what the title means, who is speaking and how the cover relates to the story.',
  };
}
