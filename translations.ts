import { Language, StageId, ToolId } from '../types/game';

interface TranslationBundle {
  stageTitles: Record<StageId, string>;
  hud: {
    stageLabel: string;
    bag: string;
    help: string;
    back: string;
    next: string;
    langToggle: string;
    soundOn: string;
    soundOff: string;
    close: string;
    levelCompleted: string;
    bagTitle: string;
    bagEmpty: string;
    bagLockedSlot: string;
    helpTitle: string;
  };
  tools: Record<
    ToolId,
    {
      name: string;
      description: string;
    }
  >;
  stage1: {
    chooseLanguageTitle: string;
    chooseLanguageSub: string;
    englishBtn: string;
    arabicBtn: string;
    welcome: string;
    subtitle: string;
    openSurprise: string;
    areYouReady: string;
    letsPlay: string;
    continueAdventure: string;
  };
  stage2: {
    title: string;
    tapCake: string;
    nextLevel: string;
    candlesRemaining: (left: number) => string;
    helpText: string;
  };
  stage3: {
    title: string;
    findStars: string;
    starsCounter: (count: number) => string;
    foundStarToast: string;
    allCollected: string;
    gateOpen: string;
    rainbowHints: string[];
    nextClueBtn: string;
    buttercupBubble: string;
    revealStarBtn: string;
    buttercupHelping: string;
    helpText: string;
  };
  stage4: {
    title: string;
    chooseSurprise: string;
    openAllThree: string;
    allCollected: string;
    helpText: string;
  };
  stage5: {
    title: string;
    wrongChoice: string;
    challenge1Title: string;
    challenge1Prompt: string;
    challenge1Hint: string;
    challenge1Done: string;
    challenge2Title: string;
    challenge2Prompt: string;
    challenge2Hint: string;
    challenge2Done: string;
    challenge3Title: string;
    challenge3Prompt: string;
    challenge3Hint: string;
    challenge3Done: string;
    allChallengesDone: string;
    keySymbolLabel: string;
    helpText: (activeChallenge: number) => string;
  };
  stage6: {
    title: string;
    pauseMessage: string;
    continueBtn: string;
    helpText: string;
  };
  stage7: {
    title: string;
    subtitle: string;
    openLetter: string;
    playAgain: string;
    confirmTitle: string;
    confirmBody: string;
    confirmYes: string;
    confirmCancel: string;
    scrollForPortrait: string;
    helpText: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    stageTitles: {
      1: 'THE ENTRANCE',
      2: 'LEVEL 01 — THE BIRTHDAY ROOM',
      3: 'LEVEL 02 — YOUR OWN LITTLE WORLD',
      4: 'LEVEL 03 — THE SECRET GARDEN',
      5: 'THE THREE CHALLENGES',
      6: 'LEVEL 04 — THE LITTLE PAUSE',
      7: 'THE FINAL SURPRISE',
    },
    hud: {
      stageLabel: 'Stage',
      bag: 'BAG',
      help: 'HELP',
      back: 'BACK',
      next: 'NEXT',
      langToggle: 'AR / EN',
      soundOn: 'Sound On',
      soundOff: 'Muted',
      close: 'Close',
      levelCompleted: 'LEVEL COMPLETED!',
      bagTitle: 'Your Adventure Bag',
      bagEmpty: 'Your bag is waiting for magical tools from the Secret Garden.',
      bagLockedSlot: 'Not found yet',
      helpTitle: 'Storybook Hint',
    },
    tools: {
      map: {
        name: 'THE MAGIC MAP',
        description: 'Guides you across the right winding path toward the stone bridge.',
      },
      potion: {
        name: 'THE LUCKY POTION',
        description: 'Reveals the four-petal moonbloom with a pearl center.',
      },
      key: {
        name: 'THE SECRET KEY',
        description: 'Engraved with a Crescent-Star emblem to unlock the ancient gate.',
      },
    },
    stage1: {
      chooseLanguageTitle: 'Choose Your Language',
      chooseLanguageSub: 'Select how you would like to read your birthday story',
      englishBtn: 'ENGLISH',
      arabicBtn: 'العربية',
      welcome: 'WELCOME, BIRTHDAY GIRL',
      subtitle: 'your own little birthday adventure',
      openSurprise: 'OPEN YOUR BIRTHDAY SURPRISE',
      areYouReady: 'ARE YOU READY, RETAL?',
      letsPlay: "LET'S PLAY!",
      continueAdventure: 'CONTINUE YOUR ADVENTURE',
    },
    stage2: {
      title: 'LEVEL 01 — THE BIRTHDAY ROOM',
      tapCake: 'Tap the candles!',
      nextLevel: 'NEXT LEVEL',
      candlesRemaining: (left) => `${left} glowing ${left === 1 ? 'candle' : 'candles'} left`,
      helpText: 'Tap directly on each glowing candle flame to gently blow it out.',
    },
    stage3: {
      title: 'LEVEL 02 — YOUR OWN LITTLE WORLD',
      findStars: 'Find the hidden stars!',
      starsCounter: (count) => `${count}/5 STARS`,
      foundStarToast: 'You found a star!',
      allCollected: 'All stars collected!',
      gateOpen: 'THE GATE IS OPEN!',
      rainbowHints: [
        'Look closely where the pink blossoms meet the soft grass on the left!',
        'Something bright is tucked inside the fluffy twilight clouds near the top center.',
        'Check right beside the little stone arch over the shimmering stream.',
        'One star loves resting near the glowing hanging lantern on the right tree.',
        'Peek among the pastel bluebells in the lower-left foreground meadow!',
      ],
      nextClueBtn: 'Another Clue',
      buttercupBubble: 'Need a hand? Tap below and I will make one hidden star shimmer brightly for you!',
      revealStarBtn: 'Shimmer a Star',
      buttercupHelping: 'Watch that soft golden shimmer—there is a hidden star right there!',
      helpText:
        'Search the clouds, blossoms, lantern, and bridge for 5 hidden stars.',
    },
    stage4: {
      title: 'LEVEL 03 — THE SECRET GARDEN',
      chooseSurprise: 'Choose your surprise!',
      openAllThree: 'Open all three gifts!',
      allCollected: 'All tools collected!',
      helpText: 'Tap each of the three pastel gift boxes on the garden table to collect all three tools into your Bag.',
    },
    stage5: {
      title: 'THE THREE CHALLENGES',
      wrongChoice: 'That is not the right choice. Try again!',
      challenge1Title: '1. The Magic Map',
      challenge1Prompt: 'Choose the right path leading to the bridge.',
      challenge1Hint: 'Look for the path that has a different plant on it.',
      challenge1Done: 'The right path glows softly toward the bridge!',
      challenge2Title: '2. The Lucky Potion',
      challenge2Prompt: 'Choose the special flower from the three blossoms.',
      challenge2Hint: 'The Lucky Potion responds to the rare four-petal lilac moonbloom with a pearl center.',
      challenge2Done: 'The moonbloom shimmers with lucky stardust!',
      challenge3Title: '3. The Secret Key',
      challenge3Prompt: 'Select the lock that matches the emblem on your Secret Key.',
      challenge3Hint: 'One of the locks carries the exact same Crescent-Star symbol found on your key.',
      challenge3Done: 'The enchanted gate swings open before you!',
      allChallengesDone: 'All three challenges complete!',
      keySymbolLabel: 'Key Emblem',
      helpText: (active) => {
        if (active === 1) return 'Look for the path that has a different plant on it.';
        if (active === 2) return 'Look carefully at the three distinct flowers—choose the four-petal lilac moonbloom.';
        return 'One of the locks carries the exact same symbol found on your Secret Key.';
      },
    },
    stage6: {
      title: 'LEVEL 04 — THE LITTLE PAUSE',
      pauseMessage: 'Breathe in this peaceful moment—something special awaits ahead.',
      continueBtn: 'CONTINUE',
      helpText: 'No puzzles here—just watch the butterflies drift peacefully until the Continue button appears.',
    },
    stage7: {
      title: 'THE FINAL SURPRISE',
      subtitle: 'A LITTLE LETTER FOR YOU',
      openLetter: 'OPEN THE LETTER',
      playAgain: 'PLAY AGAIN',
      confirmTitle: 'Start from the beginning?',
      confirmBody: 'This will reset your adventure progress so you can replay the story from Stage 1.',
      confirmYes: 'Yes, Play Again',
      confirmCancel: 'Stay Here',
      scrollForPortrait: 'Scroll down softly for one more keepsake',
      helpText: 'Tap the ribbon-sealed envelope to read your letter, then scroll down to discover the keepsake frame.',
    },
  },
  ar: {
    stageTitles: {
      1: 'البداية',
      2: 'المرحلة 01 — غرفة العيد ميلاد',
      3: 'المرحلة 02 — عالمك الخاص',
      4: 'المرحلة 03 — الحديقة السرية',
      5: 'التحديات الثلاثة',
      6: 'المرحلة 04 — استراحة قصيرة',
      7: 'المفاجأة الأخيرة',
    },
    hud: {
      stageLabel: 'المرحلة',
      bag: 'الحقيبة',
      help: 'المساعدة',
      back: 'رجوع',
      next: 'التالي',
      langToggle: 'AR / EN',
      soundOn: 'الصوت مفعل',
      soundOff: 'صامت',
      close: 'إغلاق',
      levelCompleted: 'LEVEL COMPLETED!',
      bagTitle: 'حقيبة المغامرة',
      bagEmpty: 'حقيبتكِ بانتظار الأدوات السحرية من الحديقة السرية.',
      bagLockedSlot: 'لم تُكتشف بعد',
      helpTitle: 'تلميح القصة',
    },
    tools: {
      map: {
        name: 'الخريطة السحرية',
        description: 'ترشدكِ إلى الطريق الصحيح المؤدي نحو الجسر الصغير.',
      },
      potion: {
        name: 'الجرعة المحظوظة',
        description: 'تكشف الزهرة المميزة ذات الأربع بتلات ومركز اللؤلؤة.',
      },
      key: {
        name: 'المفتاح السري',
        description: 'يحمل رمز الهلال والنجمة لفتح القفل المطابق على البوابة القديمة.',
      },
    },
    stage1: {
      chooseLanguageTitle: 'اختاري اللغة',
      chooseLanguageSub: 'حددي اللغة التي تفضلينها لخوض مغامرة عيد ميلادكِ',
      englishBtn: 'ENGLISH',
      arabicBtn: 'العربية',
      welcome: 'أهلًا بكِ يا صاحبة العيد ميلاد',
      subtitle: 'مغامرتك الصغيرة الخاصة بعيد ميلادك',
      openSurprise: 'افتحي مفاجأة عيد ميلادك',
      areYouReady: 'هل أنتِ مستعدة يا ريتال؟',
      letsPlay: 'لنبدأ!',
      continueAdventure: 'إكمال المغامرة',
    },
    stage2: {
      title: 'المرحلة 01 — غرفة العيد ميلاد',
      tapCake: 'اضغطي على الشموع!',
      nextLevel: 'المرحلة التالية',
      candlesRemaining: (left) => `تبقّت ${left} ${left === 1 ? 'شمعة مضيئة' : 'شموع مضيئة'}`,
      helpText: 'اضغطي على كل شمعة مضيئة لإطفاء شعلتها.',
    },
    stage3: {
      title: 'المرحلة 02 — عالمك الخاص',
      findStars: 'اكتشفي النجوم المخفية!',
      starsCounter: (count) => `${count}/5 نجوم`,
      foundStarToast: 'لقد وجدتِ نجمة!',
      allCollected: 'جمعتِ كل النجوم!',
      gateOpen: 'البوابة مفتوحة!',
      rainbowHints: [
        'انظري جيدًا حيث تعانق الأزهار الوردية العشب الناعم في الجهة اليسرى!',
        'هناك نجمة تختبئ داخل الغيوم الهادئة في أعلى المنتصف.',
        'تفقّدي القوس الحجري الصغير فوق مجرى الماء اللامع.',
        'تحبّ إحدى النجوم الاختباء بالقرب من الفانوس المعلّق على الشجرة اليمنى.',
        'ابحثي بين الأزهار الزرقاء في مقدمة العشب أسفل اليسار!',
      ],
      nextClueBtn: 'تلميح آخر',
      buttercupBubble: 'تحتاجين مساعدة؟ اضغطي هنا وسأجعل إحدى النجوم المخفية تلمع لكِ!',
      revealStarBtn: 'أظهري وميض نجمة',
      buttercupHelping: 'راقبي هذا الوميض الذهبي الناعم، هناك نجمة مخفية هنا!',
      helpText:
        'ابحثي في الغيوم والزهور والفانوس والجسر عن ٥ نجوم مخفية.',
    },
    stage4: {
      title: 'المرحلة 03 — الحديقة السرية',
      chooseSurprise: 'اختاري مفاجأتك!',
      openAllThree: 'افتحي الهدايا الثلاث!',
      allCollected: 'جمعتِ كل الأدوات!',
      helpText: 'افتحي علب الهدايا الثلاث على الطاولة في المنتصف لجمع كل الأدوات في حقيبتكِ.',
    },
    stage5: {
      title: 'التحديات الثلاثة',
      wrongChoice: 'ليس هذا الاختيار الصحيح، حاولي مرة أخرى.',
      challenge1Title: '١. الخريطة السحرية',
      challenge1Prompt: 'اختاري الطريق الصحيح المؤدي إلى الجسر.',
      challenge1Hint: 'ابحثي عن الطريق الذي يملك نبتة مختلفة عليه.',
      challenge1Done: 'أضاء الطريق الصحيح بنور دافئ نحو الجسر!',
      challenge2Title: '٢. الجرعة المحظوظة',
      challenge2Prompt: 'اختاري الزهرة الصحيحة من بين الزهور الثلاث المختلفة.',
      challenge2Hint: 'تتفاعل الجرعة المحظوظة مع زهرة القمر الليلكية ذات الأربع بتلات واللؤلؤة.',
      challenge2Done: 'تألقت الزهرة المميزة بلمعة الجرعة المحظوظة!',
      challenge3Title: '٣. المفتاح السري',
      challenge3Prompt: 'اختاري القفل المطابق للرمز الموجود على مفتاحكِ.',
      challenge3Hint: 'أحد الأقفال يحمل الرمز نفسه الموجود على مفتاحك.',
      challenge3Done: 'فُتحت البوابة السحرية أمامكِ!',
      allChallengesDone: 'أكملتِ التحديات الثلاثة بنجاح!',
      keySymbolLabel: 'رمز المفتاح',
      helpText: (active) => {
        if (active === 1) return 'ابحثي عن الطريق الذي يملك نبتة مختلفة عليه.';
        if (active === 2) return 'تأملي الزهور الثلاث المختلفة؛ الزهرة الصحيحة هي الليلكية ذات الأربع بتلات واللؤلؤة.';
        return 'أحد الأقفال يحمل الرمز نفسه الموجود على مفتاحك.';
      },
    },
    stage6: {
      title: 'المرحلة 04 — استراحة قصيرة',
      pauseMessage: 'استمتعي بلحظة سكون دافئة قبل المفاجأة الأخيرة.',
      continueBtn: 'متابعة',
      helpText: 'لا توجد مهام هنا؛ استمتعي بمشاهدة الفراشات والأضواء الناعمة حتى يظهر زر المتابعة.',
    },
    stage7: {
      title: 'المفاجأة الأخيرة',
      subtitle: 'رسالة صغيرة لكِ',
      openLetter: 'افتحي الرسالة',
      playAgain: 'العبي مرة أخرى',
      confirmTitle: 'إعادة المغامرة من البداية؟',
      confirmBody: 'سيتم إعادة ضبط التقدم للبدء من المرحلة الأولى من جديد.',
      confirmYes: 'نعم، أعيدي اللعب',
      confirmCancel: 'البقاء هنا',
      scrollForPortrait: 'انزلي للأسفل لاكتشاف الذكرى الأخيرة',
      helpText: 'اضغطي على الظرف المزّين بالفيونكة لفتح البطاقة، ثم انزلي للأسفل لرؤية الإطار التذكاري.',
    },
  },
};
