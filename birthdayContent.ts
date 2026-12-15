/**
 * Easy-to-edit birthday finale & asset configuration for Retal's Little World.
 * You can change the letter text, portrait image path, or final caption here
 * without altering any layout or component code.
 */

const BASE_URL = import.meta.env.BASE_URL;

export const CHARACTER_ASSETS = {
  // Original attached character images (outer white background is automatically removed on load)
  buttercup: `${BASE_URL}assets/aistudio/1c381f11b6bec076a4494d84d9d0c00a_cdab189e.jpg`,
  rainbowDash: `${BASE_URL}assets/aistudio/21cf30d80f0092d77ff276b33a2b3a2b_8478f8b5.jpg`,
};

export const FINAL_SURPRISE_CONTENT = {
  portraitImageUrl: `${BASE_URL}assets/aistudio/c20f637c72922fa2d20362d8bac3bc9a_2_c9572082.jpg`,

  letter: {
    en: {
      salutation: '',
      paragraphs: [
        'Another year of you and another year to make beautiful memories💕 I hope life surprises you in the loveliest ways and that all your wishes come true. I hope you never run out of things to look forward to and that this year brings you so many reasons to smile.',
        'You deserve a year as wonderful as you are, Re!🥺🎀',
      ],
      signature: '',
    },
    ar: {
      salutation: '',
      paragraphs: [
        'Another year of you and another year to make beautiful memories💕 I hope life surprises you in the loveliest ways and that all your wishes come true. I hope you never run out of things to look forward to and that this year brings you so many reasons to smile.',
        'You deserve a year as wonderful as you are, Re!🥺🎀',
      ],
      signature: '',
    },
  },

  portraitCaption: {
    en: 'MAY ALL THE LOVELY THINGS FIND YOU🌷',
    ar: 'MAY ALL THE LOVELY THINGS FIND YOU🌷',
  },
};
