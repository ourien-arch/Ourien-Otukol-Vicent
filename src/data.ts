import { BibleVerse, Hymn } from './types';

export const BIBLE_BOOKS_DATA = [
  { name: "Genesis", chapters: 50 }, { name: "Exodus", chapters: 40 }, { name: "Leviticus", chapters: 27 },
  { name: "Numbers", chapters: 36 }, { name: "Deuteronomy", chapters: 34 }, { name: "Joshua", chapters: 24 },
  { name: "Judges", chapters: 21 }, { name: "Ruth", chapters: 4 }, { name: "1 Samuel", chapters: 31 },
  { name: "2 Samuel", chapters: 24 }, { name: "1 Kings", chapters: 22 }, { name: "2 Kings", chapters: 25 },
  { name: "1 Chronicles", chapters: 29 }, { name: "2 Chronicles", chapters: 36 }, { name: "Ezra", chapters: 10 },
  { name: "Nehemiah", chapters: 13 }, { name: "Esther", chapters: 10 }, { name: "Job", chapters: 42 },
  { name: "Psalms", chapters: 150 }, { name: "Proverbs", chapters: 31 }, { name: "Ecclesiastes", chapters: 12 },
  { name: "Song of Solomon", chapters: 8 }, { name: "Isaiah", chapters: 66 }, { name: "Jeremiah", chapters: 52 },
  { name: "Lamentations", chapters: 5 }, { name: "Ezekiel", chapters: 48 }, { name: "Daniel", chapters: 12 },
  { name: "Hosea", chapters: 14 }, { name: "Joel", chapters: 3 }, { name: "Amos", chapters: 9 },
  { name: "Obadiah", chapters: 1 }, { name: "Jonah", chapters: 4 }, { name: "Micah", chapters: 7 },
  { name: "Nahum", chapters: 3 }, { name: "Habakkuk", chapters: 3 }, { name: "Zephaniah", chapters: 3 },
  { name: "Haggai", chapters: 2 }, { name: "Zechariah", chapters: 14 }, { name: "Malachi", chapters: 4 },
  { name: "Matthew", chapters: 28 }, { name: "Mark", chapters: 16 }, { name: "Luke", chapters: 24 },
  { name: "John", chapters: 21 }, { name: "Acts", chapters: 28 }, { name: "Romans", chapters: 16 },
  { name: "1 Corinthians", chapters: 16 }, { name: "2 Corinthians", chapters: 13 }, { name: "Galatians", chapters: 6 },
  { name: "Ephesians", chapters: 6 }, { name: "Philippians", chapters: 4 }, { name: "Colossians", chapters: 4 },
  { name: "1 Thessalonians", chapters: 5 }, { name: "2 Thessalonians", chapters: 3 }, { name: "1 Timothy", chapters: 6 },
  { name: "2 Timothy", chapters: 4 }, { name: "Titus", chapters: 3 }, { name: "Philemon", chapters: 1 },
  { name: "Hebrews", chapters: 13 }, { name: "James", chapters: 5 }, { name: "1 Peter", chapters: 5 },
  { name: "2 Peter", chapters: 3 }, { name: "1 John", chapters: 5 }, { name: "2 John", chapters: 1 },
  { name: "3 John", chapters: 1 }, { name: "Jude", chapters: 1 }, { name: "Revelation", chapters: 22 }
];

export const BIBLE_BOOKS = BIBLE_BOOKS_DATA.map(b => b.name);

export const BIBLE_VERSES: BibleVerse[] = [
  { book: "Genesis", chapter: 1, verse: 1, text: "In the beginning God created the heavens and the earth." },
  { book: "Genesis", chapter: 1, verse: 2, text: "Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters." },
  { book: "Genesis", chapter: 1, verse: 3, text: "And God said, 'Let there be light,' and there was light." },
  { book: "Psalms", chapter: 23, verse: 1, text: "The Lord is my shepherd, I lack nothing." },
  { book: "Psalms", chapter: 23, verse: 2, text: "He makes me lie down in green pastures, he leads me beside quiet waters," },
  { book: "Psalms", chapter: 23, verse: 3, text: "he refreshes my soul. He guides me along the right paths for his name's sake." },
  { book: "Psalms", chapter: 23, verse: 4, text: "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me." },
  { book: "Proverbs", chapter: 3, verse: 5, text: "Trust in the Lord with all your heart and lean not on your own understanding;" },
  { book: "Proverbs", chapter: 3, verse: 6, text: "in all your ways submit to him, and he will make your paths straight." },
  { book: "Isaiah", chapter: 40, verse: 31, text: "but those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint." },
  { book: "Matthew", chapter: 5, verse: 14, text: "You are the light of the world. A town built on a hill cannot be hidden." },
  { book: "Matthew", chapter: 5, verse: 15, text: "Neither do people light a lamp and put it under a bowl. Instead they put it on its stand, and it gives light to everyone in the house." },
  { book: "Matthew", chapter: 5, verse: 16, text: "In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven." },
  { book: "Matthew", chapter: 28, verse: 19, text: "Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit," },
  { book: "Matthew", chapter: 28, verse: 20, text: "and teaching them to obey everything I have commanded you. And surely I am with you always, to the very end of the age." },
  { book: "John", chapter: 1, verse: 1, text: "In the beginning was the Word, and the Word was with God, and the Word was God." },
  { book: "John", chapter: 1, verse: 14, text: "The Word became flesh and made his dwelling among us. We have seen his glory, the glory of the one and only Son, who came from the Father, full of grace and truth." },
  { book: "John", chapter: 3, verse: 16, text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
  { book: "John", chapter: 14, verse: 6, text: "Jesus answered, 'I am the way and the truth and the life. No one comes to the Father except through me.'" },
  { book: "Romans", chapter: 8, verse: 28, text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose." },
  { book: "Romans", chapter: 12, verse: 1, text: "Therefore, I urge you, brothers and sisters, in view of God's mercy, to offer your bodies as a living sacrifice, holy and pleasing to God—this is your true and proper worship." },
  { book: "Romans", chapter: 12, verse: 2, text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God's will is—his good, pleasing and perfect will." },
  { book: "1 Corinthians", chapter: 13, verse: 4, text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud." },
  { book: "1 Corinthians", chapter: 13, verse: 5, text: "It does not dishonor others, it is not self-seeking, it is not easily angered, it keeps no record of wrongs." },
  { book: "1 Corinthians", chapter: 13, verse: 6, text: "Love does not delight in evil but rejoices with the truth." },
  { book: "1 Corinthians", chapter: 13, verse: 7, text: "It always protects, always trusts, always hopes, always perseveres." },
  { book: "1 Corinthians", chapter: 13, verse: 13, text: "And now these three remain: faith, hope and love. But the greatest of these is love." },
  { book: "Galatians", chapter: 5, verse: 22, text: "But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness," },
  { book: "Galatians", chapter: 5, verse: 23, text: "gentleness and self-control. Against such things there is no law." },
  { book: "Ephesians", chapter: 2, verse: 8, text: "For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God—" },
  { book: "Ephesians", chapter: 2, verse: 9, text: "not by works, so that no one can boast." },
  { book: "Philippians", chapter: 4, verse: 6, text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God." },
  { book: "Philippians", chapter: 4, verse: 7, text: "And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus." },
  { book: "Philippians", chapter: 4, verse: 13, text: "I can do all this through him who gives me strength." },
  { book: "Colossians", chapter: 3, verse: 23, text: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters," },
  { book: "1 Thessalonians", chapter: 5, verse: 16, text: "Rejoice always," },
  { book: "1 Thessalonians", chapter: 5, verse: 17, text: "pray continually," },
  { book: "1 Thessalonians", chapter: 5, verse: 18, text: "give thanks in all circumstances; for this is God's will for you in Christ Jesus." },
  { book: "2 Timothy", chapter: 3, verse: 16, text: "All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness," },
  { book: "Hebrews", chapter: 11, verse: 1, text: "Now faith is confidence in what we hope for and assurance about what we do not see." },
  { book: "James", chapter: 1, verse: 2, text: "Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds," },
  { book: "James", chapter: 1, verse: 3, text: "because you know that the testing of your faith produces perseverance." },
  { book: "1 Peter", chapter: 5, verse: 7, text: "Cast all your anxiety on him because he cares for you." },
  { book: "1 John", chapter: 1, verse: 9, text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness." },
  { book: "Revelation", chapter: 21, verse: 4, text: "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away." }
];

export const HYMNS: Hymn[] = [
  {
    id: "amazing-grace",
    title: "Amazing Grace",
    author: "John Newton",
    verses: [
      "Amazing grace! How sweet the sound\nThat saved a wretch like me!\nI once was lost, but now am found;\nWas blind, but now I see.",
      "’Twas grace that taught my heart to fear,\nAnd grace my fears relieved;\nHow precious did that grace appear\nThe hour I first believed.",
      "Through many dangers, toils and snares,\nI have already come;\n’Tis grace hath brought me safe thus far,\nAnd grace will lead me home.",
      "When we’ve been there ten thousand years,\nBright shining as the sun,\nWe’ve no less days to sing God’s praise\nThan when we’d first begun."
    ]
  },
  {
    id: "how-great-thou-art",
    title: "How Great Thou Art",
    author: "Carl Boberg",
    verses: [
      "O Lord my God, When I in awesome wonder,\nConsider all the worlds Thy Hands have made;\nI see the stars, I hear the rolling thunder,\nThy power throughout the universe displayed.",
      "Then sings my soul, My Saviour God, to Thee,\nHow great Thou art, How great Thou art.\nThen sings my soul, My Saviour God, to Thee,\nHow great Thou art, How great Thou art!",
      "When through the woods, and forest glades I wander,\nAnd hear the birds sing sweetly in the trees.\nWhen I look down, from lofty mountain grandeur\nAnd see the brook, and feel the gentle breeze.",
      "And when I think, that God, His Son not sparing;\nSent Him to die, I scarce can take it in;\nThat on the Cross, my burden gladly bearing,\nHe bled and died to take away my sin."
    ]
  },
  {
    id: "in-christ-alone",
    title: "In Christ Alone",
    author: "Keith Getty & Stuart Townend",
    verses: [
      "In Christ alone my hope is found,\nHe is my light, my strength, my song;\nThis Cornerstone, this solid Ground,\nFirm through the fiercest drought and storm.\nWhat heights of love, what depths of peace,\nWhen fears are stilled, when strivings cease!\nMy Comforter, my All in All,\nHere in the love of Christ I stand.",
      "In Christ alone! - who took on flesh,\nFullness of God in helpless babe.\nThis gift of love and righteousness,\nScorned by the ones He came to save:\nTill on that cross as Jesus died,\nThe wrath of God was satisfied -\nFor every sin on Him was laid;\nHere in the death of Christ I live."
    ]
  },
  {
    id: "it-is-well",
    title: "It Is Well With My Soul",
    author: "Horatio Spafford",
    verses: [
      "When peace like a river, attendeth my way,\nWhen sorrows like sea billows roll;\nWhatever my lot, Thou hast taught me to say,\nIt is well, it is well, with my soul.",
      "It is well, (it is well),\nWith my soul, (with my soul)\nIt is well, it is well, with my soul.",
      "Though Satan should buffet, though trials should come,\nLet this blest assurance control,\nThat Christ has regarded my helpless estate,\nAnd hath shed His own blood for my soul."
    ]
  },
  {
    id: "be-thou-my-vision",
    title: "Be Thou My Vision",
    author: "Traditional Irish",
    verses: [
      "Be Thou my Vision, O Lord of my heart;\nNaught be all else to me, save that Thou art;\nThou my best Thought, by day or by night,\nWaking or sleeping, Thy presence my light.",
      "Be Thou my Wisdom, and Thou my true Word;\nI ever with Thee and Thou with me, Lord;\nThou my great Father, I Thy true son;\nThou in me dwelling, and I with Thee one."
    ]
  },
  {
    id: "holy-holy-holy",
    title: "Holy, Holy, Holy",
    author: "Reginald Heber",
    verses: [
      "Holy, holy, holy! Lord God Almighty!\nEarly in the morning our song shall rise to Thee;\nHoly, holy, holy, merciful and mighty!\nGod in three Persons, blessed Trinity!",
      "Holy, holy, holy! All the saints adore Thee,\nCasting down their golden crowns around the glassy sea;\nCherubim and seraphim falling down before Thee,\nWho was, and is, and evermore shall be."
    ]
  },
  {
    id: "great-is-thy-faithfulness",
    title: "Great Is Thy Faithfulness",
    author: "Thomas Chisholm",
    verses: [
      "Great is Thy faithfulness, O God my Father,\nThere is no shadow of turning with Thee;\nThou changest not, Thy compassions, they fail not\nAs Thou hast been Thou forever wilt be.",
      "Great is Thy faithfulness! Great is Thy faithfulness!\nMorning by morning new mercies I see;\nAll I have needed Thy hand hath provided—\nGreat is Thy faithfulness, Lord, unto me!"
    ]
  },
  {
    id: "come-thou-fount",
    title: "Come Thou Fount of Every Blessing",
    author: "Robert Robinson",
    verses: [
      "Come, Thou Fount of every blessing,\nTune my heart to sing Thy grace;\nStreams of mercy, never ceasing,\nCall for songs of loudest praise.\nTeach me some melodious sonnet,\nSung by flaming tongues above.\nPraise the mount, I'm fixed upon it,\nMount of Thy redeeming love.",
      "Here I raise my Ebenezer;\nHere by Thy great help I’ve come;\nAnd I hope, by Thy good pleasure,\nSafely to arrive at home.\nJesus sought me when a stranger,\nWandering from the fold of God;\nHe, to rescue me from danger,\nInterposed His precious blood."
    ]
  }
];

export const DAILY_VERSES = [
  { text: "The Lord is my shepherd, I lack nothing.", reference: "Psalms 23:1" },
  { text: "I can do all this through him who gives me strength.", reference: "Philippians 4:13" },
  { text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.", reference: "John 3:16" },
  { text: "Trust in the Lord with all your heart and lean not on your own understanding;", reference: "Proverbs 3:5" },
  { text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.", reference: "Romans 8:28" },
  { text: "But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness,", reference: "Galatians 5:22" },
  { text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.", reference: "Philippians 4:6" },
  { text: "In the beginning God created the heavens and the earth.", reference: "Genesis 1:1" },
  { text: "Jesus answered, 'I am the way and the truth and the life. No one comes to the Father except through me.'", reference: "John 14:6" },
  { text: "Rejoice always, pray continually, give thanks in all circumstances; for this is God's will for you in Christ Jesus.", reference: "1 Thessalonians 5:16-18" }
];
