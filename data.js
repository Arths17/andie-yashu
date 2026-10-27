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
    front: "you listen to me yap",
    back: "you let me talk whenever i need to, even about stuff you don't know anything about, and you never make me feel like too much.",
  },
  {
    front: "you're so caring",
    back: "you notice when i need someone and you're just there. every single time.",
  },
  {
    front: "you say congrats like you mean it",
    back: "you get actually happy when something goes right for me. it makes the whole thing feel bigger.",
  },
  {
    front: "you push me",
    back: "you're always trying to get me to do my best, and it works. i want to make you proud.",
  },
  {
    front: "your tams stories",
    back: "you start telling one and five minutes later we're both dying laughing.",
  },
  {
    front: "f1 talk with you",
    back: "we start on f1 and end up laughing about random stuff for an hour. my favorite conversations.",
  },
  {
    front: "you helped me lock in",
    back: "thinking about our future made me take studying way more seriously. that's all you.",
  },
  {
    front: "you fall asleep on me",
    back: "library date no. 2, your head on my shoulder. i did not move. i'd have stayed all day.",
  },
  {
    front: "tongue out in every photo",
    back: "i went through all our pictures to make this site and you do it in like half of them. i'm not mad.",
  },
  {
    front: "i miss you so much",
    back: "i miss just being around you. i want to be part of your day, even the boring parts.",
  },
  {
    front: "next time i'm spinning you",
    back: "when i see you i'm hugging you and spinning you around. no warning. get ready.",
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
  text: "no list covers it. i miss you every single day because you make my life better just by being in it. next time i see you i'm not letting go for a while.",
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
  "i asked you out at grapevine on july 30th and you said yes, which still feels fake. then the library, the fountain with the sign, hoco in matching green, you asleep on my shoulder. i replay all of it.",
  "you listen when i need to talk, even about stuff you've never heard of. you're louder than anyone when something goes right for me, and you push me to do my best without it ever feeling like pressure. thinking about our future is why i've been locking in. that's you.",
  "we're long distance, kind of, and i miss you way more than i know how to say. i miss being part of your day, even the boring parts. next time i see you i'm picking you up and spinning you around. no warning.",
  "and we laugh about everything. your tams stories, f1, nothing at all. you make normal stuff my favorite part of the day.",
  "happy 3 months. i'd like about a hundred more.",
];

// the little line right above your name at the bottom of the letter
const signoff = "yours (obviously),";
