import type { Article } from './types'
import { featured } from './featured'
import { articleImages } from './articleImages'

/**
 * ✏️  All article copy outside the six featured pieces lives here.
 * Body markup: blank line = paragraph, "### " = subheading. Photos come from content/articleImages.ts (matched by id).
 * Research is labelled as research; "our reading" marks editorial interpretation.
 */
const editorial: Article[] = [
  /* ───────────────────────── MUSIC FEATURES ───────────────────────── */
  {
    id: 'songs-remember-us', room: 'music', tag: 'music & memory', date: 'Dec 2026', readTime: '3 min', img: 'recordPlayer', series: 'culture-deep-dive',
    title: 'The songs that remember us better than we remember ourselves.',
    subtitle: 'Why a few seconds of an old track can hand back a whole year of your life.',
    dek: 'Music is one of the most dependable keys to the past we have. Research explains a surprising amount about why, and is honest about what it still can’t.',
    pullQuote: 'The song doesn’t store the memory. It just knows exactly where you left it.',
    related: ['interesting-music-taste', 'nostalgia-economy', 'listening-to-albums'],
    body: `You can forget the name of someone you sat beside for an entire semester and still know every word of the song that played on the bus home. The song somehow kept the mood of that whole stretch of your life folded up inside it, and the first few seconds are enough to unfold it.

### What the research says
Psychologists Amy Belfi and Brett Jakubowski open their 2021 review in Music & Science with a scene most of us have watched online: a person with dementia who lights up when a song from their past begins. Their paper is careful about what that does and doesn’t show. Music can bring back vivid, emotional memories. What scientists are still working out is how it does so, and whether music is a uniquely powerful memory cue or simply one very good cue among many.

That distinction matters. The viral clips are moving, but a moving clip is not a mechanism.

### The years that write your playlist
A 2023 study in Psychology of Music, by James Renwick and Matthew Woolhouse, asked 4,824 people from 102 countries to name five songs each. Across age groups, the songs recalled most often were the ones people first heard between the ages of 16 and 20. The authors found this “reminiscence bump” across genres, including pop, rock, dance and metal.

Two limits are worth knowing. The data was collected in 2014, and India and China were not among the countries studied. So the pattern is robust, but nobody has measured it on a teenager growing up with Instagram and an Indian streaming library. Anything we say about that is a guess.

### Nostalgia is not just sadness
A review by Constantine Sedikides, Jacob Leunissen and Tim Wildschut, also in Psychology of Music, describes music as one of the most common triggers of nostalgia. The benefits they summarise are social (feeling connected to others), personal (self-esteem, optimism) and existential (a sense of meaning and of being the same person over time). Music-evoked nostalgia, they report, can also buffer sadness. They list open questions too, including whether a song needs to be familiar to work at all.

### Our reading: the playlist as an archive
Here the research stops and we start interpreting. If songs from our formative years stick hardest, then the ones you play on repeat right now may be the ones you’re still carrying decades from now. A liked-songs list is a diary you didn’t realise you were keeping, with no dates but excellent timing.

It also explains why a song can feel embarrassing and precious at once. The track you’d never put on in company may be holding something you’d rather keep.

### The song is the cue, not the memory
Nothing here suggests a song stores your past. The memory is yours; the track is the handle. That’s why the same chorus can bring back one person’s exam week and another’s long flight, and why a song can lose its charge if you wear it out.

So treat your playlists the way you’d treat old photographs. Name them, date them, and let a few songs rest. The point of a good cue is that, years later, it still works.`,
    sources: [
      { title: 'Belfi & Jakubowski (2021), “Music and Autobiographical Memory”, Music & Science (doi:10.1177/20592043211047123)', url: 'https://journals.sagepub.com/doi/10.1177/20592043211047123' },
      { title: 'Sedikides, Leunissen & Wildschut, “The psychological benefits of music-evoked nostalgia”, Psychology of Music (doi:10.1177/03057356211064641)', url: 'https://journals.sagepub.com/doi/full/10.1177/03057356211064641' },
      { title: 'Renwick & Woolhouse (2023), “Reminiscence bump invariance with respect to genre, age, and country”, Psychology of Music 51(4) (doi:10.1177/03057356221141735)', url: 'https://journals.sagepub.com/doi/full/10.1177/03057356221141735' },
    ],
  },
  {
    id: 'listening-to-albums', room: 'music', tag: 'listening habits', date: 'Dec 2026', readTime: '3 min', img: 'recordPlayer', series: 'culture-deep-dive',
    title: 'Are we actually listening to albums anymore?',
    subtitle: 'Playlists, shuffle and the full-length record that refuses to leave.',
    dek: 'The album has been declared dead more than once. The numbers we could find say something more interesting, and most of them aren’t about us.',
    pullQuote: 'In India, the album was often a film. That changes what “listening to the whole thing” means.',
    related: ['soundtrack-bigger-than-film', 'songs-remember-us', 'attention-economy'],
    body: `Open any streaming app and the front page is made of playlists: moods, activities, “for you”. The album sits a tap deeper. It’s easy to conclude that nobody listens to full records any more. The evidence is more mixed, and, where it exists, it mostly comes from somewhere other than India.

### What one survey found
In January 2020 the market research firm 3Gem surveyed 8,000 adults for the streaming service Deezer: 2,000 each in the US, Germany, France and Brazil. Almost 40% said they preferred playlists, and only 9% said they favoured albums. Millennials were twice as likely as baby boomers to listen to an album in full, and people streamed about five albums a month on average. One in ten felt artists no longer make albums the way they used to.

So the album is outnumbered, but it is hardly gone.

The survey also asked where people listen: 42% said they listen to albums on car journeys, though 82% said they prefer listening at home. Our guess, and only a guess, is that how we listen shapes what we listen to as much as taste does. A long commute makes a better album room than a bedroom with a phone within reach.

### Read it carefully
Treat these numbers as a snapshot with limits. The survey was commissioned by a streaming company, it dates from January 2020, and none of the respondents were in India. We haven’t found a comparable survey of Indian listeners, so we won’t pretend one exists.

### In India, the album was often a film
Here’s the part that’s specific to us. According to Digital Music News, reporting Spotify’s figures in March 2024, film music accounts for between 70% and 90% of consumption on Spotify in India. The split varies by language: in Hindi, non-film music is closer to 20% of listening, while in Punjabi it is around 90%. The same report says the balance is slowly moving towards independent, artist-led releases.

### Our reading: what counts as an album?
This is interpretation, not data. For a great deal of Indian listening, the closest thing to a mainstream album has been a film soundtrack: a set of songs released together, linked by a story, often played out of order. Whether anyone listens to a soundtrack front to back is a different question from whether they listen to the music at all.

That reframes the anxious question. The “death of the album” story assumes everyone once sat down with a record from first track to last. Many of us never did. We got songs through films, weddings, radio and whatever a cousin’s phone was playing.

### How to listen to one anyway
If you want to hear a full album, the research gives no instruction, so here is ours. Choose one you haven’t heard. Play it in order, once, with nothing else open. Skipping is allowed, but notice the urge to skip. That small restlessness is probably the most honest data you’ll collect on your own attention.

The album isn’t dead and it isn’t compulsory. It’s one way of listening among several, and it’s the only one that makes you sit through the track you wouldn’t have picked.`,
    sources: [
      { title: 'Music in Africa, “Deezer study: playlists are preferred over albums” (survey by 3Gem for Deezer, January 2020)', url: 'https://www.musicinafrica.net/node/105261', note: 'Industry survey of 8,000 adults in the US, Germany, France and Brazil; not a study of India.' },
      { title: 'Digital Music News (11 March 2024), “Film-Specific Music Still Accounts for As Much As 90% of All Listening on Spotify India”', url: 'https://www.digitalmusicnews.com/2024/03/11/spotify-india-film-music/', note: 'Reports figures attributed to Spotify.' },
    ],
  },
  {
    id: 'interesting-music-taste', room: 'music', tag: 'taste', date: 'Dec 2026', readTime: '3 min', img: 'magazines', series: 'hot-take',
    title: 'The pressure to have interesting music taste.',
    subtitle: 'Your playlist is not a job interview, though sometimes it feels like one.',
    dek: 'Somewhere between “what are you listening to?” and a screenshot of your top artists, taste turned into a performance. Here’s what the research says it’s actually made of.',
    pullQuote: 'Taste is a record of where you were, not a résumé of who you want to be.',
    related: ['who-decided-good-taste', 'songs-remember-us', 'personal-style'],
    body: `“What are you listening to?” sounds like small talk. It rarely is. The answer gets sorted instantly into obscure, mainstream, cool, tragic. Somewhere along the way, having a playlist turned into having an audience for it.

### The audition nobody announced
Nobody sets an exam, yet everybody seems to sit it. You can see the habit in how we share music: the carefully chosen story, the screenshot of a top-artists list, the quick apology before a song everyone already knows. This is observation, not data. We haven’t found a study measuring how much young Indian listeners worry about it, so we won’t invent a number.

### Where taste actually comes from
Research can tell us something about the origin, if not the quality. In the 2023 Psychology of Music study of 4,824 people from 102 countries, the songs people remembered best were those first heard between 16 and 20, and that held across genres including pop, rock, dance and metal. In plain terms: a lot of what we call “taste” is partly a matter of when we happened to be a teenager.

That doesn’t make taste random. It makes it biographical. Nobody is obliged to defend a 16-year-old’s soundtrack on aesthetic grounds.

### The comfort-song defence
A review by Sedikides, Leunissen and Wildschut finds that music-evoked nostalgia is linked to benefits like feeling connected, higher self-esteem and a stronger sense of meaning. It also lists what is still unknown, such as the role of individual differences. We shouldn’t overreach. The review doesn’t say your guilty pleasures are secretly good for you. But it does suggest that a song you’re embarrassed by may be doing real emotional work, and that “interesting” is a poor measure of its value.

### Curating is not the same as listening
Our reading, and it’s only that: there’s a difference between building a playlist to be seen and building one to be heard. The first optimises for the person who might open it. The second optimises for the 11 p.m. version of you who just needs the right song.

You can tell which kind you’re making by what you do with the embarrassing track. If it gets hidden, you’re curating. If it stays on, you’re listening.

None of this makes sharing a bad habit. Music has always been social currency: the mixtape, the burned CD, the song dedicated on the radio. Handing someone a song is a way of saying who you are. The trouble starts only when a song is chosen for the reaction it will get. That’s an observation about habits, not a finding, but it gives you a usable test: would you still pick this song if nobody could see you pick it?

### Keep one private playlist
The conclusion is small and practical. Make one playlist that no one will ever see, and fill it without thinking about what it says. Let it include the film song, the one-hit wonder, the track from a year you’d rather not discuss.

Interesting taste can exist, and it’s usually the result of listening widely and unselfconsciously for a long time. That is hard to fake. It’s much easier to find by simply following what you actually like and being mildly curious about the rest.`,
    sources: [
      { title: 'Renwick & Woolhouse (2023), “Reminiscence bump invariance with respect to genre, age, and country”, Psychology of Music 51(4) (doi:10.1177/03057356221141735)', url: 'https://journals.sagepub.com/doi/full/10.1177/03057356221141735' },
      { title: 'Sedikides, Leunissen & Wildschut, “The psychological benefits of music-evoked nostalgia”, Psychology of Music (doi:10.1177/03057356211064641)', url: 'https://journals.sagepub.com/doi/full/10.1177/03057356211064641' },
    ],
  },

  /* ───────────────────────── BOLLYWOOD & FILM ───────────────────────── */
  {
    id: 'heroine-wardrobe', room: 'bollywood-film', tag: 'film fashion', date: 'Dec 2026', readTime: '3 min', img: 'wardrobe', series: 'aesthetic-archive',
    title: 'The Bollywood heroine had a wardrobe before we had Pinterest.',
    subtitle: 'Long before moodboards, there was a costume department and a very good tailor.',
    dek: 'Film costume has been teaching India what to want to wear for generations. A look at who designed it, and what Pinterest borrowed.',
    pullQuote: 'A film look was a moodboard with a plot and an orchestra.',
    related: ['personal-style', 'brands-like-people', 'ordinary-life-cinematic'],
    body: `Before there were boards to pin things to, there were screens, and the people sitting in front of them took notes. A saree’s drape, the shape of a blouse, the dupatta that does half the emotional work in a song: all of it was reference material, whether anyone called it that or not.

### The designer who won an Oscar
Costume design in Hindi cinema has a documented heavyweight. Bhanu Athaiya won the Academy Award for costume design for Richard Attenborough’s Gandhi, awarded in 1983 and shared with John Mollo, who designed the British costumes while she handled the Indian ones. By then she had spent about 25 years in Hindi cinema. She wrote about her career in her memoir, The Art of Costume Design, and Scroll’s account of the win draws on it.

It’s a useful reminder that the “heroine’s wardrobe” was never an accident. Somebody researched it, sketched it and had it stitched.

### A moodboard before moodboards
This section is editorial interpretation. We aren’t citing a study of how film looks travelled into everyday dressing, so read it as an argument, not a finding. The argument is that cinema worked as a public lookbook: a look appears in a song, gets remembered, gets described to a tailor, and returns as something a person actually wears. Hardly anyone saved a file. They saved a memory of how a dress moved.

That’s a different relationship to clothing from scrolling a board. A still image shows what an outfit looks like. A film shows what it does: whether it flares in a spin, survives rain or holds up in a crowd.

### Costume is character
Look at the three images on this page: a sparkling outfit in a dash for a train, an orange saree in the rain-and-umbrella register Hindi cinema loves, a tulle gown mid-twirl. None of these stand for “a nice outfit”. Each is staging a feeling, such as urgency, longing or giddiness. Costume in a musical number is doing the same job as the music.

It helps that the song sequence gave costume room to be bold. In a scene meant to carry emotion rather than plot, a garment can be pure feeling: colour that fills the frame, fabric that catches the light, and movement that only works if the cloth cooperates. That is our reading of the genre, not a claim about how any particular film’s costumes were designed.

### What Pinterest took, and what it left
Pinterest and Instagram made references searchable, which is a real gain. You can find the exact blouse, the exact colour and the exact angle. What was lost is the context that made the look land: the scene, the song, the reason she was wearing it.

Our reading is that this is why “film inspired” outfits sometimes feel flat when copied from a still. The costume was never only the garment.

### Borrow the feeling, not the frame
So the useful version of the heroine’s wardrobe isn’t a replica. It’s a question: what was the outfit trying to make you feel, and what would do that for you? A gold sequin top for a sprint, a saree for a downpour, a dress you can twirl in. The film wardrobe was always a way of dressing for a feeling, and it still works that way without any board at all.`,
    sources: [
      { title: 'Scroll.in, “Oscars flashback: When India won its first-ever Academy Award for the costumes of Gandhi”', url: 'https://scroll.in/reel/869299/oscars-flashback-when-india-won-its-first-ever-academy-award-for-the-costumes-of-gandhi', note: 'Draws on Bhanu Athaiya’s memoir, The Art of Costume Design (HarperCollins India).' },
    ],
  },
  {
    id: 'soundtrack-bigger-than-film', room: 'bollywood-film', tag: 'film music', date: 'Dec 2026', readTime: '3 min', img: 'posters', series: 'culture-deep-dive',
    title: 'Why the Bollywood soundtrack is sometimes bigger than the film.',
    subtitle: 'The songs get a second life long after the story ends.',
    dek: 'Everyone knows a song from a film they’ve never watched. We looked at what the numbers say, and where they run out.',
    pullQuote: 'A film ends. A song gets to leave the theatre with you.',
    related: ['listening-to-albums', 'songs-remember-us', 'nostalgia-economy'],
    body: `Almost everyone can sing a chorus from a film they have never seen. That’s a strange thing to take for granted. A story that runs for hours gets compressed into a few minutes, and those few minutes outlive it.

### What the numbers can say
According to Digital Music News, reporting figures attributed to Spotify in March 2024, film music makes up between 70% and 90% of all consumption on Spotify in India. In Hindi, non-film music is closer to 20% of listening. In Punjabi, around 90% is non-film.

That tells us film songs dominate listening. It doesn’t tell us that any particular soundtrack was bigger than its film. We haven’t found a dataset that compares a film’s music against its box office or viewership, and we won’t offer one. So “sometimes bigger” stays an editorial claim in this piece, and what follows is argument.

### A song can leave the film
Our reading starts with a basic difference in format. A film asks for a few hours, and a song asks for a few minutes. A film needs the whole story to make sense. A song only needs a feeling. It can be played at a wedding, sung in a car, or looped on a bad day, with no one remembering the plot.

There’s a practical side too: songs are modular. A song can be heard on a radio, a phone speaker or a shop’s sound system, without a screen, a ticket or the film’s running time. This is editorial reasoning, but it’s hard to avoid: whatever travels easily tends to travel further. A film needs your evening. A song only needs your afternoon commute.

The disc pile in the photograph at the top of this page is a small version of the same idea: a shelf of stories where the covers are often shorthand for a song or two people already know.

### When the music outruns the film
We can describe the pattern without naming winners. A song becomes bigger than its film when it fits situations the film never anticipated: a celebration, a breakup, a long drive, a dance everyone half-knows. The song then picks up a life of its own, and eventually the film is remembered mainly as the place it came from.

That can happen even to good films. A well-loved story can still be eclipsed by the single sequence everyone quotes.

### The balance is shifting
The same report says the balance is slowly moving towards independent, artist-driven music, which means the film song’s grip on listening may loosen. We don’t know how fast, and we’d be wary of anyone who says they do.

If it does, we’ll learn something about what film songs were doing all along. They were a distribution system as much as a genre: a reliable way for music to reach everyone at once.

### Watch the film anyway
The practical conclusion is a modest one. If there’s a song you love from a film you’ve never watched, watch the film. Not out of duty, but because the song was written for a moment, and you’ve only heard it outside its scene. You may find it means something different where it started.`,
    sources: [
      { title: 'Digital Music News (11 March 2024), “Film-Specific Music Still Accounts for As Much As 90% of All Listening on Spotify India — But That Balance is Shifting”', url: 'https://www.digitalmusicnews.com/2024/03/11/spotify-india-film-music/', note: 'Reports figures attributed to Spotify.' },
    ],
  },
  {
    id: 'ordinary-life-cinematic', room: 'bollywood-film', tag: 'film & everyday life', date: 'Dec 2026', readTime: '3 min', img: 'cameraCandle', series: 'aesthetic-archive',
    title: 'The art of making an ordinary life look cinematic.',
    subtitle: 'It has less to do with filters than with where you point your attention.',
    dek: 'Turning a Tuesday into a scene is a very online hobby. A bit of psychology and a bit of film language explain why it works.',
    pullQuote: 'The camera is optional. The framing is the point.',
    related: ['personal-style', 'chai-brand-internet-personality', 'songs-remember-us'],
    body: `There’s a particular kind of video: a walk to the metro, a cup of chai on a ledge, a window with good light, a slow song laid over it all. Nothing happens, and it still feels like the opening scene of something. The trend is easy to mock. It’s also worth asking why it works.

### What the research says
In a set of nine experiments with more than 2,000 participants, published in the Journal of Personality and Social Psychology in 2016, Kristin Diehl, Gal Zauberman and Alixandra Barasch found that people who took photos during an experience generally reported enjoying it more and being more engaged. In a museum setting, photo-takers looked at exhibits for longer than people who only observed.

### Where the research stops
Read the limits as carefully as the result. The effect didn’t appear when people were already actively involved, such as in a craft activity. Bulky equipment that got in the way reduced it. The researchers said it depends on actively choosing what to capture, and that cameras recording everything automatically were unlikely to help. In one experiment, taking “mental” pictures also increased enjoyment.

None of that is about filters, colour grades or posting. The study doesn’t say that making your life look cinematic makes it better. It says that looking for something to frame can sharpen attention.

### Our reading: cinematic means noticed
From here it’s interpretation. A film shot is a decision about what matters. The close-up says look here, the wide shot says look at the size of this. When you treat a morning as a scene, you’re making those decisions about your own life, picking a detail to hold on.

That’s the useful part, and it needs no phone.

It’s also why the format is so repeatable. Film grammar gives ordinary moments a shape: a beginning (the door opens), a middle (the walk), an end (the first sip). Shape is a kind of meaning. A day without one slides by, while even a tiny scene gets noticed because it has edges.

### A small toolkit from film language
These are craft habits, not research:

- **Frame.** Choose what stays out. A tidy square of window usually beats the whole messy room.
- **Light.** Notice when it changes. Early evening does half the work for free.
- **Sound.** Ambient noise is a score. A pressure cooker whistle has more character than most stock music.
- **Cut.** Pick the shot that ends the scene. Leave before it drags.

### Don’t stage a life you’re not in
A short warning, also ours. If you’re too busy arranging the scene to be in it, you’ve flipped the benefit. The research suggests the gain comes from engagement, and a performance for an audience pulls attention the other way.

So use the cinematic habit the way a director uses a viewfinder: briefly, to notice, and then put it down. Look for the frame, take the frame, or just keep it in your head, and go back to being the person in it. The ordinary was already full of detail; you’re only choosing where to look.`,
    sources: [
      { title: 'Diehl, Zauberman & Barasch (2016), “How taking photos increases enjoyment of experiences”, Journal of Personality and Social Psychology', url: 'https://www.apa.org/news/press/releases/2016/06/picture-enjoy', note: 'APA press release summarising the study.' },
    ],
  },

  /* ───────────────────────── FASHION ───────────────────────── */
  {
    id: 'personal-style', room: 'fashion', tag: 'personal style', date: 'Dec 2026', readTime: '3 min', img: 'wardrobe', series: 'hot-take',
    title: 'Personal style isn’t a shopping list.',
    subtitle: 'The “ten pieces every wardrobe needs” format has a flaw: it’s about the pieces.',
    dek: 'Style is what stays when the list is gone. A look at feeling, pattern and the difference between owning a trend and wearing it.',
    pullQuote: 'A list can tell you what to buy. It has no idea who’s wearing it.',
    related: ['heroine-wardrobe', 'thrift-aesthetic', 'who-decided-good-taste'],
    body: `The format is familiar: ten pieces every wardrobe needs, five basics for every body, one jacket to change your life. They’re tidy, and they’re useful as far as they go. But they are about the clothes. Personal style is about the person, and that is a harder thing to put in a list.

### The problem with the list
A list works because it removes decisions. That’s also its flaw. It assumes the same pieces serve the same purpose for everyone, whether you live in a hot city, commute on a bike or mostly dress for family functions. Followed to the letter, it produces a wardrobe that’s correct and feels like nobody.

Lists also age quickly. The “essential” of one season turns up as the “retire this” of the next, which suggests the pieces were never the point. A wardrobe built from items someone else declared essential needs regular updating by that someone. One built from things you keep reaching for updates on your own schedule.

### What researchers say about aesthetics
Fashion researchers Rosa Crepax and Morchen Liu, writing in Fashion Theory in 2024, argue that aesthetics needs an affective perspective, not just a visual one. Affect here means emotion, feeling and bodily sensation. Their article looks at cases like nostalgia aesthetics on TikTok, ASMR and digital fashion, and argues that technology can carry affect in fashion and popular culture.

Put plainly: how an outfit feels is part of what it is. That doesn’t prove anything about your closet, but it supports a point worth taking seriously. A look that photographs well and feels wrong isn’t a success.

### Look for the pattern, not the item
This part is practical, not research. Take a week and notice what you actually reach for. Don’t look at the single item, look at what repeats: a colour, a silhouette, a fabric that moves, a particular amount of shine. Whatever repeats is the start of a style. The items change; the pattern persists.

Look at the three outfits on this page. A yellow embellished sharara, a pink sequin saree, a purple sparkle set. Different garments, but there’s something shared: colour turned up, and a willingness to be looked at. That’s a pattern, and nobody needed a list to find it.

### Borrow without copying
Everyone borrows. The question is what you borrow. Copying a full outfit gets you the outfit. Borrowing an idea, say a colour combination or a proportion, lets you make it yours. Ask what a look is doing, not what it’s made of.

It also helps to ask what you already own that does something similar. Some of the best style decisions are rearrangements.

### Wear it until it’s yours
Trend lists have a place, but they’re a starting point. The test of a personal style is boring: do you reach for it again? An item you wear repeatedly, in your own way, has become part of how you look. An item that stays folded, however correct, is still a guess about someone else.

So skip the list for a while. Wear what you keep wearing, notice why, and add things the way you’d add words to a vocabulary: slowly, and only the ones you’ll use.`,
    sources: [
      { title: 'Crepax & Liu (2024), “Affective Fashion Trends: Aesthetic and Digital Affects from Nostalgia to AR”, Fashion Theory (doi:10.1080/1362704X.2024.2389595)', url: 'https://uhra.herts.ac.uk/id/eprint/11072/' },
    ],
  },
  {
    id: 'thrift-aesthetic', room: 'fashion', tag: 'thrifting', date: 'Dec 2026', readTime: '3 min', img: 'vanity', series: 'culture-deep-dive',
    title: 'The thrift aesthetic: when second-hand becomes a status symbol.',
    subtitle: 'It used to be a budget decision. Now it’s part of the look.',
    dek: 'Second-hand has gone from “making do” to “making a statement”. What a recent Indian survey and a US study suggest, and what they can’t tell us.',
    pullQuote: 'When thrift becomes a status symbol, the question changes from “what did it cost?” to “who found it?”.',
    related: ['personal-style', 'fashion-assignments', 'brands-like-people'],
    body: `Not long ago, saying a piece was second-hand might have been an apology. Now it’s often a boast. The jacket is a find, the dress has a history, and the tag “thrifted” works as a small credential. Somewhere along the way, second-hand became a status symbol.

### What Indian young adults said
A 2025 study in Frontiers in Sustainability, by Sharma, Arya, Bisht and Kumar, surveyed 222 Indian young adults aged 18 to 30 about their intentions to buy second-hand clothes. Concern for the environment was the strongest predictor of a positive attitude toward it, followed by mindful consumption, and attitude had the strongest effect on intention to buy. Social pressure and a sense of control mattered as well. Their model explained 46.5% of the variation in purchase intentions.

Two honest limits. This measures intentions, not what people actually bought. And the sample was gathered through purposive and snowball sampling, so it isn’t a random cross-section of young India.

### The catch from the US data
A 2025 paper in Scientific Reports, by Mizrachi and Sharon, surveyed 1,009 US consumers and found something less comfortable. Buying second-hand was positively correlated with buying new clothes (r = 0.58), especially among younger and more frequent shoppers. The study identified two groups: about 59% bought heavily in both markets, returned items often and kept them for shorter periods, and about 41% bought less and kept things longer.

The study is cross-sectional, so it shows association, not cause, and it covers the US, not India. It doesn’t say Indian thrifters behave the same way. It does show that second-hand and sustainability don’t automatically go together.

### Our reading: status, not savings
Here we interpret. Status symbols are scarce, and thrifting has a built-in scarcity: you have to find the thing, and no one else will have it. That makes a thrifted piece a different kind of signal from a branded one. It says taste and patience, not money.

The graphic at the top of this page is a good example of how this plays out online: an outfit broken down piece by piece, with “purchased second hand” as one of the details worth listing. The origin of the garment has become part of the outfit.

The same logic explains why the story around a piece starts to matter: where it was found, who owned it before, what era it’s from. Those details can’t be bought off a shelf, so they work as proof of effort. Again, that’s interpretation. We haven’t found research measuring whether second-hand clothes confer status among Indian young adults, so treat it as a hypothesis, not a finding.

### When the label becomes the point
If second-hand is mostly a look, the risk is the one the US data hints at: buying more, because buying feels virtuous. This isn’t a verdict on anyone. It’s a question about what the label is doing for you.

### A fair test
The conclusion is a single test. Did you thrift something because you’ll wear it, or because thrifting made the purchase feel acceptable? A thrifted piece you wear for years is doing exactly what the sustainability argument promises. One you bought to feel good about buying is just another purchase, with a better story.`,
    sources: [
      { title: 'Sharma, Arya, Bisht & Kumar (2025), “Fashionably sustainable: extending the theory of planned behavior to predict intentions to purchase second-hand clothes”, Frontiers in Sustainability (doi:10.3389/frsus.2025.1695052)', url: 'https://www.frontiersin.org/journals/sustainability/articles/10.3389/frsus.2025.1695052/full' },
      { title: 'Mizrachi & Sharon (2025), “Secondhand fashion consumers exhibit fast fashion behaviors despite sustainability narratives”, Scientific Reports 15, 34968', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12504660/', note: 'US sample of 1,009 consumers; association, not causation.' },
      { title: 'Further reading: “Circular Economy for Fashion Waste in the Indian Fashion Industry: Challenges and Opportunities”, Fashion Practice 16(3) (doi:10.1080/17569370.2024.2393495)', url: 'https://www.tandfonline.com/doi/full/10.1080/17569370.2024.2393495', note: 'Listed as further reading; we did not draw figures from it.' },
    ],
  },
  {
    id: 'fashion-assignments', room: 'fashion', tag: 'trend cycles', date: 'Dec 2026', readTime: '3 min', img: 'denimJacket', series: 'hot-take',
    title: 'Why fashion trends have started feeling like assignments.',
    subtitle: 'Somewhere between the “core” and the “must-have”, getting dressed picked up a syllabus.',
    dek: 'Trends used to drift. Now they arrive with names, deadlines and a quiet sense that you’re behind. What we know about faster cycles, and what we’re guessing.',
    pullQuote: 'A trend that comes with a checklist has stopped being a trend and become homework.',
    related: ['personal-style', 'thrift-aesthetic', 'nostalgia-economy'],
    body: `There’s a quiet pressure to getting dressed now. A new aesthetic gets a name, a shopping list and a window of relevance, and if you miss it, you can feel late. A trend is meant to be fun. Somewhere along the way, it started to feel like homework.

### The cycle that sped up
In a 2022 NPR segment, Vox’s Rebecca Jennings said fashion once moved in roughly 20-year nostalgia cycles, and that the loop has become much faster. She pointed to TikTok nostalgia that reaches back to 2016 makeup trends and to a wired headset trend that reaches back only to about 2015. In the same piece, Oakland vintage seller Alysha Cassis-Shaw described the style of the show Euphoria as “bewitching but disorienting”, a mix of many decades at once.

These are the observations of a journalist and a shop owner, not measurements. But they point the same way as the academic work.

### What the researchers add
Rosa Crepax and Morchen Liu, in Fashion Theory in 2024, argue that digitalisation, new technology and faster trend cycles have pushed fashion towards affect: emotion, sensation, feeling. They examine pandemic-era nostalgia aesthetics on TikTok, among other cases. They are writing about how aesthetics work, not about whether trends feel like chores. Applying it to that question is our extension.

### Our reading: how a trend becomes homework
This part is interpretation. A trend becomes an assignment when three things arrive together:

- **A name.** Once an aesthetic has a label, it has edges, and you can be inside or outside.
- **A list.** The label comes with required items, which makes the trend purchasable and checkable.
- **A clock.** If trends turn over quickly, being current means keeping up, not just liking something.

Add social media, where everyone’s outfit is visible and compared, and you have the conditions for a quiet kind of coursework.

The result is a particular anxiety about being wrong: not unflattering, but off-schedule. Nothing in the sources we read measures that feeling, so we’re describing it from the outside. It may not be yours at all, and if it isn’t, that’s a good sign.

### The catalogue effect
The page at the top of this article is a seasonal catalogue, labelled Spring, 2026 SS. Seasonal drops are an old way of telling people what’s new. The change we’d point to is how personal it now feels. A catalogue used to be a thing in a shop. Now the equivalent arrives in your pocket, tuned to look like it’s about you.

### Opt out without opting out
You don’t need to ignore trends. You can treat them like a menu rather than a syllabus. Take one thing from a trend that you’d wear anyway, say a colour or a cut, and skip the rest. Ask whether you liked it before it had a name.

The conclusion is that fashion works best when nobody is grading it. If a trend is fun, it should still be fun a month after everyone has moved on. If it’s only fun while it’s current, you were probably doing the reading for someone else.`,
    sources: [
      { title: 'NPR (2022), “From tumblrcore to 2014core, the nostalgia loop is getting smaller and faster”', url: 'https://www.npr.org/2022/03/01/1081115609/from-tumblrcore-to-2014core-the-nostalgia-loop-is-getting-smaller-and-faster', note: 'Interview with Rebecca Jennings (Vox) and Alysha Cassis-Shaw. Journalism, not a study.' },
      { title: 'Crepax & Liu (2024), “Affective Fashion Trends: Aesthetic and Digital Affects from Nostalgia to AR”, Fashion Theory (doi:10.1080/1362704X.2024.2389595)', url: 'https://uhra.herts.ac.uk/id/eprint/11072/' },
    ],
  },
]

// attach photos by article id (only files that exist are listed in articleImages)
const withImages: Article[] = editorial.map(a => ({ ...a, images: articleImages[a.id] }))

export const articles: Article[] = [...featured, ...withImages]

export const articlesFor = (room: string) => articles.filter(a => a.room === room)
export const articleById = (id: string) => articles.find(a => a.id === id)
