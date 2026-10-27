// ============================================================
// all the stuff you swap out lives in here. names and dates are in script.js (CONFIG).
// everything below is placeholder, rewrite it in your own words.
// ============================================================


// ---------- TIMELINE ----------
// one object per scrapbook page, oldest first.
// img: drop the photo in /images and match the filename (see images/README.md)
// alt: describe the photo in a few words (for screen readers)
// if a photo is missing the page shows a "photo goes here" box instead of breaking
const timeline = [
  // pos (optional) = which part of the photo stays visible when it's cropped, "x% y%"
  // date can be a real date or any little label you like
  {
    date: "jul 30",
    caption: "the day i asked you out. you looked so cute holding that giant drink, and i still can't believe you said yes",
    img: "images/mall-drink.jpg",
    alt: "Yashu holding a huge drink in the mall with her tongue out",
    pos: "50% 30%",
  },
  {
    date: "jul 30, still",
    caption: "i couldn't stop reaching for your hand. i wasn't going to let go",
    img: "images/mall-hand.jpg",
    alt: "Yashu sitting among the bargain bins while a hand reaches for hers",
    pos: "50% 30%",
  },
  {
    date: "jul 30, food court",
    caption: "you looking off like a movie scene. i couldn't stop staring",
    img: "images/mall-foodcourt.jpg",
    alt: "Yashu sitting at a table in the food court",
    pos: "50% 35%",
  },
  {
    date: "jul 30, same day",
    caption: "cheek kiss, and i'm making this face. no regrets",
    img: "images/mall-kiss.jpg",
    alt: "Yashu kissing Andie on the cheek in the food court",
    pos: "50% 40%",
  },
  {
    date: "aug 20",
    caption: "library date no. 1. about forty selfies, you on my shoulder, tongue out, obviously",
    img: "images/library-selfie.jpg",
    alt: "Yashu resting her head on Andie's shoulder with her tongue out",
    pos: "50% 40%",
  },
  {
    date: "aug 20, end of the night",
    caption: "and then i pulled out a sign. me holding it, you giving me the look. i was so nervous",
    img: "images/proposal-before.jpg",
    alt: "Andie holding the hoco sign while Yashu watches by the fountain",
    pos: "50% 45%",
  },
  {
    date: "aug 20, hoco proposal",
    caption: "fountain, a sign, me trying to act normal. you said yes, thank god",
    img: "images/proposal-sign.jpg",
    alt: "the two of us posing by the fountain with the hoco sign",
    pos: "50% 40%",
  },
  {
    date: "sep 26",
    caption: "hoco. matching green, and you covering my whole face for no reason, which is on brand",
    img: "images/hoco.jpg",
    alt: "Yashu in a green dress covering Andie's face with her hands at homecoming",
    pos: "50% 45%",
  },
  {
    date: "oct 10",
    caption: "library date no. 2. you fell asleep on me and i did not move, obviously",
    img: "images/library.jpg",
    alt: "Yashu asleep against Andie's shoulder at the library",
    pos: "50% 40%",
  },
];


// ---------- REASONS ----------
// front = the short version you see first, back = the longer one after you tap.
// keep the back under ~150 characters or it won't fit on the card.
// you can add or remove as many as you want
const reasons = [
  {
    front: "your laugh",
    back: "you start laughing before you finish the story and then can't finish it. best part of my day, every time.",
  },
  {
    front: "you're always cold",
    back: "and you steal my hoodie like it's a law. i stopped pretending i want it back.",
  },
  {
    front: "car karaoke",
    back: "full volume, zero shame, hitting every note except the actual notes. i'd drive anywhere for it.",
  },
  {
    front: "you remember the small stuff",
    back: "my order, my dumb stories, the name of my cousin's dog. nobody does that. you do it casually.",
  },
  {
    front: "you're bossy about food",
    back: "'no, get the other one' and you're right every single time. it's annoying and i love it.",
  },
  {
    front: "your 2am texts",
    back: "half sentences, no punctuation, completely unhinged. my favorite thing in my phone.",
  },
  {
    front: "kind of intimidating",
    back: "until you smile and it's just you being a goofball. i got lucky and got to see both.",
  },
  {
    front: "you dance while the food heats up",
    back: "no music on, just vibes. i pretend i'm busy so i can keep watching.",
  },
  {
    front: "you make me do things",
    back: "go places, try stuff, get off the couch. honestly it's your fault i have a social life now.",
  },
  {
    front: "you picked me",
    back: "still can't believe it. i'm not going to ask for a recount.",
  },
];

// the last card, the bigger one
const surprise = {
  front: "tap for a surprise",
  title: "ok, the real one",
  text: "i don't have a perfect list, because the real reason is just that it's you. 3 months in and i still get a little dumb when you walk in. not planning on that changing.",
};


// ---------- TATE CORNER ----------
// title = the song name, note = your caption (your words, not lyrics)
// swap these for the ones that actually mean something to you two
const songs = [
  // her favorite, so it's first. rewrite this caption in your own words
  { title: "housewife", note: "your song. you turn it up the second it comes on, no warning." },
  { title: "greedy", note: "first song you made me play twice in a row. i knew i was cooked." },
  { title: "exes", note: "we both go loud on the same part in the car. neither of us can sing." },
  { title: "you broke me first", note: "you sent me this before we were even a thing. so dramatic. i loved it." },
  { title: "she's all i wanna be", note: "you getting ready for literally anything. icon behavior." },
  { title: "run for the hills", note: "our official late-to-everything song." },
  { title: "sports car", note: "windows down, you driving, me pretending to know every word." },
  { title: "it's ok i'm ok", note: "for the days one of us is being dramatic. (it's you. it's me. it's both.)" },
  { title: "just keep watching", note: "the one i'll think of every time i see you walk into a room." },
];


// ---------- CLOSING LETTER ----------
// each string is a paragraph. a "hey [her name]," line gets added on top automatically
// and it's signed with your name from CONFIG, so don't add those here.
// keep it short, it types out one letter at a time
const letter = [
  "i'm bad at this stuff so i made a website instead, which is somehow the more embarrassing choice.",
  "three months ago i didn't know what your face does when you're trying not to laugh. now i can spot it from across a room, and it's my favorite thing.",
  "thanks for putting up with me. the 1am voice memos, the bad directions, letting me pick the movie (i know you let me). i like who i am around you.",
  "anyway. happy 3 months. i'd like about a hundred more.",
];

// the little line right above your name at the bottom of the letter
const signoff = "yours (obviously),";
