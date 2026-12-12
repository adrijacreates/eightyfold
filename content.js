/* 80FOLD — ALL EDITORIAL CONTENT LIVES HERE.
   Edit this file to change any question, description, department, feeling, prop or palette; the interface reads everything from it.
   - "department" must match a label in index.departments; "emotion" must match a label in index.emotions. Counts are calculated, never typed.
   - "emotion" is the catalogue filter (I would like to feel…); "feeling" is the more specific word shown in the character panel.
   - "slug" ties a character to img/<slug>.png, thumb/<slug>.png and media/<slug>.mp4. Do not change it.
   - "questionBreak" is the question again with a | where it splits either side of the figure, e.g. "What can I discover | by thinking for myself?".
     Add a / to force a line break inside one side on desktop, e.g. "How can I keep | the traditions / I love alive?". Phones ignore the / and wrap naturally. Without questionBreak the split is automatic.
   - Palettes are editorial colour references, not official brand colours. */
window.ATLAS_CONTENT = {
  "schemaVersion": 1,
  "project": "80FOLD",
  "background": "#EFEDED",
  "collectionSize": 80,
  "entryCopy": {
    "headline": "Who would you like to be today?",
    "action": "Browse selves"
  },
  "index": {
    "allLabel": "All selves",
    "departmentHeading": "By department",
    "emotionHeading": "I would like to feel",
    "departments": [
      {
        "label": "Heritage Houses"
      },
      {
        "label": "Quiet Luxury"
      },
      {
        "label": "Avant-Garde"
      },
      {
        "label": "Street & Culture"
      },
      {
        "label": "Romantics & Rebels"
      },
      {
        "label": "The Good Life"
      },
      {
        "label": "Craft & Leather"
      },
      {
        "label": "Colour & Textile"
      },
      {
        "label": "Jewellery & Watches"
      },
      {
        "label": "Hospitality"
      }
    ],
    "emotions": [
      {
        "label": "Curious"
      },
      {
        "label": "Inspired"
      },
      {
        "label": "Free"
      },
      {
        "label": "Confident"
      },
      {
        "label": "Alive"
      },
      {
        "label": "Playful"
      },
      {
        "label": "Moved"
      },
      {
        "label": "Connected"
      },
      {
        "label": "Rooted"
      },
      {
        "label": "At peace"
      }
    ]
  },
  "characters": [
    {
      "id": "001",
      "brand": "Prada",
      "slug": "prada",
      "archetype": "The Intellectual",
      "question": "What can I discover by thinking for myself?",
      "description": "You slip into an independent cinema on a weekday evening and leave with more questions than answers. Art, film and ideas shape the way you dress and think; your taste is something you discover for yourself.",
      "department": "Heritage Houses",
      "emotion": "Curious",
      "feeling": "Absorbed",
      "prop": "Black shoulder bag",
      "palette": [
        "#6B6E42",
        "#353432",
        "#B6A14B",
        "#EEE4D2"
      ],
      "questionBreak": "What can I discover | by thinking for myself?"
    },
    {
      "id": "002",
      "brand": "Gucci",
      "slug": "gucci",
      "archetype": "The Individualist",
      "question": "Can I be many things and still be me?",
      "description": "You collect records, vintage clothes and small treasures from different eras. A night out is another chance to bring unexpected pieces of yourself together. You never feel the need to settle on just one version of who you are.",
      "department": "Heritage Houses",
      "emotion": "Free",
      "feeling": "Expressive",
      "prop": "Vinyl record",
      "palette": [
        "#344B37",
        "#762D39",
        "#855C3F",
        "#B49A57"
      ],
      "questionBreak": "Can I be many things | and still be me?"
    },
    {
      "id": "003",
      "brand": "Valentino",
      "slug": "valentino",
      "archetype": "The Romantic",
      "question": "Who would I write a letter to tonight?",
      "description": "You keep old letters and remember the music that played during important moments. Poetry, opera and a beautifully made dress all belong to the same world for you. You give your feelings room to be seen.",
      "department": "Romantics & Rebels",
      "emotion": "Moved",
      "feeling": "Lovestruck",
      "prop": "Red rose",
      "palette": [
        "#B92235",
        "#6D2538",
        "#C58E93",
        "#B59A58"
      ]
    },
    {
      "id": "004",
      "brand": "Hermès",
      "slug": "hermes",
      "archetype": "The Custodian",
      "question": "What is worth doing slowly and well?",
      "description": "You feel most at ease around horses, skilled makers and objects that grow more beautiful with use. You know that a well-made thing carries years of knowledge. You take pleasure in learning slowly and doing things properly.",
      "department": "Craft & Leather",
      "emotion": "Rooted",
      "feeling": "Unhurried",
      "prop": "Leather horse bridle",
      "palette": [
        "#A86A3D",
        "#70472E",
        "#B65C36",
        "#E9DFC9"
      ]
    },
    {
      "id": "005",
      "brand": "Stone Island",
      "slug": "stone-island",
      "archetype": "The Experimentalist",
      "question": "What can I learn from how things work?",
      "description": "You spend your days testing fabrics and your evenings discovering underground music. A jacket is as interesting for the way it was made as for how it looks. There is always another material, process or idea to explore.",
      "department": "Street & Culture",
      "emotion": "Curious",
      "feeling": "Fascinated",
      "prop": "Textile swatch ring",
      "palette": [
        "#66704A",
        "#393E42",
        "#657987",
        "#B5AB52"
      ],
      "questionBreak": "What can I learn | from how things work?"
    },
    {
      "id": "006",
      "brand": "Dior",
      "slug": "dior",
      "archetype": "The Enchantress",
      "question": "How can I bring more beauty into my life?",
      "description": "You design gardens, notice the shape of a flower and find inspiration in old buildings. You understand how carefully chosen details can change the feeling of a space. Beauty is something you cultivate every day.",
      "department": "Heritage Houses",
      "emotion": "Inspired",
      "feeling": "Inspired",
      "prop": "Botanical sketchbook",
      "palette": [
        "#EDE4D2",
        "#A9A9A8",
        "#45454A",
        "#D3ABB2"
      ],
      "questionBreak": "How can I bring | more beauty into my life?"
    },
    {
      "id": "007",
      "brand": "Chanel",
      "slug": "chanel",
      "archetype": "The Independent",
      "question": "How can I live on my own terms?",
      "description": "You run your own creative business, read widely and make time for the people and ideas you love. Your wardrobe leaves you free to move between work and pleasure. You decide what elegance means in the life you have built.",
      "department": "Heritage Houses",
      "emotion": "Free",
      "feeling": "Independent",
      "prop": "Personal planner",
      "palette": [
        "#242325",
        "#EDE7D9",
        "#C6B7A3",
        "#B59A62"
      ],
      "questionBreak": "How can I live | on my own terms?"
    },
    {
      "id": "008",
      "brand": "Saint Laurent",
      "slug": "saint-laurent",
      "archetype": "The Seducer",
      "question": "Do I dare say what I want?",
      "description": "You make films about the things people find difficult to say. After dark, you feel at home among artists, music and quiet conversations. Your sense of style is an extension of the freedom you give your own desires.",
      "department": "Heritage Houses",
      "emotion": "Free",
      "feeling": "Daring",
      "prop": "Annotated script pages",
      "palette": [
        "#242326",
        "#444044",
        "#49372F",
        "#70313F"
      ]
    },
    {
      "id": "009",
      "brand": "Louis Vuitton",
      "slug": "louis-vuitton",
      "archetype": "The Voyager",
      "question": "How does travel change me?",
      "description": "You move between cities with a folded map and a list of places to visit and people to meet. Every journey adds something to your understanding of the world. Your belongings are companions to a life spent discovering what lies beyond the familiar.",
      "department": "Heritage Houses",
      "emotion": "Curious",
      "feeling": "Expansive",
      "prop": "Small travel case",
      "palette": [
        "#9E6038",
        "#4B3329",
        "#26384F",
        "#C3A27A"
      ]
    },
    {
      "id": "010",
      "brand": "Fendi",
      "slug": "fendi",
      "archetype": "The Sophisticated Playmaker",
      "question": "How can I make serious things playful?",
      "description": "You spend your time among Roman galleries, beautifully designed rooms and lively dinners. A finely made handbag with an unusual clasp catches your eye. You enjoy the wit that can live inside even the most carefully crafted things.",
      "department": "Heritage Houses",
      "emotion": "Playful",
      "feeling": "Playful",
      "prop": "Sculptural-clasp handbag",
      "palette": [
        "#594034",
        "#9B6A42",
        "#C4A04E",
        "#E9DCC5"
      ],
      "questionBreak": "How can I make | serious things playful?"
    },
    {
      "id": "011",
      "brand": "Ferragamo",
      "slug": "ferragamo",
      "archetype": "The Refined Innovator",
      "question": "Can something feel as good as it looks?",
      "description": "You study the curve of a foot with the same care you give a piece of sculpture. In your studio, a beautiful idea must also work beautifully. Your pleasure comes from finding the point where comfort, skill and elegance meet.",
      "department": "Heritage Houses",
      "emotion": "Inspired",
      "feeling": "Satisfied",
      "prop": "Wooden shoe last",
      "palette": [
        "#70333E",
        "#48332C",
        "#C2A98B",
        "#EADCC7"
      ],
      "questionBreak": "Can something feel | as good as it looks?"
    },
    {
      "id": "012",
      "brand": "Versace",
      "slug": "versace",
      "archetype": "The Icon",
      "question": "Why would I ever play it small?",
      "description": "You step onto a stage with the ease of someone who loves performing. Classical art, photography and music feed your sense of drama. Being seen gives you another way to express your energy and celebrate your body.",
      "department": "Romantics & Rebels",
      "emotion": "Alive",
      "feeling": "Electric",
      "prop": "Gold hand mirror",
      "palette": [
        "#242328",
        "#BDA052",
        "#3156A0",
        "#8D3D3F"
      ]
    },
    {
      "id": "013",
      "brand": "Dolce & Gabbana",
      "slug": "dolce-and-gabbana",
      "archetype": "The Passionate Traditionalist",
      "question": "How do I carry home with me?",
      "description": "You make films about the places and people that raised you. Family photographs, long dinners and Sicilian craft all find their way into your work. You carry those memories forward by sharing them in new ways.",
      "department": "Romantics & Rebels",
      "emotion": "Rooted",
      "feeling": "Devoted",
      "prop": "Family photographs",
      "palette": [
        "#282627",
        "#A83D32",
        "#B99A50",
        "#D0B344"
      ]
    },
    {
      "id": "014",
      "brand": "Giorgio Armani",
      "slug": "giorgio-armani",
      "archetype": "The Modern Statesman",
      "question": "How can I carry myself with ease?",
      "description": "You design buildings with generous spaces and clean lines, then unwind with a good film or dinner with friends. You enjoy the ease that comes from knowing your work and your taste. Your clothes move with you rather than asking you to change how you move.",
      "department": "Heritage Houses",
      "emotion": "Confident",
      "feeling": "Composed",
      "prop": "Architectural drawing",
      "palette": [
        "#9B9184",
        "#82786D",
        "#626A73",
        "#334050"
      ],
      "questionBreak": "How can I carry myself | with ease?"
    },
    {
      "id": "015",
      "brand": "Loewe",
      "slug": "loewe",
      "archetype": "The Maker",
      "question": "What if I followed the strange idea?",
      "description": "You turn up at your ceramics studio with a collection of odd objects and a new idea. A strange shape or clever piece of craft can keep you occupied for hours. Making things is how you follow your curiosity.",
      "department": "Craft & Leather",
      "emotion": "Curious",
      "feeling": "Intrigued",
      "prop": "Surrealist ceramic sculpture",
      "palette": [
        "#4869A2",
        "#C49A45",
        "#B86C4F",
        "#E4D7BC"
      ]
    },
    {
      "id": "016",
      "brand": "Bottega Veneta",
      "slug": "bottega-veneta",
      "archetype": "The Insider",
      "question": "What small details make something special?",
      "description": "You notice the weave of a chair before you notice the rest of the room. Your work in design has taught you to look closely at proportion, texture and the way an object is made. You find joy in details that reward a second look.",
      "department": "Craft & Leather",
      "emotion": "Inspired",
      "feeling": "Attentive",
      "prop": "Woven leather handbag",
      "palette": [
        "#314E40",
        "#594034",
        "#E5D7BE",
        "#88654B"
      ],
      "questionBreak": "What small details | make something special?"
    },
    {
      "id": "017",
      "brand": "Miu Miu",
      "slug": "miu-miu",
      "archetype": "The Mischief-Maker",
      "question": "Who says I have to grow up?",
      "questionBreak": "Who says | I have to grow up?",
      "description": "You write for a literary magazine, carry a marked-up novel and film small moments on an old camera. You enjoy mixing the grown-up world with the things that delighted you when you were younger. Your curiosity always leaves room for a little mischief.",
      "department": "Romantics & Rebels",
      "emotion": "Playful",
      "feeling": "Mischievous",
      "prop": "Bookmarked paperback",
      "palette": [
        "#748FA9",
        "#805438",
        "#733B4D",
        "#D1A7AF"
      ]
    },
    {
      "id": "018",
      "brand": "Loro Piana",
      "slug": "loro-piana",
      "archetype": "The Sensory Connoisseur",
      "question": "What do I remember with my hands?",
      "description": "You travel slowly, photographing coastlines and spending time among natural textiles. You remember a place by the feel of its air and the softness of the clothes you wore there. Touch is one of your favourite ways of getting to know the world.",
      "department": "Quiet Luxury",
      "emotion": "At peace",
      "feeling": "Comforted",
      "prop": "Natural textile swatches",
      "palette": [
        "#D8C8AA",
        "#EDE3CF",
        "#A28B75",
        "#7896A5"
      ]
    },
    {
      "id": "019",
      "brand": "The Row",
      "slug": "the-row",
      "archetype": "The Curator",
      "question": "What truly deserves a place in my life?",
      "description": "You spend afternoons in galleries and return to a home where every object has been chosen with care. You notice the weight of a bag, the line of a chair and the space around a sculpture. Your taste grows clearer with every thoughtful choice.",
      "department": "Quiet Luxury",
      "emotion": "At peace",
      "feeling": "Centred",
      "prop": "Oversized leather handbag",
      "palette": [
        "#242426",
        "#4B4B4C",
        "#ECE4D4",
        "#A49C90"
      ],
      "questionBreak": "What truly deserves | a place in my life?"
    },
    {
      "id": "020",
      "brand": "Brunello Cucinelli",
      "slug": "brunello-cucinelli",
      "archetype": "The Humanist",
      "question": "How can my success help others?",
      "description": "You build a business, read philosophy and return often to the life of an Italian village. You find meaning in the work of talented people around you. Success feels most rewarding when it creates something good beyond your own life.",
      "department": "Quiet Luxury",
      "emotion": "Connected",
      "feeling": "Generous",
      "prop": "Volume of philosophy",
      "palette": [
        "#D0B99A",
        "#A79C90",
        "#819AAA",
        "#7D8060"
      ],
      "questionBreak": "How can my success | help others?"
    },
    {
      "id": "021",
      "brand": "Zegna",
      "slug": "zegna",
      "archetype": "The Modern Gentleman",
      "question": "How can I grow without losing my roots?",
      "description": "You spend your working days exploring better ways to make things and your weekends in the mountains. A textile shuttle reminds you that new ideas can begin with old knowledge. You value progress that carries its origins along with it.",
      "department": "Quiet Luxury",
      "emotion": "Rooted",
      "feeling": "Grounded",
      "prop": "Wooden textile shuttle",
      "palette": [
        "#627A8E",
        "#40464A",
        "#667660",
        "#A69E91"
      ],
      "questionBreak": "How can I grow | without losing my roots?"
    },
    {
      "id": "022",
      "brand": "Jil Sander",
      "slug": "jil-sander",
      "archetype": "The Purist",
      "question": "How much can I say with less?",
      "description": "You work with glass, light and simple forms, removing a detail whenever it distracts from the whole. You enjoy the moment when an idea becomes clear enough to stand on its own. Your surroundings reflect that same care and restraint.",
      "department": "Quiet Luxury",
      "emotion": "At peace",
      "feeling": "Clear",
      "prop": "Geometric glass sculpture",
      "palette": [
        "#EAE7E0",
        "#262729",
        "#A9ABA9",
        "#A5B5A5"
      ],
      "questionBreak": "How much can I say | with less?"
    },
    {
      "id": "023",
      "brand": "Max Mara",
      "slug": "max-mara",
      "archetype": "The Anchor",
      "question": "How can I meet life's demands with grace?",
      "description": "You lead a publishing team, move between meetings and make room for an intellectually rich life outside work. A reliable coat and a well-organized portfolio are your companions. You have learned that being capable and being graceful can go hand in hand.",
      "department": "Quiet Luxury",
      "emotion": "Confident",
      "feeling": "Steady",
      "prop": "Leather portfolio",
      "palette": [
        "#B18A5F",
        "#654536",
        "#E9DFCC",
        "#414143"
      ],
      "questionBreak": "How can I meet life's demands | with grace?"
    },
    {
      "id": "024",
      "brand": "Maison Margiela",
      "slug": "maison-margiela",
      "archetype": "The Deconstructionist",
      "question": "What could something unfinished become?",
      "description": "You collect found objects, old clothes and things that reveal how they were put together. An exposed seam can spark a whole new project. You enjoy discovering possibilities in the parts of an object that usually go unnoticed.",
      "department": "Avant-Garde",
      "emotion": "Inspired",
      "feeling": "Inquisitive",
      "prop": "Reconstructed vintage shoe",
      "palette": [
        "#E8E4D8",
        "#D4C9B7",
        "#47484A",
        "#82827F"
      ],
      "questionBreak": "What could something | unfinished become?"
    },
    {
      "id": "025",
      "brand": "Rick Owens",
      "slug": "rick-owens",
      "archetype": "The Existentialist",
      "question": "What does beauty mean to me?",
      "description": "You make sculptures and furniture inspired by brutalist spaces, movement and the music you listen to alone. Rough surfaces and strong shapes hold a beauty you find deeply personal. You trust the visual world you have built for yourself.",
      "department": "Avant-Garde",
      "emotion": "Free",
      "feeling": "Unapologetic",
      "prop": "Dark stone maquette",
      "palette": [
        "#232326",
        "#424346",
        "#777777",
        "#C6BDAD"
      ],
      "questionBreak": "What does beauty | mean to me?"
    },
    {
      "id": "026",
      "brand": "Comme des Garçons",
      "slug": "comme-des-garcons",
      "archetype": "The Radical",
      "question": "What if it doesn't have to make sense?",
      "description": "You build installations that explore what happens when clothing and sculpture meet the body. A strange shape excites you because it opens up a possibility you had never considered. Your imagination thrives when you let it lead.",
      "department": "Avant-Garde",
      "emotion": "Inspired",
      "feeling": "Fearless",
      "prop": "Abstract folded sculpture",
      "palette": [
        "#232325",
        "#E7E1D6",
        "#505155",
        "#A82D36"
      ]
    },
    {
      "id": "027",
      "brand": "Dries Van Noten",
      "slug": "dries-van-noten",
      "archetype": "The Sensitive Artist",
      "question": "What unlikely things could look beautiful together?",
      "description": "You gather textile fragments, tend your garden and notice the colours of changing seasons. A flowering branch can inspire a surprising combination of patterns. You delight in finding harmony among things that seem unlikely to belong together.",
      "department": "Colour & Textile",
      "emotion": "Inspired",
      "feeling": "Attuned",
      "prop": "Flowering branch",
      "palette": [
        "#61384F",
        "#64734F",
        "#C39A49",
        "#B78489"
      ],
      "questionBreak": "What unlikely things could | look beautiful together?"
    },
    {
      "id": "028",
      "brand": "Alexander McQueen",
      "slug": "alexander-mcqueen",
      "archetype": "The Dark Romantic",
      "question": "How can I turn my feelings into beauty?",
      "description": "You create costumes and images inspired by mythology, history and the natural world. Even a delicate butterfly can hold a story of strength and change. Art gives you a place to turn complex feelings into something worth sharing.",
      "department": "Avant-Garde",
      "emotion": "Moved",
      "feeling": "Stirred",
      "prop": "Framed butterfly specimen",
      "palette": [
        "#252427",
        "#6F283B",
        "#4F3040",
        "#DCD2BF"
      ],
      "questionBreak": "How can I turn my feelings | into beauty?"
    },
    {
      "id": "029",
      "brand": "Schiaparelli",
      "slug": "schiaparelli",
      "archetype": "The Surrealist",
      "question": "Can I make the impossible real?",
      "description": "You fill your studio with sculptures that could have come from a dream. A hand emerging from an egg is an invitation to imagine something new. You enjoy the moment when an unlikely idea becomes an object you can hold.",
      "department": "Avant-Garde",
      "emotion": "Inspired",
      "feeling": "Wonderstruck",
      "prop": "Surrealist gold-hand sculpture",
      "palette": [
        "#26242A",
        "#B89B51",
        "#EAE0CE",
        "#C84983"
      ],
      "questionBreak": "Can I make | the impossible real?"
    },
    {
      "id": "030",
      "brand": "Moncler",
      "slug": "moncler",
      "archetype": "The Ringleader",
      "question": "How far could we go together?",
      "description": "You bring artists, musicians and outdoor enthusiasts together to create experiences none could make alone. Mountain trips give you fresh ideas for your work. You feel most energized when a shared adventure takes everyone a little further.",
      "department": "Street & Culture",
      "emotion": "Alive",
      "feeling": "Exhilarated",
      "prop": "Alpine ski goggles",
      "palette": [
        "#E8E5DD",
        "#293B54",
        "#93B4C5",
        "#B13A3C"
      ],
      "questionBreak": "How far could we go | together?"
    },
    {
      "id": "031",
      "brand": "Balenciaga",
      "slug": "balenciaga",
      "archetype": "The Provocateur",
      "question": "What if I saw the familiar differently?",
      "description": "You collect images from the internet, architecture and ordinary life. A familiar shopping bag can become the starting point for an entirely new design. You enjoy looking twice at things everyone else passes by.",
      "department": "Avant-Garde",
      "emotion": "Curious",
      "feeling": "Wry",
      "prop": "Blue shopping bag",
      "palette": [
        "#353538",
        "#52565A",
        "#A1A19C",
        "#4268AE"
      ],
      "questionBreak": "What if I saw | the familiar differently?"
    },
    {
      "id": "032",
      "brand": "Off-White",
      "slug": "off-white",
      "archetype": "The Remixer",
      "question": "What can I create by connecting worlds?",
      "description": "You move between architectural drawings, music decks and creative studios. A detail from a sneaker can inspire a furniture idea; a song can change the way you see a space. Your best work begins where different cultures meet.",
      "department": "Street & Culture",
      "emotion": "Curious",
      "feeling": "Buzzing",
      "prop": "Architectural sketchbook",
      "palette": [
        "#E6DFD1",
        "#242527",
        "#959A9B",
        "#D36B36"
      ],
      "questionBreak": "What can I create | by connecting worlds?"
    },
    {
      "id": "033",
      "brand": "Jacquemus",
      "slug": "jacquemus",
      "archetype": "The Daydreamer",
      "question": "What beauty can I find in my roots?",
      "description": "You make photographs and films about the sunlight, landscapes and memories of southern France. A simple lemon can bring back an entire afternoon from childhood. You keep finding new beauty in the places that first taught you to look.",
      "department": "The Good Life",
      "emotion": "Rooted",
      "feeling": "Nostalgic",
      "prop": "Lemon",
      "palette": [
        "#E2C66E",
        "#E8DFCA",
        "#BD7F66",
        "#718CA2"
      ],
      "questionBreak": "What beauty can I find | in my roots?"
    },
    {
      "id": "034",
      "brand": "Marni",
      "slug": "marni",
      "archetype": "The Eccentric Artist",
      "question": "How far can a first idea go?",
      "questionBreak": "How far can | a first idea go?",
      "description": "You cover your studio walls with paintings, scraps of cloth and unexpected colours. You enjoy making things by hand and seeing where a first idea leads. Your most exciting discoveries happen when you trust your instincts.",
      "department": "Colour & Textile",
      "emotion": "Playful",
      "feeling": "Spontaneous",
      "prop": "Abstract painted panel",
      "palette": [
        "#4B69A0",
        "#BD4D40",
        "#C4A14C",
        "#D0A1AB"
      ]
    },
    {
      "id": "035",
      "brand": "Acne Studios",
      "slug": "acne-studios",
      "archetype": "The Independent Creative",
      "question": "What does the world look like to me?",
      "description": "You take photographs, make small magazines and find inspiration in the people you pass on Stockholm streets. A detail from everyday life can become part of your next creative project. You build your own visual language one observation at a time.",
      "department": "Street & Culture",
      "emotion": "Curious",
      "feeling": "Observant",
      "prop": "Photography magazine",
      "palette": [
        "#C996A6",
        "#71879D",
        "#454447",
        "#B9AA98"
      ]
    },
    {
      "id": "036",
      "brand": "Kith",
      "slug": "kith",
      "archetype": "The Cultural Curator",
      "question": "Who are my people?",
      "description": "You grew up around basketball courts, sneakers and the music friends shared with you. Now you bring those memories into spaces where people meet and make new ones. The things you collect are even more meaningful when they bring people together.",
      "department": "Street & Culture",
      "emotion": "Connected",
      "feeling": "At home",
      "prop": "Vintage basketball",
      "palette": [
        "#364D40",
        "#2E405B",
        "#D5C7AF",
        "#7F3C4C"
      ]
    },
    {
      "id": "037",
      "brand": "Fear of God",
      "slug": "fear-of-god",
      "archetype": "The Grounded Visionary",
      "question": "How can I live by what I believe?",
      "description": "You produce music, find inspiration in faith and remember the discipline you learned through sport. Family and reflection give your creative work a sense of purpose. You want the life you build to reflect the things that keep you grounded.",
      "department": "Street & Culture",
      "emotion": "Rooted",
      "feeling": "Purposeful",
      "prop": "Leather-bound Bible",
      "palette": [
        "#A09689",
        "#494749",
        "#B7AA99",
        "#635044"
      ],
      "questionBreak": "How can I live | by what I believe?"
    },
    {
      "id": "038",
      "brand": "AMIRI",
      "slug": "amiri",
      "archetype": "The Headliner",
      "question": "Where could my love of music take me?",
      "description": "You write songs and play bass in Los Angeles, drawn to the atmosphere of old studios and late-night performances. Your clothes carry memories of the music you grew up loving. You want the creative life you imagine to become the one you actually live.",
      "department": "Street & Culture",
      "emotion": "Alive",
      "feeling": "Driven",
      "prop": "Electric bass guitar",
      "palette": [
        "#465D79",
        "#242426",
        "#E4DACA",
        "#93603C"
      ],
      "questionBreak": "Where could my love of music | take me?"
    },
    {
      "id": "039",
      "brand": "Coach",
      "slug": "coach",
      "archetype": "The Authentic Optimist",
      "question": "What story do the things I carry tell?",
      "description": "You record conversations around Brooklyn, look for vintage finds and collect little charms that remind you of people and places. Your favourite bag holds pieces of your everyday life. Over time, it becomes a story only you could tell.",
      "department": "Craft & Leather",
      "emotion": "Connected",
      "feeling": "Affectionate",
      "prop": "Personalized bag charms",
      "palette": [
        "#80333F",
        "#AB764C",
        "#6F89A2",
        "#E7DCC9"
      ],
      "questionBreak": "What story | do the things I carry tell?"
    },
    {
      "id": "040",
      "brand": "Tory Burch",
      "slug": "tory-burch",
      "archetype": "The Founder",
      "question": "What could I build if I believed in myself?",
      "description": "You turned a love of textiles and homeware into a business of your own. Between work and time on the tennis court, you make room to encourage other women with ideas of their own. You enjoy watching a small ambition grow into something real.",
      "department": "The Good Life",
      "emotion": "Confident",
      "feeling": "Determined",
      "prop": "Vintage tennis racket",
      "palette": [
        "#2E3E59",
        "#E6DCC9",
        "#B9785A",
        "#C7A447"
      ],
      "questionBreak": "What could I build | if I believed in myself?"
    },
    {
      "id": "041",
      "brand": "Michael Kors",
      "slug": "michael-kors",
      "archetype": "The Jet-Setter",
      "question": "Where could my ambition take me?",
      "description": "You write about places, design and the people shaping city life. Your weekend bag is always ready for another trip or exciting assignment. You love the feeling that your work can open doors to somewhere new.",
      "department": "The Good Life",
      "emotion": "Confident",
      "feeling": "Ambitious",
      "prop": "Weekend travel bag",
      "palette": [
        "#815237",
        "#242426",
        "#E7DCC7",
        "#B49A67"
      ],
      "questionBreak": "Where could my ambition | take me?"
    },
    {
      "id": "042",
      "brand": "Ralph Lauren",
      "slug": "ralph-lauren",
      "archetype": "The World Builder",
      "question": "What world would I love to wake up in?",
      "description": "You design interiors inspired by old films, country houses, sport and American cultural history. The rooms you create feel like places with their own stories. You take pleasure in imagining a way of life and bringing it to life around you.",
      "department": "The Good Life",
      "emotion": "Inspired",
      "feeling": "Inspired",
      "prop": "Polo mallet",
      "palette": [
        "#76503A",
        "#3F5843",
        "#E6D9C2",
        "#34415D"
      ],
      "questionBreak": "What world would I love | to wake up in?"
    },
    {
      "id": "043",
      "brand": "Longchamp",
      "slug": "longchamp",
      "archetype": "The Free Spirit",
      "question": "Where might the day take me?",
      "description": "You write about culture in Paris, moving between galleries, cafés and conversations with friends. Your foldable bag carries everything you need for a day that rarely goes to plan. You enjoy leaving a little room for the unexpected.",
      "department": "The Good Life",
      "emotion": "Free",
      "feeling": "Carefree",
      "prop": "Foldable tote",
      "palette": [
        "#344F40",
        "#A46D45",
        "#E8DDC7",
        "#2E415A"
      ],
      "questionBreak": "Where might the day | take me?"
    },
    {
      "id": "044",
      "brand": "Burberry",
      "slug": "burberry",
      "archetype": "The Romantic Adventurer",
      "question": "What lies a little further ahead?",
      "description": "You make documentaries and write about places beyond the city. A reliable coat and a compass accompany you through changing weather. The next bend in a path is often where the most interesting story begins.",
      "department": "Heritage Houses",
      "emotion": "Curious",
      "feeling": "Adventurous",
      "prop": "Brass compass",
      "palette": [
        "#C2A17A",
        "#404F62",
        "#61694A",
        "#77523D"
      ],
      "questionBreak": "What lies | a little further ahead?"
    },
    {
      "id": "045",
      "brand": "Ganni",
      "slug": "ganni",
      "archetype": "The Spirited Individualist",
      "question": "How can I have more fun being myself?",
      "description": "You cycle across Copenhagen to clothing swaps, exhibitions and gatherings you help organize. Getting dressed is another way to play with colour, pattern and the mood of the day. You enjoy the freedom of sharing your creativity with friends.",
      "department": "The Good Life",
      "emotion": "Playful",
      "feeling": "Cheerful",
      "prop": "Bicycle helmet",
      "palette": [
        "#A83D45",
        "#B08A62",
        "#92B4CD",
        "#E0C66D"
      ],
      "questionBreak": "How can I have more fun | being myself?"
    },
    {
      "id": "046",
      "brand": "Toteme",
      "slug": "toteme",
      "archetype": "The Editor",
      "question": "What always feels like me?",
      "description": "You edit images and ideas for a living, and bring the same attention to your own wardrobe. A few familiar shapes and colours make getting dressed feel effortless. You enjoy refining your taste until it feels entirely your own.",
      "department": "Quiet Luxury",
      "emotion": "At peace",
      "feeling": "Assured",
      "prop": "Wardrobe reference booklet",
      "palette": [
        "#494A4C",
        "#262626",
        "#E8DDC8",
        "#A77C50"
      ],
      "questionBreak": "What always | feels like me?"
    },
    {
      "id": "047",
      "brand": "COS",
      "slug": "cos",
      "archetype": "The Modernist",
      "question": "Can good design make everyday life better?",
      "description": "You design spaces where people can read, meet and experience art together. A simple paper model helps you imagine how a place could work better for everyone. You believe thoughtful design belongs in the ordinary parts of life too.",
      "department": "Quiet Luxury",
      "emotion": "Inspired",
      "feeling": "Thoughtful",
      "prop": "Modular pavilion model",
      "palette": [
        "#325C69",
        "#A29E95",
        "#E5DCCC",
        "#B79A4E"
      ],
      "questionBreak": "Can good design | make everyday life better?"
    },
    {
      "id": "048",
      "brand": "Celine",
      "slug": "celine",
      "archetype": "The Rebel",
      "question": "Which songs made me who I am?",
      "questionBreak": "Which songs | made me who I am?",
      "description": "You find songs for films, save concert tickets and spend evenings discovering new artists. The things you listen to and look at shape your personal style. Your cultural interests become a quiet language of their own.",
      "department": "Romantics & Rebels",
      "emotion": "Free",
      "feeling": "Independent",
      "prop": "Concert ticket stubs",
      "palette": [
        "#785237",
        "#3E4042",
        "#35465F",
        "#E6D9C2"
      ]
    },
    {
      "id": "049",
      "brand": "Givenchy",
      "slug": "givenchy",
      "archetype": "The Elegant Muse",
      "question": "What makes someone unforgettable?",
      "description": "You work with filmmakers, artists and photographers, noticing the details that make a portrait memorable. You admire the grace that comes from someone feeling at ease in their own presence. Your clothes give that natural quality room to shine.",
      "department": "Heritage Houses",
      "emotion": "Confident",
      "feeling": "Poised",
      "prop": "Mounted photographic portrait",
      "palette": [
        "#28384D",
        "#27272A",
        "#E9E0D0",
        "#77777B"
      ]
    },
    {
      "id": "050",
      "brand": "Chloé",
      "slug": "chloe",
      "archetype": "The Bohemian",
      "question": "Where would my heart go, if I let it?",
      "questionBreak": "Where would my heart go, | if I let it?",
      "description": "You travel with a notebook, collect handmade textiles and write about people and places that move you. You leave space for unplanned encounters and meaningful connections. Your path through life follows the things you feel drawn to.",
      "department": "Romantics & Rebels",
      "emotion": "Free",
      "feeling": "Free-spirited",
      "prop": "Embroidered textile pouch",
      "palette": [
        "#E9DDC6",
        "#B88A63",
        "#B77A62",
        "#C49A9B"
      ]
    },
    {
      "id": "051",
      "brand": "Alaïa",
      "slug": "alaia",
      "archetype": "The Embodied Artist",
      "question": "How can I feel at home in my body?",
      "description": "You spend hours in the dance studio studying balance, strength and the way fabric moves with the body. Sculpture helps you see the beauty in each curve and gesture. You feel most yourself when you are fully present in movement.",
      "department": "Avant-Garde",
      "emotion": "Confident",
      "feeling": "Embodied",
      "prop": "Terracotta torso sculpture",
      "palette": [
        "#723246",
        "#462535",
        "#B77B61",
        "#4E362F"
      ],
      "questionBreak": "How can I feel at home | in my body?"
    },
    {
      "id": "052",
      "brand": "Balmain",
      "slug": "balmain",
      "archetype": "The Commander",
      "question": "How can my confidence inspire others?",
      "description": "You bring musicians, dancers and artists together to create performances that fill a room with energy. You know the confidence a stage can give someone. Your favourite moments are when the people around you discover their own strength.",
      "department": "Romantics & Rebels",
      "emotion": "Confident",
      "feeling": "Empowered",
      "prop": "Stage microphone",
      "palette": [
        "#283A62",
        "#242428",
        "#B49A54",
        "#8E745B"
      ],
      "questionBreak": "How can my confidence | inspire others?"
    },
    {
      "id": "053",
      "brand": "Mugler",
      "slug": "mugler",
      "archetype": "The Metamorph",
      "question": "Who else could I become?",
      "description": "You create performances inspired by dance, science fiction and imagined futures. In the studio, a new shape or costume can change the way you feel in your own body. You enjoy exploring how many possibilities one person can hold.",
      "department": "Avant-Garde",
      "emotion": "Free",
      "feeling": "Powerful",
      "prop": "Sculptural half-mask",
      "palette": [
        "#24262C",
        "#285663",
        "#747C83",
        "#786C9E"
      ],
      "questionBreak": "Who else | could I become?"
    },
    {
      "id": "054",
      "brand": "Jean Paul Gaultier",
      "slug": "jean-paul-gaultier",
      "archetype": "The Liberator",
      "question": "Which side of me comes out tonight?",
      "description": "You design costumes and produce cabaret performances where people can try on different sides of themselves. Fashion history becomes material for playful experiments. You find joy in giving every part of your identity room to be expressed.",
      "department": "Romantics & Rebels",
      "emotion": "Free",
      "feeling": "Liberated",
      "prop": "Miniature dressmaker's mannequin",
      "palette": [
        "#2E405C",
        "#E9DECB",
        "#9D3F4A",
        "#89634B"
      ]
    },
    {
      "id": "055",
      "brand": "Vivienne Westwood",
      "slug": "vivienne-westwood",
      "archetype": "The Revolutionary",
      "question": "What is worth standing up for?",
      "description": "You write, organize and read about the history of ideas and clothing. You enjoy conversations that ask people to think about how the world could change. Your creativity gives your convictions a visible form.",
      "department": "Romantics & Rebels",
      "emotion": "Free",
      "feeling": "Courageous",
      "prop": "Political pamphlets",
      "palette": [
        "#783642",
        "#405744",
        "#E5D9C3",
        "#303033"
      ],
      "questionBreak": "What is worth | standing up for?"
    },
    {
      "id": "056",
      "brand": "Moschino",
      "slug": "moschino",
      "archetype": "The Satirist",
      "question": "Why take any of it so seriously?",
      "questionBreak": "Why take any of it | so seriously?",
      "description": "You make illustrations and advertisements with a soft spot for visual jokes. A tiny leather shopping basket makes you smile because it turns an everyday object into something unexpected. You enjoy bringing a sense of humour to the things people take seriously.",
      "department": "Romantics & Rebels",
      "emotion": "Playful",
      "feeling": "Amused",
      "prop": "Miniature shopping basket",
      "palette": [
        "#BC4438",
        "#27272B",
        "#E8DDC7",
        "#4769A4"
      ]
    },
    {
      "id": "057",
      "brand": "Issey Miyake",
      "slug": "issey-miyake",
      "archetype": "The Inventor",
      "question": "How could daily life feel lighter?",
      "questionBreak": "How could daily life | feel lighter?",
      "description": "You experiment with folds, geometry and materials that respond to movement. A simple sheet of paper can reveal a whole new way to construct clothing. You love inventions that make moving through daily life feel more natural and free.",
      "department": "Avant-Garde",
      "emotion": "Curious",
      "feeling": "Inventive",
      "prop": "Expandable folded-paper structure",
      "palette": [
        "#B76738",
        "#354767",
        "#E9E0CE",
        "#626366"
      ]
    },
    {
      "id": "058",
      "brand": "Yohji Yamamoto",
      "slug": "yohji-yamamoto",
      "archetype": "The Poet",
      "question": "Can a shadow be beautiful?",
      "description": "You write poetry, play music and find meaning in simple forms and pauses. A piece of dark fabric or the sound of a wooden flute can hold a great deal of feeling. You give your private thoughts space to unfold at their own pace.",
      "department": "Avant-Garde",
      "emotion": "At peace",
      "feeling": "Reflective",
      "prop": "Wooden flute",
      "palette": [
        "#28282D",
        "#47474A",
        "#374352",
        "#CBC3B4"
      ]
    },
    {
      "id": "059",
      "brand": "Kenzo",
      "slug": "kenzo",
      "archetype": "The Enthusiast",
      "question": "When did a stranger last surprise me?",
      "questionBreak": "When did a stranger | last / surprise me?",
      "description": "You organize festivals and design textiles inspired by the places and people you meet. Patterns, plants and music become ways to learn from unfamiliar traditions. You enjoy watching different creative worlds enrich one another.",
      "department": "Colour & Textile",
      "emotion": "Curious",
      "feeling": "Open-minded",
      "prop": "Printed folding fan",
      "palette": [
        "#4C70A2",
        "#C77866",
        "#59815A",
        "#D6B44C"
      ]
    },
    {
      "id": "060",
      "brand": "Missoni",
      "slug": "missoni",
      "archetype": "The Colourist",
      "question": "How can I bring more colour and warmth into life?",
      "description": "You work with yarns, paintings and interiors, exploring how colours change the mood of a room. Your favourite combinations often begin with something you noticed at home. You enjoy creating warmth in the spaces you share with others.",
      "department": "Colour & Textile",
      "emotion": "Playful",
      "feeling": "Warm",
      "prop": "Hand-weaving frame",
      "palette": [
        "#B56B4D",
        "#61384E",
        "#C3A04F",
        "#6C9D9D"
      ],
      "questionBreak": "How can I bring more colour | and warmth into life?"
    },
    {
      "id": "061",
      "brand": "Pucci",
      "slug": "pucci",
      "archetype": "The Optimist",
      "question": "Where do I feel most alive?",
      "description": "You swim, ski and make films inspired by the shapes of coastlines and the rush of movement. Bold patterns remind you of places where you felt most alive. You love the energy that comes from moving through the world with curiosity.",
      "department": "Colour & Textile",
      "emotion": "Alive",
      "feeling": "Joyful",
      "prop": "Patterned silk scarf",
      "palette": [
        "#4D9FAD",
        "#BB6293",
        "#C77A40",
        "#8F7AAF"
      ]
    },
    {
      "id": "062",
      "brand": "Etro",
      "slug": "etro",
      "archetype": "The Collector",
      "question": "What stories live within the things I collect?",
      "description": "You study historic textiles, trace the journeys of their patterns and work with artisans who keep those skills alive. A small piece of cloth can contain centuries of cultural exchange. Your collection is a way of staying connected to those stories.",
      "department": "Colour & Textile",
      "emotion": "Rooted",
      "feeling": "Enriched",
      "prop": "Archival paisley textile",
      "palette": [
        "#28646B",
        "#793B49",
        "#B5994E",
        "#8D593F"
      ],
      "questionBreak": "What stories live | within the things I collect?"
    },
    {
      "id": "063",
      "brand": "Maison Kitsuné",
      "slug": "maison-kitsune",
      "archetype": "The Tastemaker",
      "question": "Who would love this as much as I do?",
      "description": "You divide your days between curating music and running a café. A new record or a carefully made coffee becomes an excuse for conversation. You love introducing people to discoveries that might brighten their day.",
      "department": "The Good Life",
      "emotion": "Connected",
      "feeling": "Sociable",
      "prop": "Over-ear headphones",
      "palette": [
        "#879B83",
        "#35476A",
        "#E8DECB",
        "#C99A83"
      ]
    },
    {
      "id": "064",
      "brand": "Casablanca",
      "slug": "casablanca",
      "archetype": "The Bon Vivant",
      "question": "Why rush a beautiful afternoon?",
      "questionBreak": "Why rush | a beautiful afternoon?",
      "description": "You design places where people gather for long lunches, games and unhurried conversations. Architecture, tennis and Mediterranean colours help you imagine the good life. You find pleasure in creating beautiful moments that others can share.",
      "department": "The Good Life",
      "emotion": "Playful",
      "feeling": "Content",
      "prop": "Miniature architectural arch",
      "palette": [
        "#E8DFC8",
        "#A7C5A9",
        "#75AAA9",
        "#C47D61"
      ]
    },
    {
      "id": "065",
      "brand": "Lemaire",
      "slug": "lemaire",
      "archetype": "The Everyday Poet",
      "question": "What's beautiful about an ordinary Tuesday?",
      "description": "You translate books, make ceramics and take your market bag through the streets of Paris. A quiet cup of tea or a familiar walk can be the best part of your day. You enjoy discovering the beauty already woven into your routines.",
      "department": "Quiet Luxury",
      "emotion": "At peace",
      "feeling": "Present",
      "prop": "Cotton market bag",
      "palette": [
        "#716B4B",
        "#4E3B31",
        "#B5A792",
        "#84917A"
      ]
    },
    {
      "id": "066",
      "brand": "MCM",
      "slug": "mcm",
      "archetype": "The Urban Nomad",
      "question": "How can I feel at home wherever I go?",
      "description": "You produce electronic music and carry your creative tools between Seoul, Berlin and other cities. Your backpack holds the familiar pieces of a life that is always moving. Wherever you arrive, you find ways to make the place your own.",
      "department": "Street & Culture",
      "emotion": "Free",
      "feeling": "Footloose",
      "prop": "Cognac travel backpack",
      "palette": [
        "#A46A3F",
        "#28272B",
        "#626063",
        "#9678A5"
      ],
      "questionBreak": "How can I feel at home | wherever I go?"
    },
    {
      "id": "067",
      "brand": "Mulberry",
      "slug": "mulberry",
      "archetype": "The Restorer",
      "question": "Does love make things more beautiful?",
      "questionBreak": "Does love make things | more beautiful?",
      "description": "You restore furniture and run a small homeware business between London and the countryside. A worn leather bag holds memories of the places you have carried it. You enjoy caring for things that become more personal with time.",
      "department": "Craft & Leather",
      "emotion": "Rooted",
      "feeling": "Sentimental",
      "prop": "Aged cognac handbag",
      "palette": [
        "#65734D",
        "#773B49",
        "#A16C41",
        "#E8D9C0"
      ]
    },
    {
      "id": "068",
      "brand": "Goyard",
      "slug": "goyard",
      "archetype": "The Secret-Keeper",
      "question": "What parts of my life are just for me?",
      "description": "You deal in rare books, preserve old correspondence and carry your papers in a personalized document case. Some of your most treasured stories are known only to you. You enjoy having a private space for the things that matter most.",
      "department": "Craft & Leather",
      "emotion": "At peace",
      "feeling": "Private",
      "prop": "Personalized document case",
      "palette": [
        "#28594B",
        "#26364D",
        "#78404B",
        "#A06C43"
      ],
      "questionBreak": "What parts of my life | are just for me?"
    },
    {
      "id": "069",
      "brand": "Cartier",
      "slug": "cartier",
      "archetype": "The Sovereign",
      "question": "How can I love deeply and still be myself?",
      "description": "You work with art, collect sculpture and wear jewellery that reminds you of promises you have made. The people you love and the life you have built both matter deeply to you. Your commitments feel strongest when they leave room for your independence.",
      "department": "Jewellery & Watches",
      "emotion": "Moved",
      "feeling": "Loyal",
      "prop": "Black stone panther sculpture",
      "palette": [
        "#9B2938",
        "#E9DEC8",
        "#26272A",
        "#B59A53"
      ],
      "questionBreak": "How can I love deeply | and still be myself?"
    },
    {
      "id": "070",
      "brand": "Tiffany & Co.",
      "slug": "tiffany-and-co",
      "archetype": "The Modern Romantic",
      "question": "Which moments would I keep forever?",
      "description": "You create celebrations for the people and milestones that shape a life. A handwritten note can mean as much as the small gift it accompanies. You enjoy giving important moments something tangible to remember them by.",
      "department": "Jewellery & Watches",
      "emotion": "Moved",
      "feeling": "Tender",
      "prop": "Aqua jewellery gift box",
      "palette": [
        "#83D0C7",
        "#EDE7D9",
        "#B8BEC1",
        "#697074"
      ],
      "questionBreak": "Which moments | would I keep forever?"
    },
    {
      "id": "071",
      "brand": "Van Cleef & Arpels",
      "slug": "van-cleef-and-arpels",
      "archetype": "The Miniaturist",
      "question": "What tiny thing could still amaze me?",
      "description": "You design ballet sets and tiny mechanical objects inspired by stars, flowers and fairy tales. A music box can bring an entire story to life in the palm of your hand. You keep finding reasons to be delighted by the world.",
      "department": "Jewellery & Watches",
      "emotion": "Playful",
      "feeling": "Wonderstruck",
      "prop": "Ballerina music box",
      "palette": [
        "#2F6655",
        "#A79CBF",
        "#E8DDC9",
        "#BCA15C"
      ]
    },
    {
      "id": "072",
      "brand": "Bulgari",
      "slug": "bulgari",
      "archetype": "The Hedonist",
      "question": "How richly can I experience life?",
      "description": "You restore old buildings in Rome, collect art and admire the richness of coloured stones. You savour good food, lively conversation and the warmth of a beautiful afternoon. You find pleasure in experiencing life with all your senses.",
      "department": "Jewellery & Watches",
      "emotion": "Alive",
      "feeling": "Radiant",
      "prop": "Roman marble fragment",
      "palette": [
        "#5C354E",
        "#28765C",
        "#53A6AD",
        "#B99B52"
      ],
      "questionBreak": "How richly | can I experience life?"
    },
    {
      "id": "073",
      "brand": "Boucheron",
      "slug": "boucheron",
      "archetype": "The Preciousness Pioneer",
      "question": "What makes something precious to me?",
      "description": "You explore unexpected materials in a jewellery studio, pairing rough stone with finely worked metal. You notice beauty in textures and forms that others might overlook. Your experiments help you discover what makes an object meaningful in its own right.",
      "department": "Jewellery & Watches",
      "emotion": "Curious",
      "feeling": "Captivated",
      "prop": "Stone-and-gold material study",
      "palette": [
        "#E6DED0",
        "#65696E",
        "#A8BFC9",
        "#C4B18B"
      ],
      "questionBreak": "What makes something | precious to me?"
    },
    {
      "id": "074",
      "brand": "Chopard",
      "slug": "chopard",
      "archetype": "The Celebrant",
      "question": "What is worth celebrating today?",
      "description": "You organize film festivals and bring artists together to share the work they have made. You love the excitement of a room celebrating someone's achievement. For you, joy grows when a special moment is shared.",
      "department": "Jewellery & Watches",
      "emotion": "Alive",
      "feeling": "Elated",
      "prop": "Vintage film reel",
      "palette": [
        "#304D79",
        "#E0D1B7",
        "#B9A15A",
        "#9A3A48"
      ],
      "questionBreak": "What is worth | celebrating today?"
    },
    {
      "id": "075",
      "brand": "Rolex",
      "slug": "rolex",
      "archetype": "The Achiever",
      "question": "What am I truly capable of achieving?",
      "description": "You lead ocean expeditions, train for long swims and return to the water with a new goal in mind. You know the satisfaction of progress earned through steady practice. Each achievement gives you another reason to explore your potential.",
      "department": "Jewellery & Watches",
      "emotion": "Confident",
      "feeling": "Accomplished",
      "prop": "Endurance medal",
      "palette": [
        "#315844",
        "#263C57",
        "#B4B9BB",
        "#B59B50"
      ],
      "questionBreak": "What am I truly capable | of achieving?"
    },
    {
      "id": "076",
      "brand": "Patek Philippe",
      "slug": "patek-philippe",
      "archetype": "The Mentor",
      "question": "What will I pass on?",
      "description": "You restore historic musical instruments and help younger musicians learn their craft. An old pocket watch reminds you how much skill can survive across generations. You want the things you care for to continue finding meaning long after you.",
      "department": "Jewellery & Watches",
      "emotion": "Rooted",
      "feeling": "Steadfast",
      "prop": "Antique pocket watch",
      "palette": [
        "#72503C",
        "#733B4C",
        "#E7DCC6",
        "#B48C79"
      ]
    },
    {
      "id": "077",
      "brand": "Audemars Piguet",
      "slug": "audemars-piguet",
      "archetype": "The Maverick",
      "question": "Which old rule is ready to bend?",
      "description": "You build kinetic sculptures with precise mechanical parts and unexpected forms. The knowledge passed down by skilled makers gives you a foundation for new experiments. You enjoy finding a different answer to a question people have asked for years.",
      "department": "Jewellery & Watches",
      "emotion": "Confident",
      "feeling": "Bold",
      "prop": "Octagonal kinetic sculpture",
      "palette": [
        "#354F76",
        "#B5BCBF",
        "#484E58",
        "#6F849A"
      ]
    },
    {
      "id": "078",
      "brand": "Aman",
      "slug": "aman",
      "archetype": "The Quiet One",
      "question": "What do I hear when everything goes quiet?",
      "questionBreak": "What do I hear | when everything goes quiet?",
      "description": "You design retreats where architecture leaves room for nature, light and silence. A smooth river stone can remind you of an entire landscape. You value the clarity that arrives when a place gives you time simply to be present.",
      "department": "Hospitality",
      "emotion": "At peace",
      "feeling": "Serene",
      "prop": "Smooth river stone",
      "palette": [
        "#C8BEAC",
        "#E5DDCB",
        "#8A8174",
        "#676E60"
      ]
    },
    {
      "id": "079",
      "brand": "Four Seasons",
      "slug": "four-seasons",
      "archetype": "The Exceptional Host",
      "question": "What does it feel like to be truly understood?",
      "description": "You bring people together and remember the little details that make each guest feel welcome. A note in your guestbook helps you remember a favourite ritual or a meaningful conversation. You find pleasure in making someone feel genuinely seen.",
      "department": "Hospitality",
      "emotion": "Connected",
      "feeling": "Cared for",
      "prop": "Leather guestbook",
      "palette": [
        "#573C54",
        "#E5DAC5",
        "#98999A",
        "#7A3E4C"
      ],
      "questionBreak": "What does it feel like | to be truly understood?"
    },
    {
      "id": "080",
      "brand": "Six Senses",
      "slug": "six-senses",
      "archetype": "The Naturalist",
      "question": "What does it mean to live well?",
      "description": "You design retreats that connect movement, food, nature and the everyday choices that shape health. You tend a small plant and learn from the soil that supports it. You enjoy discovering how your own well-being can grow alongside the world around you.",
      "department": "Hospitality",
      "emotion": "At peace",
      "feeling": "Restored",
      "prop": "Potted young plant",
      "palette": [
        "#809478",
        "#B87655",
        "#E6DCC6",
        "#65503B"
      ],
      "questionBreak": "What does it mean | to live well?"
    }
  ]
};
