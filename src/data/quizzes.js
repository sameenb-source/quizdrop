// ─────────────────────────────────────────────────────────────────────────────
// QUIZ DATA
// Each quiz has: id, title, emoji, themeColor, results[], questions[]
// Each result has: id, name, tagline, color (placeholder bg), imageUrl (null = use color placeholder)
// Each question has: text, options[] where each option has text + resultId
// Scoring: most-frequently chosen resultId wins.
//
// TO ADD REAL IMAGES: set imageUrl to a path like '/images/lays-magic-masala.jpg'
// and drop the image file in public/images/
// ─────────────────────────────────────────────────────────────────────────────

export const quizzes = [
  // ── QUIZ 1: INDIAN CHIPS ────────────────────────────────────────────────────
  {
    id: 'indian-chips',
    title: 'Which Indian Chips Packet Are You?',
    emoji: '🥔',
    themeColor: '#FF6B35',
    results: [
      {
        id: 'lays',
        name: "Lay's Magic Masala",
        tagline: "Everyone's favourite — even the people who claim otherwise.",
        color: '#FF6B35',
        imageUrl: "/images/Lay's Magic Masala.jpg",
      },
      {
        id: 'kurkure',
        name: 'Kurkure Masala Munch',
        tagline: 'Chaotic, crunchy, and completely impossible to ignore.',
        color: '#E63946',
        imageUrl: '/images/Kurkure Masala Munch.jpg',
      },
      {
        id: 'uncle',
        name: 'Uncle Chips',
        tagline: 'Underrated, deeply wise, and aged to perfection.',
        color: '#F4A261',
        imageUrl: '/images/Uncle Chips.jpg',
      },
      {
        id: 'bingo',
        name: 'Bingo Mad Angles',
        tagline: 'Wildly original and absolutely committed to the bit.',
        color: '#2A9D8F',
        imageUrl: '/images/Bingo Mad Angles.jpg',
      },
    ],
    questions: [
      {
        text: 'How do you make an entrance at a party?',
        options: [
          { text: 'Bold, loud, and honestly a little chaotic — and everyone loves it', resultId: 'kurkure' },
          { text: 'Effortlessly cool. You were basically already there', resultId: 'lays' },
          { text: 'Quietly impressive. People notice you approximately two days later', resultId: 'uncle' },
          { text: 'You brought the snacks. That is your entire personality and it works', resultId: 'bingo' },
        ],
      },
      {
        text: 'Pick your Monday morning vibe:',
        options: [
          { text: 'Main character energy with absolutely no evidence to support it', resultId: 'lays' },
          { text: 'Chaotic good. Already texted three wrong people by 8am', resultId: 'kurkure' },
          { text: 'Serene on the outside, deeply puzzled about everything on the inside', resultId: 'uncle' },
          { text: 'Snack first. Problems are a later-me situation', resultId: 'bingo' },
        ],
      },
      {
        text: 'What would your friends put in your yearbook quote?',
        options: [
          { text: '"Dependable icon with a secret feral side"', resultId: 'lays' },
          { text: '"Unpredictably hilarious. Consider this a warning"', resultId: 'kurkure' },
          { text: '"The wise one who speaks in riddles and is always right"', resultId: 'uncle' },
          { text: '"Nutritional value unclear. Emotional value immeasurable"', resultId: 'bingo' },
        ],
      },
      {
        text: 'Things go unexpectedly wrong. Your move?',
        options: [
          { text: 'Laugh loudly and act like it was definitely planned', resultId: 'kurkure' },
          { text: 'Take a breath and fix it like the composed legend you are', resultId: 'lays' },
          { text: 'Vanish for 20 minutes and return with a solution and no explanation', resultId: 'uncle' },
          { text: 'Eat something first. Panic can wait', resultId: 'bingo' },
        ],
      },
      {
        text: 'Your ideal Saturday looks like:',
        options: [
          { text: 'A spontaneous road trip with a playlist nobody agreed to', resultId: 'kurkure' },
          { text: 'Something mildly adventurous but with a thoroughly planned Plan B', resultId: 'lays' },
          { text: 'A very long walk and an even longer internal monologue', resultId: 'uncle' },
          { text: 'A couch, a movie, and approximately four snack breaks', resultId: 'bingo' },
        ],
      },
      {
        text: 'How would you describe your sense of humour?',
        options: [
          { text: 'Aggressively pun-based. Not up for debate', resultId: 'bingo' },
          { text: 'Chaos energy with occasional flashes of brilliance', resultId: 'kurkure' },
          { text: 'Dry and quietly devastating', resultId: 'uncle' },
          { text: 'Warm, charming, and reliably crowd-tested', resultId: 'lays' },
        ],
      },
      {
        text: 'Pick a after-school snack situation:',
        options: [
          { text: 'Tiffin box contents immediately turned into a classroom debate', resultId: 'uncle' },
          { text: 'Whatever\'s loudest to open mid-lecture', resultId: 'kurkure' },
          { text: 'Shared with the entire canteen because you\'re just built that way', resultId: 'lays' },
          { text: 'Carefully rationed, eaten in four specific stages', resultId: 'bingo' },
        ],
      },
    ],
  },

  // ── QUIZ 2: BACKSTREET BOYS SONG ────────────────────────────────────────────
  {
    id: 'backstreet-boys',
    title: 'Which Backstreet Boys Song Are You?',
    emoji: '🎤',
    themeColor: '#6A0572',
    results: [
      {
        id: 'iwitw',
        name: 'I Want It That Way',
        tagline: 'Iconic, slightly inexplicable, and somehow always relevant.',
        color: '#6A0572',
        imageUrl: '/images/I Want It That Way.jpg',
      },
      {
        id: 'everybody',
        name: "Everybody (Backstreet's Back)",
        tagline: "You don't enter rooms. You make entrances. There is a difference.",
        color: '#C9184A',
        imageUrl: "/images/Everybody (Backstreet's Back).jpg",
      },
      {
        id: 'alaylm',
        name: 'As Long As You Love Me',
        tagline: 'Devoted, sincere, and the emotional backbone of the group.',
        color: '#457B9D',
        imageUrl: '/images/As Long As You Love Me.jpg',
      },
      {
        id: 'ltl',
        name: 'Larger Than Life',
        tagline: 'Big energy, bigger presence, and the most committed to the bit.',
        color: '#E9C46A',
        imageUrl: '/images/Larger Than Life.jpg',
      },
    ],
    questions: [
      {
        text: 'Describe your shower performance energy:',
        options: [
          { text: 'Full choreography, back-up dancers strongly implied', resultId: 'everybody' },
          { text: 'Emotional ballad, one hand dramatically on the wall', resultId: 'iwitw' },
          { text: 'Fierce mid-tempo banger, wind machine mandatory', resultId: 'ltl' },
          { text: 'Sincere and slightly off-key in the most endearing way possible', resultId: 'alaylm' },
        ],
      },
      {
        text: 'Your love language, if we\'re being honest:',
        options: [
          { text: 'Grand gestures. Possibly involving confetti and a crowd', resultId: 'everybody' },
          { text: 'Writing lyrics that technically shouldn\'t rhyme but somehow do', resultId: 'iwitw' },
          { text: 'Showing up consistently, even when it\'s inconvenient', resultId: 'alaylm' },
          { text: 'Being someone\'s entire personality era for two and a half years', resultId: 'ltl' },
        ],
      },
      {
        text: 'At karaoke night, you:',
        options: [
          { text: 'Queued four songs in advance. This is not a social activity, it\'s a performance', resultId: 'everybody' },
          { text: 'Wait for your one song and then emotionally destroy the entire room', resultId: 'iwitw' },
          { text: 'Harmonise quietly from the back and somehow steal the show', resultId: 'alaylm' },
          { text: 'Open with something iconic. Set the tone. Let others adjust', resultId: 'ltl' },
        ],
      },
      {
        text: 'Your villain origin story:',
        options: [
          { text: 'Being told you were "too dramatic" — which was simply incorrect', resultId: 'iwitw' },
          { text: 'Not being the centre of attention at your own birthday party', resultId: 'everybody' },
          { text: 'Loving someone more than they knew how to handle', resultId: 'alaylm' },
          { text: 'Being underestimated one time too many', resultId: 'ltl' },
        ],
      },
      {
        text: 'Your 2000s fashion moment:',
        options: [
          { text: 'Matching tracksuit, coordinated group exit, no questions taken', resultId: 'everybody' },
          { text: 'Low-rise everything and a level of emotional damage to match', resultId: 'iwitw' },
          { text: 'Understated cool. Vintage piece. You looked good and you knew it softly', resultId: 'alaylm' },
          { text: 'Platform shoes. Absolutely no regrets. Would do again', resultId: 'ltl' },
        ],
      },
      {
        text: 'Pick a feeling, any feeling:',
        options: [
          { text: 'Wistful at a train station in soft lighting', resultId: 'iwitw' },
          { text: 'Euphoric, slightly overwhelmed, at a very loud concert', resultId: 'everybody' },
          { text: 'Quietly content, holding someone\'s hand, saying nothing', resultId: 'alaylm' },
          { text: 'Unstoppable at 11pm on a Friday, entirely on your own terms', resultId: 'ltl' },
        ],
      },
      {
        text: 'What energy are you bringing to the function tonight?',
        options: [
          { text: 'I am the function. The venue is simply hosting me', resultId: 'everybody' },
          { text: 'I will make this feel significant for everyone involved', resultId: 'iwitw' },
          { text: 'I will make every single person here feel genuinely seen', resultId: 'alaylm' },
          { text: 'I will make everyone wish they\'d thought harder about their outfit', resultId: 'ltl' },
        ],
      },
    ],
  },

  // ── QUIZ 3: ANIMAL ──────────────────────────────────────────────────────────
  {
    id: 'animal',
    title: 'Which Animal Is Your Soul Spirit?',
    emoji: '🦊',
    themeColor: '#2D6A4F',
    results: [
      {
        id: 'fox',
        name: 'The Fox',
        tagline: 'Clever, curious, and perpetually three steps ahead of everyone.',
        color: '#E76F51',
        imageUrl: '/images/Fox.jpg',
      },
      {
        id: 'dolphin',
        name: 'The Dolphin',
        tagline: 'Intelligent, joyful, and genuinely the most fun at the party.',
        color: '#457B9D',
        imageUrl: '/images/Dolphin.jpg',
      },
      {
        id: 'cat',
        name: 'The Cat',
        tagline: "Operates on your own schedule. Apologises to nobody. Thriving.",
        color: '#9B8EA3',
        imageUrl: '/images/Cat.jpg',
      },
      {
        id: 'eagle',
        name: 'The Eagle',
        tagline: 'Big picture thinker. Moves decisively. Intimidating in the best way.',
        color: '#264653',
        imageUrl: '/images/Eagle.jpg',
      },
    ],
    questions: [
      {
        text: 'How do you approach a problem?',
        options: [
          { text: 'With cleverness you casually present as common sense', resultId: 'fox' },
          { text: 'By rallying everyone together — teamwork is the answer, always', resultId: 'dolphin' },
          { text: 'By ignoring it until it either resolves itself or gets bored', resultId: 'cat' },
          { text: 'By seeing the whole picture immediately and acting', resultId: 'eagle' },
        ],
      },
      {
        text: 'Your ideal social situation:',
        options: [
          { text: 'A small, weird, deeply trusted inner circle', resultId: 'fox' },
          { text: 'Everyone. The more people the better. Strangers are just friends who haven\'t met you', resultId: 'dolphin' },
          { text: 'One person maximum, and only if they\'re comfortable with silence', resultId: 'cat' },
          { text: 'One very meaningful conversation with someone worth your time', resultId: 'eagle' },
        ],
      },
      {
        text: 'Your energy at 3pm on a Wednesday:',
        options: [
          { text: 'Plotting something. Nature unclear.', resultId: 'fox' },
          { text: 'Somehow still enthusiastic, which frankly concerns people', resultId: 'dolphin' },
          { text: 'Asleep somewhere technically inappropriate', resultId: 'cat' },
          { text: 'Laser-focused. Distractions are not a concept that applies here', resultId: 'eagle' },
        ],
      },
      {
        text: 'What do people say about you behind your back?',
        options: [
          { text: '"Scary smart and a little bit sneaky, honestly respect it"', resultId: 'fox' },
          { text: '"Too kind. Like, suspiciously kind. I\'m watching them"', resultId: 'dolphin' },
          { text: '"Does not care at all and is thriving because of it"', resultId: 'cat' },
          { text: '"Deeply intimidating but I respect them more than I\'ve told anyone"', resultId: 'eagle' },
        ],
      },
      {
        text: 'Your relationship with rules:',
        options: [
          { text: 'You understand them fully. You simply don\'t always agree', resultId: 'fox' },
          { text: 'You follow them and also gently remind everyone else to as well', resultId: 'dolphin' },
          { text: 'You weren\'t really listening when they were explained', resultId: 'cat' },
          { text: 'You wrote better ones', resultId: 'eagle' },
        ],
      },
      {
        text: 'Pick a weekend activity:',
        options: [
          { text: 'A puzzle, a plan, a good snack. Ideally in that order', resultId: 'fox' },
          { text: 'Group outing. Something active. Probably involving water', resultId: 'dolphin' },
          { text: 'A very long nap, interrupted by one excellent meal', resultId: 'cat' },
          { text: 'Solo hike. No talking. Just the wind and your thoughts', resultId: 'eagle' },
        ],
      },
      {
        text: 'Your texting style in a group chat:',
        options: [
          { text: 'Cryptic. Responds eventually with something so good everyone screenshots it', resultId: 'fox' },
          { text: 'Instant reply. Four voice notes. One meme. A follow-up check-in', resultId: 'dolphin' },
          { text: 'Read receipt is on. Replies when the energy is right', resultId: 'cat' },
          { text: 'One clear, complete sentence. No emoji. Somehow very powerful', resultId: 'eagle' },
        ],
      },
    ],
  },

  // ── QUIZ 4: BOLLYWOOD CELEBRITY ─────────────────────────────────────────────
  {
    id: 'bollywood',
    title: 'Which Bollywood Celebrity Are You?',
    emoji: '🎬',
    themeColor: '#C9184A',
    results: [
      {
        id: 'srk',
        name: 'Shah Rukh Khan',
        tagline: 'Charming, romantic, and constitutionally incapable of a small moment.',
        color: '#C9184A',
        imageUrl: '/images/Shah Rukh Khan.jpeg',
      },
      {
        id: 'deepika',
        name: 'Deepika Padukone',
        tagline: 'Effortlessly iconic. Composed under pressure. Actually terrifying.',
        color: '#6D6875',
        imageUrl: '/images/Deepika_Padukone.png',
      },
      {
        id: 'ranveer',
        name: 'Ranveer Singh',
        tagline: 'Genre-defying, committed to the bit, and somehow pulling it off.',
        color: '#F4A261',
        imageUrl: '/images/Ranveer-Singh.jpg',
      },
      {
        id: 'alia',
        name: 'Alia Bhatt',
        tagline: 'Quietly brilliant, emotionally honest, and constantly underestimated.',
        color: '#A8DADC',
        imageUrl: '/images/Alia Bhatt.jpg',
      },
    ],
    questions: [
      {
        text: 'Your vibe at a red carpet event:',
        options: [
          { text: 'Arms spread wide, massive smile, calling everyone "yaaar" like you mean it', resultId: 'srk' },
          { text: 'Effortlessly elegant. You didn\'t try. That\'s exactly the thing', resultId: 'deepika' },
          { text: 'You showed up in a look nobody predicted and somehow it worked perfectly', resultId: 'ranveer' },
          { text: 'You said something genuine and now three journalists are crying quietly', resultId: 'alia' },
        ],
      },
      {
        text: 'Your college superlative would have been:',
        options: [
          { text: 'Most likely to give a speech nobody asked for but everyone needed', resultId: 'srk' },
          { text: 'Most likely to succeed but make it look effortless and humble', resultId: 'deepika' },
          { text: 'Most likely to wear something legendary to graduation', resultId: 'ranveer' },
          { text: 'Most likely to make the whole group cry during the farewell video', resultId: 'alia' },
        ],
      },
      {
        text: 'How do you handle a compliment?',
        options: [
          { text: '"I am just doing what I love, yaar!" (proceeds to hug you warmly)', resultId: 'srk' },
          { text: 'A quiet, gracious smile. Somehow deflects to the whole team', resultId: 'deepika' },
          { text: '"I KNOW RIGHT?!" (means it warmly, not arrogantly — there is a difference)', resultId: 'ranveer' },
          { text: '"Oh wow, really?" (genuinely surprised every single time, always)', resultId: 'alia' },
        ],
      },
      {
        text: 'Your signature move in a group project:',
        options: [
          { text: 'The motivational speech that somehow makes everyone believe and deliver', resultId: 'srk' },
          { text: 'Arrives fully prepared with a backup plan for the backup plan', resultId: 'deepika' },
          { text: 'Does one wildly creative thing that nobody expected but changes everything', resultId: 'ranveer' },
          { text: 'Quietly carries the emotional weight and does a disproportionate amount of the work', resultId: 'alia' },
        ],
      },
      {
        text: 'Your favourite kind of life scene:',
        options: [
          { text: 'The big airport reunion. Wind. Tears. Arms stretched wide. A crowd gathering', resultId: 'srk' },
          { text: 'The quiet moment where your eyes say everything and words would ruin it', resultId: 'deepika' },
          { text: 'The dramatic entrance that causes an audible reaction across the room', resultId: 'ranveer' },
          { text: 'The transformation arc. You are not who you were, and it shows', resultId: 'alia' },
        ],
      },
      {
        text: 'If your life were a Bollywood film, the genre would be:',
        options: [
          { text: 'Romantic drama featuring a career-defining monologue in the rain', resultId: 'srk' },
          { text: 'Glossy blockbuster with surprising emotional depth mid-way through', resultId: 'deepika' },
          { text: 'Genre-defying experimental extravaganza that critics debate for a decade', resultId: 'ranveer' },
          { text: 'Quiet coming-of-age film that wins every single award', resultId: 'alia' },
        ],
      },
      {
        text: 'Your relationship with social media:',
        options: [
          { text: 'Warmly chaotic. Posts at 2am. Everyone woke up to it and loved it', resultId: 'srk' },
          { text: 'Curated, aspirational, and somehow also relatable in ways you can\'t explain', resultId: 'deepika' },
          { text: 'Completely unhinged in the best possible way. Fully committed to the bit', resultId: 'ranveer' },
          { text: 'Genuine and a little vulnerable. People screenshot every single caption', resultId: 'alia' },
        ],
      },
    ],
  },

  // ── QUIZ 5: COLOUR ──────────────────────────────────────────────────────────
  {
    id: 'colour',
    title: 'Which Colour Describes Your Aura?',
    emoji: '🎨',
    themeColor: '#4361EE',
    results: [
      {
        id: 'red',
        name: 'Red',
        tagline: 'Passionate, direct, and constitutionally incapable of half-measures.',
        color: '#E63946',
        imageUrl: '/images/Red.jpg',
      },
      {
        id: 'blue',
        name: 'Blue',
        tagline: 'Deep thinker. Loyal observer. Quietly the most interesting one in the room.',
        color: '#4361EE',
        imageUrl: '/images/Blue.jpg',
      },
      {
        id: 'yellow',
        name: 'Yellow',
        tagline: 'Optimistic, warm, and annoyingly good at making everything feel better.',
        color: '#F4A261',
        imageUrl: '/images/Yellow.jpg',
      },
      {
        id: 'green',
        name: 'Green',
        tagline: 'Grounded, steady, and the person everyone secretly relies on.',
        color: '#2D6A4F',
        imageUrl: '/images/Green.jpg',
      },
    ],
    questions: [
      {
        text: 'What\'s your default emotional setting?',
        options: [
          { text: 'Passionate and occasionally quite audible about it', resultId: 'red' },
          { text: 'Deep in thoughts. A lot of thoughts. Possibly too many', resultId: 'blue' },
          { text: 'Optimistic, even when the evidence strongly suggests otherwise', resultId: 'yellow' },
          { text: 'Calm. Grounded. Possibly the most sorted person in this entire quiz', resultId: 'green' },
        ],
      },
      {
        text: 'Your friends come to you because:',
        options: [
          { text: 'You\'re honest even when it\'s deeply inconvenient', resultId: 'red' },
          { text: 'You actually listen. Like, really listen. It\'s kind of alarming', resultId: 'blue' },
          { text: 'You make everything feel lighter within approximately forty-five seconds', resultId: 'yellow' },
          { text: 'You give the most sensible advice of literally anyone they know', resultId: 'green' },
        ],
      },
      {
        text: 'Pick a place:',
        options: [
          { text: 'A rooftop at sunset, feeling approximately seven things at once', resultId: 'red' },
          { text: 'A quiet library at midnight, completely alone and thriving', resultId: 'blue' },
          { text: 'A sunflower field at noon with exactly the right playlist', resultId: 'yellow' },
          { text: 'A forest trail in the early morning, before anyone else is awake', resultId: 'green' },
        ],
      },
      {
        text: 'How do you make decisions?',
        options: [
          { text: 'Gut first, logic later, absolutely no regrets regardless of outcome', resultId: 'red' },
          { text: 'Research everything. Make a spreadsheet. Sleep on it. Decide carefully.', resultId: 'blue' },
          { text: 'Go with whatever option sounds most fun and worry later', resultId: 'yellow' },
          { text: 'Weigh it from every angle, sleep on it, then commit fully', resultId: 'green' },
        ],
      },
      {
        text: 'Your relationship with conflict:',
        options: [
          { text: 'You walk directly into it. You said what you said and you stand by it', resultId: 'red' },
          { text: 'You overthink it for three days and resolve it with a very long paragraph', resultId: 'blue' },
          { text: 'You try to dissolve it with warmth and humour and usually succeed', resultId: 'yellow' },
          { text: 'You mediate calmly and everyone leaves feeling genuinely heard', resultId: 'green' },
        ],
      },
      {
        text: 'Your ideal creative project:',
        options: [
          { text: 'Something bold, statement-making, and a calculated amount of risky', resultId: 'red' },
          { text: 'Something deeply researched and quietly more brilliant than it looks', resultId: 'blue' },
          { text: 'Something colourful, joyful, and delightfully chaotic to execute', resultId: 'yellow' },
          { text: 'Something thoughtful, sustainable, and genuinely built to last', resultId: 'green' },
        ],
      },
      {
        text: 'What are you like at the end of a long day?',
        options: [
          { text: 'Dramatically exhausted but completely ready to talk about all of it', resultId: 'red' },
          { text: 'Quietly introspective. Probably journalling. Definitely processing', resultId: 'blue' },
          { text: 'Already making plans for tomorrow with suspicious levels of energy', resultId: 'yellow' },
          { text: 'Content. Peaceful. Requires very little to feel perfectly okay', resultId: 'green' },
        ],
      },
    ],
  },

  // ── QUIZ 6: MUMBAI STREET FOOD ──────────────────────────────────────────────
  {
    id: 'mumbai-street-food',
    title: 'Which Mumbai Street Food Are You?',
    emoji: '🌶️',
    themeColor: '#D62828',
    results: [
      {
        id: 'vada-pav',
        name: 'Vada Pav',
        tagline: 'The dependable icon. Everyone loves you and no one can explain why they keep coming back.',
        color: '#D62828',
        imageUrl: '/images/Vada Pav.png',
      },
      {
        id: 'pav-bhaji',
        name: 'Pav Bhaji',
        tagline: 'Rich, complex, and worth the wait. You bring people together without even trying.',
        color: '#E07B39',
        imageUrl: '/images/Pav Bhaji.webp',
      },
      {
        id: 'bhel-puri',
        name: 'Bhel Puri',
        tagline: 'A perfectly chaotic mix of contrasts. Sweet, tangy, and honestly impossible to predict.',
        color: '#F2B705',
        imageUrl: '/images/Bhel Puri.jpg',
      },
      {
        id: 'cutting-chai',
        name: 'Cutting Chai',
        tagline: 'Small but essential. The conversation starter that holds everything together.',
        color: '#6B4226',
        imageUrl: '/images/Cutting Chai.webp',
      },
    ],
    questions: [
      {
        text: 'Your role in a group project:',
        options: [
          { text: 'The one who actually does it, without complaint, every single time', resultId: 'vada-pav' },
          { text: 'The coordinator who somehow gets everyone moving in the same direction', resultId: 'pav-bhaji' },
          { text: 'The wildcard with ideas no one saw coming — half of which work brilliantly', resultId: 'bhel-puri' },
          { text: 'The one who starts conversations and keeps morale from collapsing', resultId: 'cutting-chai' },
        ],
      },
      {
        text: 'How do you handle a Monday morning?',
        options: [
          { text: 'Steadily. You show up, you do the thing, you go home', resultId: 'vada-pav' },
          { text: 'With a full plan, a hot meal, and absolute refusal to be derailed', resultId: 'pav-bhaji' },
          { text: 'Chaotically but enthusiastically — every day is a surprise', resultId: 'bhel-puri' },
          { text: 'With a strong beverage and approximately one human interaction to warm up', resultId: 'cutting-chai' },
        ],
      },
      {
        text: 'Pick your ideal setting:',
        options: [
          { text: 'A busy local train — you belong exactly where the action is', resultId: 'vada-pav' },
          { text: 'A big family dinner that somehow involves twelve side conversations', resultId: 'pav-bhaji' },
          { text: 'A chaotic market with music, colour, and zero plan', resultId: 'bhel-puri' },
          { text: 'A tiny roadside stall at 7am with one plastic chair and excellent company', resultId: 'cutting-chai' },
        ],
      },
      {
        text: 'A friend needs help urgently. You:',
        options: [
          { text: 'Show up immediately. No questions asked. Already on your way', resultId: 'vada-pav' },
          { text: 'Organise everything — the plan, the people, and the food after', resultId: 'pav-bhaji' },
          { text: 'Arrive with three unrelated but somehow useful ideas and good energy', resultId: 'bhel-puri' },
          { text: 'Call them, sit with them, and make everything feel 30% more manageable', resultId: 'cutting-chai' },
        ],
      },
      {
        text: 'What is your relationship with spice?',
        options: [
          { text: 'Medium. Reliable. Exactly what it says on the tin', resultId: 'vada-pav' },
          { text: 'Layered. The heat builds slowly and leaves a lasting impression', resultId: 'pav-bhaji' },
          { text: 'Unpredictable — could be mild, could destroy you. That is part of the experience', resultId: 'bhel-puri' },
          { text: 'You cut through it. Your job is to balance, not overwhelm', resultId: 'cutting-chai' },
        ],
      },
      {
        text: 'Your friends would describe you as:',
        options: [
          { text: 'Reliable, warm, and always available', resultId: 'vada-pav' },
          { text: 'The one who brings people together', resultId: 'pav-bhaji' },
          { text: 'Unpredictable, fun, and somehow always interesting', resultId: 'bhel-puri' },
          { text: 'Essential — they genuinely do not know how they functioned before you', resultId: 'cutting-chai' },
        ],
      },
      {
        text: 'Pick a life philosophy:',
        options: [
          { text: 'Do the work. Be dependable. That is enough', resultId: 'vada-pav' },
          { text: 'Everything is better when everyone is fed and no one is stressed', resultId: 'pav-bhaji' },
          { text: 'The best things in life are a delightful mess', resultId: 'bhel-puri' },
          { text: 'Small moments make the biggest difference', resultId: 'cutting-chai' },
        ],
      },
    ],
  },

  // ── QUIZ 7: BOLLYWOOD MEME ──────────────────────────────────────────────────
  {
    id: 'bollywood-meme',
    title: 'Which Bollywood Meme Are You?',
    emoji: '🎭',
    themeColor: '#7209B7',
    results: [
      {
        id: 'mogambo',
        name: 'Mogambo Khush Hua',
        tagline: 'You win and you make sure everyone within a 5km radius is aware of it.',
        color: '#7209B7',
        imageUrl: '/images/Mogambo Khush Hua.webp',
      },
      {
        id: 'bade-bade',
        name: 'Bade Bade Deshon Mein...',
        tagline: 'You take a very long time to get to the point and it is completely worth it.',
        color: '#3A86FF',
        imageUrl: '/images/Bade Bade Deshon Mein.jpg',
      },
      {
        id: 'picture-baaki',
        name: 'Picture Abhi Baaki Hai',
        tagline: 'Everyone counts you out too early. You always have one more act left.',
        color: '#E63946',
        imageUrl: '/images/Picture Abhi Baaki Hai.jpeg',
      },
      {
        id: 'thoda-fresh',
        name: 'Aap Convince Ho Gaye',
        tagline: 'Chaotic situations follow you everywhere and somehow you remain unbothered.',
        color: '#2A9D8F',
        imageUrl: '/images/Aap Convince Ho Gaye.webp',
      },
    ],
    questions: [
      {
        text: 'You just achieved something big. Your reaction:',
        options: [
          { text: 'Full villain laugh in the group chat. Justice has been served', resultId: 'mogambo' },
          { text: 'Build up to the announcement over approximately fifteen messages', resultId: 'bade-bade' },
          { text: 'Quietly note that people doubted you. Your silence is the statement', resultId: 'picture-baaki' },
          { text: 'Shrug. Another one. Moving on', resultId: 'thoda-fresh' },
        ],
      },
      {
        text: 'How do you tell a story?',
        options: [
          { text: 'With dramatic flair and a conclusion that is entirely about you winning', resultId: 'mogambo' },
          { text: 'With extensive context, three digressions, and eventually the point', resultId: 'bade-bade' },
          { text: 'Slowly, saving the best part for the very end', resultId: 'picture-baaki' },
          { text: 'Casually, as if the chaos you are describing is totally normal', resultId: 'thoda-fresh' },
        ],
      },
      {
        text: 'Someone underestimates you. You:',
        options: [
          { text: 'Remind them of this moment in extreme detail when you inevitably win', resultId: 'mogambo' },
          { text: 'Explain yourself very thoroughly until they understand their error', resultId: 'bade-bade' },
          { text: 'Say nothing. Let the next chapter do the talking', resultId: 'picture-baaki' },
          { text: 'Shrug it off and continue being chaotically fine', resultId: 'thoda-fresh' },
        ],
      },
      {
        text: 'Your texting style:',
        options: [
          { text: 'Dramatic one-liners with zero room for misinterpretation', resultId: 'mogambo' },
          { text: 'Long paragraphs. Context is important and you will provide all of it', resultId: 'bade-bade' },
          { text: 'Very short replies now, devastating reveal later', resultId: 'picture-baaki' },
          { text: 'Chaotic strings of messages sent at unusual hours', resultId: 'thoda-fresh' },
        ],
      },
      {
        text: 'Pick your energy at a party:',
        options: [
          { text: 'Centre of the room. Monologuing. Thriving', resultId: 'mogambo' },
          { text: 'One long conversation in the corner that somehow covers everything', resultId: 'bade-bade' },
          { text: 'Initially quiet. By the end, everyone is talking about you', resultId: 'picture-baaki' },
          { text: 'Wandering through chaos with suspicious levels of calm', resultId: 'thoda-fresh' },
        ],
      },
      {
        text: 'Your approach to plans:',
        options: [
          { text: 'Your plan. Your rules. Everyone else adjusts', resultId: 'mogambo' },
          { text: 'Thoroughly prepared with backup context for the backup plan', resultId: 'bade-bade' },
          { text: 'You never show your full hand. There is always one more move', resultId: 'picture-baaki' },
          { text: 'What plan? You are improvising and it is somehow going fine', resultId: 'thoda-fresh' },
        ],
      },
      {
        text: 'How do you handle being wrong?',
        options: [
          { text: 'Reframe it as a victory from a different angle', resultId: 'mogambo' },
          { text: 'Explain at length why you were technically not wrong', resultId: 'bade-bade' },
          { text: 'Absorb it, pivot, and return stronger', resultId: 'picture-baaki' },
          { text: 'Laugh, shrug, and immediately move on', resultId: 'thoda-fresh' },
        ],
      },
    ],
  },

  // ── QUIZ 8: DESI PHRASE ─────────────────────────────────────────────────────
  {
    id: 'desi-phrase',
    title: 'Which Desi Phrase Matches Your Energy?',
    emoji: '🗣️',
    themeColor: '#F77F00',
    results: [
      {
        id: 'arrey-yaar',
        name: 'Arrey Yaar',
        tagline: 'Warm, expressive, and emotionally available to everyone at all times.',
        color: '#F77F00',
        imageUrl: '/images/Arre Yaar.png',
      },
      {
        id: 'chalo-na',
        name: 'Chalo Na',
        tagline: 'Spontaneous, persuasive, and constitutionally unable to sit still.',
        color: '#4CC9F0',
        imageUrl: '/images/Chalo Na.png',
      },
      {
        id: 'kya-bakwaas',
        name: 'Kya Bakwaas Hai',
        tagline: 'Sharp, no-nonsense, and allergic to things that waste your time.',
        color: '#D62828',
        imageUrl: '/images/Kya Bakwas Hai.png',
      },
      {
        id: 'jugaad',
        name: 'Jugaad Karte Hain',
        tagline: 'Resourceful, creative, and able to solve anything with duct tape and vibes.',
        color: '#2A9D8F',
        imageUrl: '/images/Jugaad Karte Hai.png',
      },
    ],
    questions: [
      {
        text: 'Plans just fell through. Your first instinct:',
        options: [
          { text: '"Arrey yaar!" — and immediately begin processing your feelings out loud', resultId: 'arrey-yaar' },
          { text: 'Pivot immediately. There are other things to do. Let us go', resultId: 'chalo-na' },
          { text: 'Mutter kya bakwaas and mentally file this person under unreliable', resultId: 'kya-bakwaas' },
          { text: 'Brainstorm a backup plan using whatever is currently available', resultId: 'jugaad' },
        ],
      },
      {
        text: 'Someone shares a terrible idea. You:',
        options: [
          { text: 'Hear them out fully and then very gently suggest alternatives', resultId: 'arrey-yaar' },
          { text: 'Say great, let us try it, what is the worst that can happen', resultId: 'chalo-na' },
          { text: 'Say exactly what you think. Immediately. Without softening it', resultId: 'kya-bakwaas' },
          { text: 'Find a way to make the terrible idea work somehow anyway', resultId: 'jugaad' },
        ],
      },
      {
        text: 'Your ideal Saturday:',
        options: [
          { text: 'Long chai, long conversations, exactly zero productive outcomes', resultId: 'arrey-yaar' },
          { text: 'Spontaneous outing decided 20 minutes ago with no itinerary', resultId: 'chalo-na' },
          { text: 'Productive, organised, and free from unnecessary social interaction', resultId: 'kya-bakwaas' },
          { text: 'A project you have been tinkering with using very limited resources', resultId: 'jugaad' },
        ],
      },
      {
        text: 'How do you comfort a friend?',
        options: [
          { text: 'Full emotional presence. You feel their feelings alongside them', resultId: 'arrey-yaar' },
          { text: 'Distract them immediately. Move them. Change the scenery', resultId: 'chalo-na' },
          { text: 'Give them the honest truth because that is what they actually need', resultId: 'kya-bakwaas' },
          { text: 'Practically fix whatever can be fixed, then check in again', resultId: 'jugaad' },
        ],
      },
      {
        text: 'You are late and lost. You:',
        options: [
          { text: 'Call your friend, apologise dramatically, and describe all your feelings', resultId: 'arrey-yaar' },
          { text: 'Pick a direction and commit. You will figure it out while moving', resultId: 'chalo-na' },
          { text: 'Be irritated at the situation and anyone involved in causing it', resultId: 'kya-bakwaas' },
          { text: 'Spot a local, get directions, find a shortcut, arrive almost on time', resultId: 'jugaad' },
        ],
      },
      {
        text: 'Your relationship with making decisions:',
        options: [
          { text: 'You need to talk it through. With multiple people. Multiple times', resultId: 'arrey-yaar' },
          { text: 'You decide immediately and adjust on the go if needed', resultId: 'chalo-na' },
          { text: 'You know what you want. You are just waiting for everyone else to agree', resultId: 'kya-bakwaas' },
          { text: 'You find the option no one considered and make that work instead', resultId: 'jugaad' },
        ],
      },
      {
        text: 'What do people always come to you for?',
        options: [
          { text: 'A genuine conversation and the feeling that someone really listened', resultId: 'arrey-yaar' },
          { text: 'Enthusiasm, momentum, and a reason to actually leave the house', resultId: 'chalo-na' },
          { text: 'An unfiltered honest opinion they can rely on completely', resultId: 'kya-bakwaas' },
          { text: 'Creative problem-solving when everything else has failed', resultId: 'jugaad' },
        ],
      },
    ],
  },

  // ── QUIZ 9: BOLLYWOOD DIALOGUE ──────────────────────────────────────────────
  {
    id: 'bollywood-dialogue',
    title: 'Which Famous Bollywood Dialogue Are You?',
    emoji: '🎬',
    themeColor: '#E63946',
    results: [
      {
        id: 'don',
        name: 'Don ko pakadna mushkil hi nahin, namumkin hai',
        tagline: 'Effortlessly intimidating. You make things look impossible just by existing.',
        color: '#1D3557',
        imageUrl: '/images/Don ko pakadna.jpg',
      },
      {
        id: 'maa',
        name: 'Mere paas maa hai',
        tagline: 'You win every argument with emotional precision and zero apology.',
        color: '#E63946',
        imageUrl: '/images/Mere paas maa hai.jpg',
      },
      {
        id: 'rishte',
        name: 'Rishte mein toh hum tumhare baap lagte hain',
        tagline: 'Senior presence, maximum authority, arrives late and still dominates the room.',
        color: '#F4A261',
        imageUrl: '/images/Rishte mein toh.jpg',
      },
      {
        id: 'pushpa',
        name: 'Pushpa, I hate tears',
        tagline: 'Stoic on the outside. Deeply dramatic on the inside. The contrast is the whole point.',
        color: '#2A9D8F',
        imageUrl: '/images/Pushpa I hate tears.jpg',
      },
    ],
    questions: [
      {
        text: 'Someone challenges you. Your response:',
        options: [
          { text: 'A slow smile. No explanation. They already know they have lost', resultId: 'don' },
          { text: 'One perfectly timed emotional statement that ends the conversation', resultId: 'maa' },
          { text: 'You remind them, calmly, of the full context of who they are dealing with', resultId: 'rishte' },
          { text: 'Absolute stillness. Then one devastating line delivered completely flat', resultId: 'pushpa' },
        ],
      },
      {
        text: 'Your presence in a room:',
        options: [
          { text: 'Magnetic and slightly unknowable. People are not sure if they like you but they cannot stop watching', resultId: 'don' },
          { text: 'Warm and immediate. You make people feel seen and heard', resultId: 'maa' },
          { text: 'Commanding. You arrive and the temperature of the room changes', resultId: 'rishte' },
          { text: 'Quiet and unreadable. People are not entirely sure what you are thinking', resultId: 'pushpa' },
        ],
      },
      {
        text: 'How do you win an argument?',
        options: [
          { text: 'You reframe the entire situation so your position becomes undeniable', resultId: 'don' },
          { text: 'You appeal to something deeper than logic and it always lands', resultId: 'maa' },
          { text: 'You cite experience, authority, and context until resistance collapses', resultId: 'rishte' },
          { text: 'You say less than expected and it somehow hits harder than anything else could', resultId: 'pushpa' },
        ],
      },
      {
        text: 'Your catchphrase energy:',
        options: [
          { text: 'Mysterious and slightly threatening in a way you find deeply funny', resultId: 'don' },
          { text: 'Emotionally devastating and completely sincere', resultId: 'maa' },
          { text: 'Senior, authoritative, and genuinely impossible to argue with', resultId: 'rishte' },
          { text: 'Blunt, dry, and somehow more dramatic for being understated', resultId: 'pushpa' },
        ],
      },
      {
        text: 'How do you handle pressure?',
        options: [
          { text: 'You appear entirely unbothered. This is both strategic and accurate', resultId: 'don' },
          { text: 'You channel it into something human and warm that no one can counter', resultId: 'maa' },
          { text: 'You draw on experience and remind everyone that you have been here before', resultId: 'rishte' },
          { text: 'You go very still and very quiet and that is actually the most alarming option', resultId: 'pushpa' },
        ],
      },
      {
        text: 'The group needs a leader. You:',
        options: [
          { text: 'Already are the leader. It was never really up for discussion', resultId: 'don' },
          { text: 'Lead through trust, care, and making everyone feel invested', resultId: 'maa' },
          { text: 'Take charge by virtue of seniority and the fact that you are clearly correct', resultId: 'rishte' },
          { text: 'Lead quietly. Fewer words. More done. Zero drama', resultId: 'pushpa' },
        ],
      },
      {
        text: 'One word that describes your public persona:',
        options: [
          { text: 'Untouchable', resultId: 'don' },
          { text: 'Irreplaceable', resultId: 'maa' },
          { text: 'Authoritative', resultId: 'rishte' },
          { text: 'Unreadable', resultId: 'pushpa' },
        ],
      },
    ],
  },

  // ── QUIZ 10: INDIAN SNACK ───────────────────────────────────────────────────
  {
    id: 'indian-snack',
    title: 'Which Indian Snack Are You?',
    emoji: '🍟',
    themeColor: '#F4A261',
    results: [
      {
        id: 'samosa',
        name: 'Samosa',
        tagline: 'A golden exterior hiding surprising depth. Everyone underestimates what is inside.',
        color: '#D4A017',
        imageUrl: '/images/Samosa.jpeg',
      },
      {
        id: 'jalebi',
        name: 'Jalebi',
        tagline: 'Complicated, sweet, and utterly impossible to have just one of.',
        color: '#F77F00',
        imageUrl: '/images/Jalebi.jpg',
      },
      {
        id: 'pakora',
        name: 'Pakora',
        tagline: "Best enjoyed in chaotic weather. You are everyone's comfort person.",
        color: '#6B4226',
        imageUrl: '/images/Pakora.jpg',
      },
      {
        id: 'pani-puri',
        name: 'Pani Puri',
        tagline: 'An explosion of contradictions that somehow works perfectly every single time.',
        color: '#2A9D8F',
        imageUrl: '/images/Pani Puri.jpg',
      },
    ],
    questions: [
      {
        text: 'What do people get when they first meet you vs when they really know you?',
        options: [
          { text: 'Polished on the outside. Layers of surprise on the inside', resultId: 'samosa' },
          { text: 'Sweet upfront and somehow even sweeter once they are hooked', resultId: 'jalebi' },
          { text: 'Warm immediately. What you see is entirely what you get', resultId: 'pakora' },
          { text: 'A lot at once. Intense, surprising, and somehow they come back for more', resultId: 'pani-puri' },
        ],
      },
      {
        text: 'Pick your ideal weather:',
        options: [
          { text: 'Cool and crisp. You show up best when the energy is just right', resultId: 'samosa' },
          { text: 'Warm and golden. Festive, bright, everything a little elevated', resultId: 'jalebi' },
          { text: 'Rainy and grey. You are literally made for this moment', resultId: 'pakora' },
          { text: 'Hot and chaotic. You thrive when the stakes are high', resultId: 'pani-puri' },
        ],
      },
      {
        text: 'Your friend group role:',
        options: [
          { text: 'The one with hidden depths that keep surprising everyone', resultId: 'samosa' },
          { text: 'The one nobody can quit even when they try', resultId: 'jalebi' },
          { text: 'The comfort person. Called in every crisis, every bad day', resultId: 'pakora' },
          { text: 'The chaotic one who somehow makes everything more interesting', resultId: 'pani-puri' },
        ],
      },
      {
        text: 'How do you handle a high-pressure moment?',
        options: [
          { text: 'Stay composed on the outside and deal with the inner chaos privately', resultId: 'samosa' },
          { text: 'Get a little dramatic but land beautifully in the end', resultId: 'jalebi' },
          { text: 'Be the calm, grounding presence everyone gravitates toward', resultId: 'pakora' },
          { text: 'Explode into action immediately and somehow it all works out', resultId: 'pani-puri' },
        ],
      },
      {
        text: 'What is your relationship with routine?',
        options: [
          { text: 'Structured on the outside. You have a surprising flexibility no one expects', resultId: 'samosa' },
          { text: 'You spiral but you always come back around to exactly where you started', resultId: 'jalebi' },
          { text: 'You thrive with consistency. Comfort is a feature, not a bug', resultId: 'pakora' },
          { text: 'Routine is a myth. Every day is a completely different experience', resultId: 'pani-puri' },
        ],
      },
      {
        text: 'Someone needs cheering up. Your move:',
        options: [
          { text: 'Show up unexpectedly with something thoughtful they did not ask for', resultId: 'samosa' },
          { text: 'Be so irresistible and fun that they forget to be sad', resultId: 'jalebi' },
          { text: 'Sit with them, feed them, and make the world feel smaller and safer', resultId: 'pakora' },
          { text: 'Arrive with chaotic energy and drag them out of their head entirely', resultId: 'pani-puri' },
        ],
      },
      {
        text: 'Pick a philosophy:',
        options: [
          { text: 'Never judge a thing by its outside', resultId: 'samosa' },
          { text: 'Life is short. Be sweet and a little extra', resultId: 'jalebi' },
          { text: 'The best moments need no occasion. Just warmth and good company', resultId: 'pakora' },
          { text: 'Go big, go bold, go all in — every single time', resultId: 'pani-puri' },
        ],
      },
    ],
  },
]
