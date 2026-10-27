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
    caption: "i didn't want to leave your hand",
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
    caption: "hoco. matching green, and you covering my whole face for no reason. still the cutest thing ever",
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
    front: "tongue out in every photo",
    back: "i went through all our pictures to make this site and you do it in like half of them. i'm not mad.",
  },
  {
    front: "you fall asleep on me",
    back: "library date no. 2, your head on my shoulder. i did not move. i would've stayed like that all day.",
  },
  {
    front: "you said yes",
    back: "to the hoco sign, in front of a fountain, with me being extremely nervous. best yes of my life.",
  },
  {
    front: "housewife",
    back: "it's your song and you love it so much. now i hear it and i just think of you.",
  },
  {
    front: "long distance feels small",
    back: "i don't get to see you as much as i want, but every time i do it's worth the wait.",
  },
  {
    front: "you cover my face",
    back: "at hoco, for no reason at all. still the cutest thing ever.",
  },
  {
    front: "forty selfies",
    back: "you never say no to one more. i look a mess in all of them. you look amazing in all of them.",
  },
  {
    front: "that giant drink",
    back: "grapevine, the day i asked you out. you held it like a trophy. i was already gone.",
  },
  {
    front: "matching green",
    back: "you looked so good at hoco i forgot how to talk. my tie was just along for the ride.",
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
