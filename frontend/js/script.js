// Exact cards from "A Hundred Quiet Ways of Loving You - Deeper Edition" PDF
const quietWays = [
  { id: 1, category: "A Quiet Way", text: "I love you in the quiet moments when there is nothing to prove and nowhere we need to be. Just having you beside me makes an ordinary moment feel like somewhere I belong." },
  { id: 2, category: "A Quiet Way", text: "I hope you understand that you don't have to be happy, beautiful, strong, or certain every day to be loved. You are allowed to be human with me." },
  { id: 3, category: "A Quiet Way", text: "I don't love you because you make every day easy. I love you because even on ordinary days, sharing life with you feels meaningful." },
  { id: 4, category: "A Quiet Way", text: "There are parts of you that you may overlook because you live with them every day. I wish you could borrow my eyes for a moment and see how much there is to admire." },
  { id: 5, category: "A Quiet Way", text: "I want to know you beyond the version of yourself that you show the world: the thoughts you keep to yourself, the fears you rarely name, and the dreams you're still learning to trust." },
  { id: 6, category: "A Quiet Way", text: "Sometimes love is not a grand declaration. Sometimes it is remembering what matters to you, listening without rushing, and making sure you don't feel alone in what you're carrying." },
  { id: 7, category: "A Quiet Way", text: "I love that I get to meet you in the middle of becoming. Neither of us has to arrive perfectly formed; we can keep learning, growing, and choosing to be gentle." },
  { id: 8, category: "A Quiet Way", text: "I hope my love never feels like another expectation placed on your shoulders. I want it to feel like room to breathe, room to rest, and room to be yourself." },
  { id: 9, category: "A Quiet Way", text: "You don't need to have the right words when something hurts. I would rather sit with the silence and understand you slowly than make you feel hurried into explaining." },
  { id: 10, category: "A Quiet Way", text: "I love the person you are when nobody is watching: the way you think, the things you care about, and the small kindnesses you may not even notice." },
  { id: 11, category: "A Quiet Way", text: "I want to remember the details that make you you—not because I am afraid of forgetting, but because paying attention is one of the ways I know how to love." },
  { id: 12, category: "A Quiet Way", text: "Your presence has taught me that peace can be found in something very simple: a familiar voice, an honest conversation, or the comfort of knowing someone is there." },
  { id: 13, category: "A Quiet Way", text: "I don't need every moment with you to become a memory worth photographing. Some moments are precious precisely because they belong only to us." },
  { id: 14, category: "A Quiet Way", text: "I love hearing about your day, even the parts that seem insignificant. Your life is not a collection of highlights to me; I care about the in-between, too." },
  { id: 15, category: "A Quiet Way", text: "I hope you never feel that you must earn tenderness by being easy to love. You deserve patience even when you're overwhelmed, uncertain, or still finding your way." },
  { id: 16, category: "A Quiet Way", text: "I want to celebrate your happiness without making it about me, and support your dreams without asking you to make them smaller so I can feel secure." },
  { id: 17, category: "A Quiet Way", text: "I love the way your mind moves: the questions you ask, the connections you make, and the things that make you pause and see the world differently." },
  { id: 18, category: "A Quiet Way", text: "When life becomes loud, I hope we can be honest enough to ask what we need and kind enough to listen to the answer." },
  { id: 19, category: "A Quiet Way", text: "I don't want to know only what makes you smile. I want to understand what weighs on your heart, what makes you feel safe, and what helps you feel like yourself again." },
  { id: 20, category: "A Quiet Way", text: "Even when I cannot fix a difficult day, I can still take your feelings seriously. You never have to convince me that something matters to you." },
  { id: 21, category: "A Quiet Way", text: "I love that you are your own person, with a life, a history, and a future that existed before me. I want to be part of it without taking it over." },
  { id: 22, category: "A Quiet Way", text: "I hope the way I love you reminds you that closeness and freedom can exist together. You can have your own space and still be deeply cherished." },
  { id: 23, category: "A Quiet Way", text: "I notice the courage it takes to keep showing up, especially on days when you don't feel particularly brave. I hope you give yourself credit for that." },
  { id: 24, category: "A Quiet Way", text: "I love your laughter, but I don't expect you to be cheerful for my comfort. Your sadness deserves care just as much as your happiness deserves celebration." },
  { id: 25, category: "A Quiet Way", text: "I want to keep discovering you, because loving someone should never mean assuming there is nothing left to learn." },
  { id: 26, category: "A Quiet Way", text: "Sometimes I think the most romantic thing is being known gently: having someone remember your little preferences and respect the parts of you that are still tender." },
  { id: 27, category: "A Quiet Way", text: "I love the conversations that wander, the pauses that feel comfortable, and the moments when we don't need to fill every silence." },
  { id: 28, category: "A Quiet Way", text: "I hope you feel safe enough to disagree with me, tell me when I am wrong, and be honest even when the conversation is difficult. Your voice matters here." },
  { id: 29, category: "A Quiet Way", text: "I don't want us to measure love only by how intensely we feel. I want it to show in how carefully we treat each other, especially when things are hard." },
  { id: 30, category: "A Quiet Way", text: "I love the way you make me curious about the world you carry inside you. Every story gives me another reason to listen a little closer." },
  { id: 31, category: "A Quiet Way", text: "You are allowed to outgrow old versions of yourself. I don't want to hold you still; I want to keep getting to know who you become." },
  { id: 32, category: "A Quiet Way", text: "I hope you never confuse a difficult season with being difficult to love. You are worthy of care even when life is not going smoothly." },
  { id: 33, category: "A Quiet Way", text: "I love that your smallest joys matter. Tell me about the song you played twice, the food you enjoyed, or the little thing that made you smile." },
  { id: 34, category: "A Quiet Way", text: "I want to be thoughtful with your trust. It is not something I am entitled to; it is something I hope to keep deserving through honesty and consistency." },
  { id: 35, category: "A Quiet Way", text: "Your dreams do not need to make sense to everyone for them to matter. I want to hear about them before the world has decided whether they are possible." },
  { id: 36, category: "A Quiet Way", text: "I love the ordinary ways you let me into your life: a quick update, a passing thought, or a story you remembered halfway through the day." },
  { id: 37, category: "A Quiet Way", text: "I hope we never become too familiar to say thank you, too comfortable to apologize, or too proud to make room for each other's feelings." },
  { id: 38, category: "A Quiet Way", text: "Being loved should not mean being monitored or managed. I want you to feel trusted, respected, and free to remain fully yourself." },
  { id: 39, category: "A Quiet Way", text: "I love the tenderness you show in small ways. It tells me something about your heart that grand gestures could never explain." },
  { id: 40, category: "A Quiet Way", text: "I want to be present for the unremarkable days, because most of life happens there. I think there is something beautiful about choosing each other in the everyday." },
  { id: 41, category: "A Quiet Way", text: "Even when distance or busy days keep us from talking as much as we'd like, I hope we remember that care is built through understanding, not keeping score." },
  { id: 42, category: "A Quiet Way", text: "I love that you have your own opinions, boundaries, and ways of seeing things. I don't need you to become more like me to feel close to you." },
  { id: 43, category: "A Quiet Way", text: "I hope I can learn the difference between when you need advice, when you need reassurance, and when you simply need someone to listen." },
  { id: 44, category: "A Quiet Way", text: "Your worth does not rise and fall with your productivity, your appearance, or how much you manage to give other people. You matter before you do anything at all." },
  { id: 45, category: "A Quiet Way", text: "I love the way a simple moment can stay with me: your voice, a shared joke, or the feeling of being understood without having to explain everything." },
  { id: 46, category: "A Quiet Way", text: "I want our love to make both of us braver about being honest, not more afraid of saying the wrong thing." },
  { id: 47, category: "A Quiet Way", text: "You don't have to hide the parts of your story that are still healing. We can speak about them with care, while remembering that neither of us is responsible for fixing the other." },
  { id: 48, category: "A Quiet Way", text: "I love that there is so much more to you than what can fit into a photograph or a first impression. The deeper I look, the more I want to understand." },
  { id: 49, category: "A Quiet Way", text: "I hope you know that asking for space does not make you unloving, and needing reassurance does not make you too much. We can learn to care for both needs." },
  { id: 50, category: "A Quiet Way", text: "I want to celebrate the person you are becoming, not compare you with who you used to be or who someone else expects you to be." },
  { id: 51, category: "A Quiet Way", text: "I love when you share something you are passionate about. Your excitement makes me want to understand it, even if it is new to me." },
  { id: 52, category: "A Quiet Way", text: "I hope the love between us is not a place where either of us has to disappear. I want us to grow as individuals and still find our way toward each other." },
  { id: 53, category: "A Quiet Way", text: "Some days, the best thing I can offer is a steady presence. I may not always have a perfect answer, but I can try to meet you with patience." },
  { id: 54, category: "A Quiet Way", text: "I love your imperfect, unfinished, still-learning self. That is the real person I get to know, and that is the person I want to treat with tenderness." },
  { id: 55, category: "A Quiet Way", text: "I want to remember what makes a hard day softer for you, and also respect that sometimes you need to find your own way through it." },
  { id: 56, category: "A Quiet Way", text: "You don't owe me constant access to every thought or every hour. I want closeness that comes from trust, not pressure." },
  { id: 57, category: "A Quiet Way", text: "I love the way you can make me pause and notice beauty in things I might otherwise pass by." },
  { id: 58, category: "A Quiet Way", text: "I hope I never take your effort for granted. The small ways you show care deserve to be noticed, not simply expected." },
  { id: 59, category: "A Quiet Way", text: "I want us to be able to laugh freely, speak honestly, and repair things when we misunderstand each other. Not perfectly, but sincerely." },
  { id: 60, category: "A Quiet Way", text: "Your quiet is not empty to me. Even when you have little to say, I can still appreciate the person sitting on the other side of that silence." },
  { id: 61, category: "A Quiet Way", text: "I love the little things you choose for yourself: your favorite comforts, your familiar routines, and the details that make a day feel like yours." },
  { id: 62, category: "A Quiet Way", text: "I hope you never feel you must compete for a place in my life. Love should be offered with clarity, respect, and actions that match its words." },
  { id: 63, category: "A Quiet Way", text: "I want to know what makes you feel appreciated, because the way I express love should not matter more than the way you receive it." },
  { id: 64, category: "A Quiet Way", text: "I love that we can be two separate people and still build something shared—made of conversations, care, laughter, and the ordinary decisions to show up." },
  { id: 65, category: "A Quiet Way", text: "Even when I miss you, I want my affection to leave you feeling free rather than guilty. Missing someone should never become a debt they have to repay." },
  { id: 66, category: "A Quiet Way", text: "I hope you can be proud of how far you've come, including the progress nobody else can see." },
  { id: 67, category: "A Quiet Way", text: "I love your softness, but I also respect your strength. You should never have to choose between being gentle and having boundaries." },
  { id: 68, category: "A Quiet Way", text: "I want to keep making memories that are not extravagant, just honest: meals, errands, long talks, quiet evenings, and days that feel like home." },
  { id: 69, category: "A Quiet Way", text: "You deserve to be listened to without having to make your feelings sound smaller or more convenient." },
  { id: 70, category: "A Quiet Way", text: "I love the things you tell me more than once. If they matter to you, I don't mind hearing them again." },
  { id: 71, category: "A Quiet Way", text: "I hope we can keep choosing understanding over assumptions and questions over conclusions. I want to know what you mean, not just react to what I hear." },
  { id: 72, category: "A Quiet Way", text: "I love that your life is yours. I want to support the people you love, the goals you pursue, and the parts of yourself that need room to grow." },
  { id: 73, category: "A Quiet Way", text: "Some of my favorite moments are the ones that would look ordinary to anyone else. They matter because I get to share them with you." },
  { id: 74, category: "A Quiet Way", text: "I hope my affection is something you can feel in the consistency of my actions, not only in the beautiful things I know how to say." },
  { id: 75, category: "A Quiet Way", text: "I love that you are not a finished story. There are places you haven't been, things you haven't tried, and versions of yourself you haven't met yet." },
  { id: 76, category: "A Quiet Way", text: "I want to be gentle with your vulnerabilities and honest about my own. Neither of us should have to pretend to be invulnerable to deserve love." },
  { id: 77, category: "A Quiet Way", text: "You make me want to pay attention—not just to you, but to the way I show up in the lives of people I care about." },
  { id: 78, category: "A Quiet Way", text: "I love the thought of learning the small language of us: the jokes, the familiar phrases, the gestures, and the ways we say 'I'm here' without making a speech." },
  { id: 79, category: "A Quiet Way", text: "I hope you remember that rest is not something you have to justify. You are allowed to pause and still be moving forward." },
  { id: 80, category: "A Quiet Way", text: "I want to hear about the things that scare you as well as the things you're excited for. Both are part of the life you're trusting me to know." },
  { id: 81, category: "A Quiet Way", text: "I love when you let yourself be silly around me. There is a kind of closeness in not needing to look composed all the time." },
  { id: 82, category: "A Quiet Way", text: "I hope we never use love as a reason to ignore hurt. I want us to be tender enough to care and mature enough to talk things through." },
  { id: 83, category: "A Quiet Way", text: "You are not a burden for having needs. I may not always know the answer immediately, but I want to understand them rather than dismiss them." },
  { id: 84, category: "A Quiet Way", text: "I love how many small details make you unmistakably yourself. I wouldn't trade those details for some imagined, easier version of you." },
  { id: 85, category: "A Quiet Way", text: "I want to make room for both celebration and quiet recovery. A good relationship should have space for the whole range of being human." },
  { id: 86, category: "A Quiet Way", text: "I hope you feel admired for your character, your choices, and your heart—not only for the things people can see at a glance." },
  { id: 87, category: "A Quiet Way", text: "I love that even after a long day, there can be comfort in a simple thought of you. It doesn't erase the hard parts; it gives them a softer edge." },
  { id: 88, category: "A Quiet Way", text: "I want to keep asking about your world, even after I know the basics. People are always changing, and you deserve to be met as you are now." },
  { id: 89, category: "A Quiet Way", text: "I hope you never feel pressured to respond perfectly or immediately. I value honest connection more than a performance of constant availability." },
  { id: 90, category: "A Quiet Way", text: "I love the way you bring your own perspective into my life. Being close to you doesn't make my world smaller; it gives me more ways to see it." },
  { id: 91, category: "A Quiet Way", text: "I want to be someone who can celebrate your independence without feeling threatened by it, and offer closeness without asking you to give up your space." },
  { id: 92, category: "A Quiet Way", text: "I hope we can make apologies that lead to change, promises that become habits, and affection that remains respectful even during disagreements." },
  { id: 93, category: "A Quiet Way", text: "I love the quiet privilege of being someone you choose to tell about your day. I know that trust is built, and I don't want to treat it casually." },
  { id: 94, category: "A Quiet Way", text: "Whatever season you're in, I hope you remember that you are more than what this moment asks of you. You are still worthy of gentleness." },
  { id: 95, category: "A Quiet Way", text: "I don't need a perfect future to be grateful for what we share now. I just hope we keep meeting each other with honesty, care, and open hearts." },
  { id: 96, category: "A Quiet Way", text: "If I could leave you with one thought, it would be this: you do not have to become anyone else to be worthy of a love that is patient, thoughtful, and real." },
  // Words to Keep Close (Quotes)
  { id: 97, category: "Words to Keep Close", text: "I have come to love myself for who I am, for who I was, and for who I hope to become.", author: "RM (BTS), UN General Assembly speech, 2018" },
  { id: 98, category: "Words to Keep Close", text: "Life goes on.", author: "BTS, song title, 2020" },
  { id: 99, category: "Words to Keep Close", text: "You never walk alone.", author: "BTS, album title, 2017" },
  { id: 100, category: "Words to Keep Close", text: "Love yourself.", author: "BTS, album series title" },
  { id: 101, category: "Words to Keep Close", text: "The wound is the place where the Light enters you.", author: "Rumi, commonly translated" },
  { id: 102, category: "Words to Keep Close", text: "Where there is love there is life.", author: "Mahatma Gandhi, commonly attributed" },
  { id: 103, category: "Words to Keep Close", text: "If I know what love is, it is because of you.", author: "Hermann Hesse" },
  { id: 104, category: "Words to Keep Close", text: "We accept the love we think we deserve.", author: "Stephen Chbosky, The Perks of Being a Wallflower" },
  { id: 105, category: "Words to Keep Close", text: "There is no charm equal to tenderness of heart.", author: "Jane Austen, Emma" },
  { id: 106, category: "Words to Keep Close", text: "The best thing to hold onto in life is each other.", author: "Commonly attributed to Audrey Hepburn" }
];

// State Management
let currentIndex = 0;
let isAnimating = false;
let favorites = JSON.parse(localStorage.getItem('quietWaysFavs') || '[]');
let readSet = new Set(JSON.parse(localStorage.getItem('quietWaysRead') || '[1]'));
let activeCategoryFilter = 'All';

// DOM Elements
const appBody = document.getElementById('app-body');
const welcomeScreen = document.getElementById('welcome-screen');
const deckScreen = document.getElementById('deck-screen');
const openCardsBtn = document.getElementById('open-cards-btn');
const backToCoverBtn = document.getElementById('back-to-cover-btn');
const glowToggleBtn = document.getElementById('glow-toggle-btn');

const activeCard = document.getElementById('active-card');
const cardCategory = document.getElementById('card-category');
const cardNumber = document.getElementById('card-number');
const cardText = document.getElementById('card-text');
const cardAuthor = document.getElementById('card-author');
const favToggleBtn = document.getElementById('fav-toggle-btn');
const favIcon = document.getElementById('fav-icon');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');

const progressFill = document.getElementById('progress-fill');
const readCountLabel = document.getElementById('read-count-label');
const favCountHeader = document.getElementById('fav-count-header');

const favsModal = document.getElementById('favs-modal');
const openFavsBtn = document.getElementById('open-favs-btn');
const closeFavsBtn = document.getElementById('close-favs-btn');
const favsList = document.getElementById('favs-list');

const browseModal = document.getElementById('browse-modal');
const openBrowseBtn = document.getElementById('open-browse-btn');
const closeBrowseBtn = document.getElementById('close-browse-btn');
const categoryFilters = document.getElementById('category-filters');
const browseGrid = document.getElementById('browse-grid');

const categories = ['All', 'A Quiet Way', 'Words to Keep Close'];

// Helpers
const formatNum = (n) => String(n).padStart(2, '0');

function updateProgress() {
  const count = readSet.size;
  const pct = Math.min(100, Math.max(1, (count / quietWays.length) * 100));
  progressFill.style.width = `${pct}%`;
  readCountLabel.textContent = `${count} of ${quietWays.length} read`;
  favCountHeader.textContent = `${favorites.length} hearted`;
  localStorage.setItem('quietWaysRead', JSON.stringify(Array.from(readSet)));
  localStorage.setItem('quietWaysFavs', JSON.stringify(favorites));
}

function updateFavIcon() {
  const cardId = quietWays[currentIndex].id;
  const isFav = favorites.includes(cardId);
  if (isFav) {
    favIcon.setAttribute('fill', '#C24D6B');
    favIcon.setAttribute('stroke', '#C24D6B');
  } else {
    favIcon.setAttribute('fill', 'none');
    favIcon.setAttribute('stroke', 'currentColor');
  }
}

function renderCardContent() {
  const card = quietWays[currentIndex];
  cardCategory.textContent = card.category;
  cardNumber.textContent = `${formatNum(card.id)} / ${quietWays.length}`;
  cardText.textContent = `“${card.text}”`;
  if (card.author) {
    cardAuthor.textContent = `— ${card.author}`;
    cardAuthor.classList.remove('hidden');
  } else {
    cardAuthor.textContent = '';
    cardAuthor.classList.add('hidden');
  }
  readSet.add(card.id);
  updateFavIcon();
  updateProgress();
}

function goToCard(newIndex, direction = 'next') {
  if (isAnimating) return;
  if (newIndex < 0) newIndex = quietWays.length - 1;
  if (newIndex >= quietWays.length) newIndex = 0;

  isAnimating = true;
  const outClass = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
  const prepareClass = direction === 'next' ? 'slide-in-prepare-right' : 'slide-in-prepare-left';

  activeCard.classList.add(outClass);

  setTimeout(() => {
    currentIndex = newIndex;
    renderCardContent();
    activeCard.classList.remove(outClass);
    activeCard.classList.add(prepareClass);
    void activeCard.offsetWidth; // Force reflow
    activeCard.classList.remove(prepareClass);
    setTimeout(() => { isAnimating = false; }, 320);
  }, 240);
}

// Floating Heart Micro-interaction
function spawnFloatingHeart() {
  const heart = document.createElement('div');
  heart.className = 'floating-heart text-[#C24D6B]';
  heart.style.left = '50%';
  heart.style.top = '0';
  heart.innerHTML = `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
  favToggleBtn.parentElement.appendChild(heart);
  setTimeout(() => heart.remove(), 950);
}

// Event Listeners: Screen Transitions
openCardsBtn.addEventListener('click', () => {
  welcomeScreen.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
  setTimeout(() => {
    welcomeScreen.classList.add('hidden');
    deckScreen.classList.remove('hidden');
    deckScreen.classList.add('flex');
    renderCardContent();
  }, 380);
});

backToCoverBtn.addEventListener('click', () => {
  deckScreen.classList.add('hidden');
  deckScreen.classList.remove('flex');
  welcomeScreen.classList.remove('hidden', 'opacity-0', 'scale-95', 'pointer-events-none');
});

glowToggleBtn.addEventListener('click', () => {
  appBody.classList.toggle('gentle-glow');
});

// Event Listeners: Navigation
prevBtn.addEventListener('click', () => goToCard(currentIndex - 1, 'prev'));
nextBtn.addEventListener('click', () => goToCard(currentIndex + 1, 'next'));
shuffleBtn.addEventListener('click', () => {
  let rand = Math.floor(Math.random() * quietWays.length);
  if (rand === currentIndex) rand = (rand + 1) % quietWays.length;
  goToCard(rand, 'next');
});

favToggleBtn.addEventListener('click', () => {
  const cardId = quietWays[currentIndex].id;
  const idx = favorites.indexOf(cardId);
  if (idx === -1) {
    favorites.push(cardId);
    spawnFloatingHeart();
  } else {
    favorites.splice(idx, 1);
  }
  favIcon.classList.add('scale-125');
  setTimeout(() => favIcon.classList.remove('scale-125'), 200);
  updateFavIcon();
  updateProgress();
});

// Keyboard Support
document.addEventListener('keydown', (e) => {
  if (deckScreen.classList.contains('hidden')) return;
  if (e.key === 'ArrowRight') goToCard(currentIndex + 1, 'next');
  if (e.key === 'ArrowLeft') goToCard(currentIndex - 1, 'prev');
});

// Touch Swipe Support
let touchStartX = 0;
let touchEndX = 0;
activeCard.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

activeCard.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchEndX - touchStartX;
  if (Math.abs(diff) > 50) {
    if (diff < 0) goToCard(currentIndex + 1, 'next');
    else goToCard(currentIndex - 1, 'prev');
  }
}, { passive: true });

// Favorites Modal
function renderFavorites() {
  favsList.innerHTML = '';
  if (favorites.length === 0) {
    favsList.innerHTML = `<div class="text-center py-12 text-[#6E3E5C]/80 font-medium">You haven’t hearted any cards yet. Tap the heart on any card that speaks to you.</div>`;
    return;
  }
  const sortedFavs = [...favorites].sort((a, b) => a - b);
  sortedFavs.forEach(id => {
    const card = quietWays.find(c => c.id === id);
    if (!card) return;
    const item = document.createElement('button');
    item.className = 'w-full text-left p-4 rounded-2xl bg-white/55 hover:bg-white/80 border border-white/60 transition flex flex-col gap-1.5 cursor-pointer';
    item.innerHTML = `
      <div class="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#9B3B5A]">
        <span>${card.category}</span>
        <span>${formatNum(card.id)} / ${quietWays.length}</span>
      </div>
      <p class="font-serif text-lg leading-snug text-[#3A1F33] italic">“${card.text}”</p>
      ${card.author ? `<p class="text-[11px] font-semibold text-[#6E3E5C]/80 mt-0.5">— ${card.author}</p>` : ''}
    `;
    item.addEventListener('click', () => {
      closeModal(favsModal);
      goToCard(card.id - 1, 'next');
    });
    favsList.appendChild(item);
  });
}

// Browse Modal
function renderBrowseFilters() {
  categoryFilters.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    const active = cat === activeCategoryFilter;
    btn.className = `px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
      active
        ? 'bg-gradient-to-r from-[#FF7E5F] to-[#9D84B7] text-white shadow-sm'
        : 'bg-white/50 text-[#5C364F] hover:bg-white/80'
    }`;
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeCategoryFilter = cat;
      renderBrowseFilters();
      renderBrowseGrid();
    });
    categoryFilters.appendChild(btn);
  });
}

function renderBrowseGrid() {
  browseGrid.innerHTML = '';
  const filtered = activeCategoryFilter === 'All'
    ? quietWays
    : quietWays.filter(c => c.category === activeCategoryFilter);

  filtered.forEach(card => {
    const isFav = favorites.includes(card.id);
    const isRead = readSet.has(card.id);
    const el = document.createElement('button');
    el.className = `text-left p-4 rounded-2xl border transition flex flex-col gap-1.5 cursor-pointer ${
      card.id - 1 === currentIndex
        ? 'bg-white/85 border-[#FF7E5F]/70 shadow-sm'
        : 'bg-white/50 hover:bg-white/75 border-white/60'
    }`;
    el.innerHTML = `
      <div class="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#6E3E5C]">
        <span>${formatNum(card.id)} · ${card.category}</span>
        <span class="flex items-center gap-1">
          ${isFav ? '<span class="text-[#C24D6B]">♥</span>' : ''}
          ${isRead ? '<span class="w-1.5 h-1.5 rounded-full bg-[#FF7E5F]"></span>' : ''}
        </span>
      </div>
      <p class="font-serif text-base leading-snug text-[#3A1F33] line-clamp-2 italic">“${card.text}”</p>
    `;
    el.addEventListener('click', () => {
      closeModal(browseModal);
      goToCard(card.id - 1, 'next');
    });
    browseGrid.appendChild(el);
  });
}

function openModal(modal) {
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal(modal) {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

openFavsBtn.addEventListener('click', () => {
  renderFavorites();
  openModal(favsModal);
});
closeFavsBtn.addEventListener('click', () => closeModal(favsModal));
favsModal.addEventListener('click', (e) => {
  if (e.target === favsModal) closeModal(favsModal);
});

openBrowseBtn.addEventListener('click', () => {
  renderBrowseFilters();
  renderBrowseGrid();
  openModal(browseModal);
});
closeBrowseBtn.addEventListener('click', () => closeModal(browseModal));
browseModal.addEventListener('click', (e) => {
  if (e.target === browseModal) closeModal(browseModal);
});