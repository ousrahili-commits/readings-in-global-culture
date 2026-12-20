// One story per section, in section order. s = story, ask = [question, options (right one first), why], t = the story continues, keep = what to remember.
window.STORIES = window.STORIES || {};
Object.assign(window.STORIES, {
origins: [
{s:`Before we meet anybody, you need one skill: reading a date that runs backwards.

Think of a rocket launch. 5… 4… 3… 2… 1… lift-off. The bigger the number, the <b>earlier</b> you are. Dates before the common era work exactly like that. 5000 BCE is far from lift-off. 100 BCE is almost there. Then we pass the zero line and count up normally, all the way to 2026.

You will see two pairs of letters. <b>BC / AD</b> is the Christian pair: Before Christ, and <i>Anno Domini</i>, "in the year of the Lord". <b>BCE / CE</b> is the neutral pair: Before the Common Era, and Common Era. Same years, same numbers. Only the label changed, so that people of every religion can use it.`,
 ask:['Narmer united Egypt in 3100 BCE. Hammurabi ruled around 1750 BCE. Who lived first?',['Narmer','Hammurabi','They lived at the same time'],'3100 is further from lift-off, so it is older. By about 1,350 years.'],
 t:`Good. Now we can travel. Set the machine to <b>10,000 BCE</b> and hold on.`,
 keep:['BCE counts down: bigger number = older.','BC = BCE, AD = CE. Same years, neutral name.']},

{s:`You land in the cold. Meet <b>Tala</b>. She is 14, she is invented, but everything around her is real.

Tala lives with about 30 people, and all of them are family. They own nothing they can't carry. There is no village, no chief, no school, and no word for "Monday". Every single day has one job: <b>find food</b>. The men often walk far to hunt big animals. The women stay closer to camp, look after the children, hunt small animals and gather plants. So Tala knows every leaf and root around her. Remember that. It will change the world.

When the food runs out, they move. People who live like this are called <b>nomads</b>.

Tala's people are not stupid. They are <b>Homo sapiens</b>, exactly like you. Her ancestors appeared in Africa about 300,000 years ago and walked out of it about 70,000 years ago. On the way they met cousins, the Neanderthals and the Denisovans, and sometimes they had children together. Many people today still carry a little Neanderthal DNA.

They make stone tools. They control fire. They bury their dead with flowers. They paint horses and bulls deep inside dark caves, like Lascaux in France.`,
 ask:['They can paint, talk and bury their dead. So why do we call this time "prehistory"?',['Because nobody could write yet','Because they were not really human','Because nothing important happened'],'History starts with writing. Before it, we only have objects (artifacts), bones and cave paintings to read.'],
 t:`So we are guessing their lives from what they left behind. A flower in a grave makes us ask: did they believe in something after death?

This whole time is the <b>Stone Age</b>, and it has three parts. <b>Paleolithic</b> (old stone): hunt, gather, move. <b>Mesolithic</b> (middle): smaller, better tools and richer language, so grandparents can pass on what they know. <b>Neolithic</b> (new stone): the part where Tala does something that ruins the hunting business for ever.`,
 keep:['Prehistory = before writing. We know it through artifacts.','Paleo = hunt and move. Meso = better tools and language. Neo = farm and stay.','Homo sapiens: Africa, about 300,000 years ago.']},

{s:`Something is wrong with the weather. The last <b>Ice Age</b> has just ended. The animals the hunters followed are going away, and the food people relied on is getting rare. Tala's family walks further every week and comes back with less.

One spring they return to last year's camp. Tala stops. Wild wheat is growing exactly where they dropped grain the year before.

People had seen this for thousands of years: a seed falls, a plant comes up. Nobody needed it. Now they are hungry.

So Tala does the strangest thing anyone in her family has ever seen. She takes good food, food they could eat tonight, and she <b>puts it in the ground</b>.`,
 ask:['Why is planting that seed such a huge risk?',['She gives up food today for food in months, and she must stay and guard it','Planting seeds was against the law','Wheat was poisonous'],'A field ties you to one place. If you leave, birds, goats or neighbours eat your future.'],
 t:`It works. The field feeds them, and next year they plant more. Somebody else keeps a few goats instead of chasing them. Growing plants is <b>agriculture</b>. Breeding animals is <b>domestication</b>. Together we call this change the <b>Neolithic Revolution</b>.

"Revolution" sounds like one loud day. It was slow and quiet, and it happened <b>in many places separately</b>: wheat and barley in the Middle East, rice in East Asia, squash and maize in Mexico, potatoes in South America. Nobody in Mexico was copying Iraq. Keep that for your essay: no single people invented civilization.

And because people now stay, they build. <b>Jericho</b>, in Palestine, has a wall by about 8000 BCE. <b>Çatal Höyük</b>, in Turkey, fills with 5,000 to 7,000 people. Tala would have fainted.`,
 keep:['End of the Ice Age → less wild food → people start to farm (about 10,000–8000 BCE).','Agriculture = plants. Domestication = animals.','It started separately in several regions: a strong point against Eurocentrism.']},

{s:`Now the most important idea in this unit, maybe in the whole module. Everything after this is just dominoes falling.

Tala's granddaughter has a good harvest. She feeds everybody, and there is <b>still grain left</b>.

Stop there. No hunter ever had that problem. A hunter eats what he kills. But grain waits in a jar. That extra food is called a <b>surplus</b>, and it is the first domino.

<b>Push the first domino and watch what one jar of extra grain does.</b>`, domino:true,
 t:`Look at what happened. Nobody sat down and decided to "create civilization". If ten farmers can feed fifteen people, five people are free. One makes pots, one builds, one trades, one prays. That is <b>specialisation</b>. Then people start to respect the priest more than the man who carries bricks, and you get <b>social classes</b>. Thousands of strangers share one store of grain, so somebody must make rules and collect taxes: <b>government</b>. And who paid, and how much? Nobody can remember it all, so somebody starts making marks on clay: <b>writing</b>.

One seed. That is your whole 2025 essay on agriculture.`,
 keep:['Surplus = food left over. It is the first domino.','Surplus → more people → settlement → jobs → classes → government → writing → cities.','If you can tell this chain as a story, you can write the agriculture essay.']},

{s:`Let's put Tala and her great-great-granddaughter <b>Nara</b> side by side and compare their lives.

Tala sleeps in a cave or a camp. Nara sleeps in a hut that will still be there next year. Tala's tools are simple chipped stone. Nara's are polished and made for one job. Tala follows the food. Nara's food stands in a field, and she complains about it.

Nara's people also have two new toys: <b>the wheel</b> and <b>the sail</b>. Now a trader can move ten sacks instead of one. And they cut channels from the river to dry land, so they can farm more of it. That is <b>irrigation</b>.

One morning Nara wants a pot. The potter wants barley. There is no money anywhere on earth yet.`,
 ask:['How does Nara get her pot?',['She swaps barley for it','She pays with gold coins','She signs a contract'],'That is barter: goods for goods, without money. An economy built on farming, simple crafts and barter is called a traditional economy.'],
 t:`But don't make Tala sound like an animal. Examiners love this trap. <b>Both</b> of them had technology, art and some early religion. The difference is how they got their food, and everything that came with it.`,
 keep:['Paleolithic: nomads, hunting, simple tools, caves. Neolithic: settled, farming, advanced tools, huts.','What they share: technology, art, early religion.','New: wheel, sail, irrigation, specialisation, barter.']},

{s:`People use "civilized" to mean polite. Your uncle who shouts at waiters is "not civilized". Forget that meaning completely. In this module it will cost you marks.

The word comes from Latin: <i>civis</i>, a citizen, and <i>civitas</i>, a city. <b>Civilization means living in cities.</b> Arabic says the same thing: <b>حضارة</b> comes from <b>الحَضَر</b>, the settled people, as opposed to the bedouin.

So what makes a place a city and not just a fat village? Imagine you walk in and look around. You should find four things.`,
 ask:['A place has 6,000 people, but everyone farms, there is no temple and no grain store. City?',['No, it is a very big village','Yes, 6,000 is enough','Yes, if it has a wall'],'Size is not the point. A city is organised differently.'],
 t:`The four things are: smaller villages around it <b>depend on it</b>; it has <b>shrines</b> for the gods; it has <b>granaries</b>, where the surplus lives; and it has <b>full-time craftsmen</b> who never touch a field. Do you see it? Every one of the four needs the surplus.

This happened first in <b>Mesopotamia</b>, then Egypt, the Indus Valley, China and Central America. To remember the order: <b>My Egyptian Ice Cream Cone</b>.`,
 keep:['Civilization = city life (civis, civitas), not good manners.','A city: centre for villages, shrines, granaries, full-time crafts.','Order: Mesopotamia, Egypt, Indus, China, Central America.']},

{s:`Your professor gives a list of 13 features of civilization. A list is a horrible thing to learn. So don't learn it. <b>Walk through it.</b>

You arrive at a Mesopotamian city at sunrise. Outside the wall you cross <b>fields</b> cut by canals (1). People have lived here for generations, in real <b>houses</b> (2). Donkeys carry the <b>surplus</b> to the granary (3). You pass the gate and you are in a real <b>city</b> (4).

A man stops you and asks for tax. Hello, <b>government</b> (5). Next to him a <b>scribe</b> presses your name into wet clay (6).

You walk down the street: a baker, a smith, a weaver, a soldier, everybody with <b>one job</b> (7). Notice who steps aside for whom: the priest walks in the middle, the brick carrier waits. <b>Social classes</b> (8).

In the market there is wood and copper. Strange, because this land has no trees and no metal.`,
 ask:['So where do the wood and the copper come from?',['Trade: the city swaps its extra grain, wool and dates for them','They dig them up under the city','The gods send them'],'Mesopotamia was rich in food and poor in everything else. It had to trade from the start (9).'],
 t:`A craftsman shows you a tiny carved cylinder you can roll on clay: <b>art</b> (10). You look up at the walls, roads and temples, paid for by the government: <b>public works</b> (11). A cart passes on <b>wheels</b>, and workers repair a canal: <b>technology</b> (12). In the evening an old man tells the story of a king who was afraid to die: <b>complex religion and myths</b> (13).

You have just walked through all 13. Close your eyes and walk it again, from the fields to the old man.

An honest note: the photos of your slides skip number 3 and number 9. I rebuilt them from your other files, and the evidence is in the details below.`,
 keep:['Outside: farming, settlement, surplus. At the gate: city, government, writing.','In the street: jobs, classes, trade. Look up: art, public works, technology. At night: religion and myths.']},

{s:`A smith is sweating over a fire. He melts copper, adds a little tin, and gets something harder than both: <b>bronze</b>. So we call this time the Bronze Age, and everyone thinks the metal is the story.

The archaeologist <b>V. Gordon Childe</b> says: look up from the fire. What matters is what is happening <b>around</b> the smith. In a very short time people got cities, states, writing and transport. He called it the <b>Urban Revolution</b>.

Now look at a map. The first big civilizations sit on rivers: the Euphrates and Tigris, the Nile, the Indus, the Yellow River. River floods leave rich soil, rich soil gives huge harvests, and you already know what extra grain does.

But who owns that extra grain?`,
 ask:['Childe says a surplus alone is not enough. What else do you need?',['Someone with the power to collect it and store it','A bigger river','More sunshine'],'Grain does not walk to the granary by itself. You need an authority: a temple, a palace, a king.'],
 t:`The researcher <b>Susan Pollock</b> describes those authorities: temples and palaces that worked like giant households (<i>oikos</i>), with fields, flocks, storehouses and hundreds of workers. They collected grain and handed it out to builders, potters and scribes. That is how a society with no money builds a monument.

And they had to count everything. So writing was born in the <b>accounts office</b>, not in a poet's garden. Few people could read, so reading meant power.

Last trap: Bronze Age and civilization are not the same word. The Maya, the Aztecs and the Inkas built great civilizations with no Bronze Age at all.`,
 keep:['Bronze = copper + tin, but the point is cities and states (Childe: Urban Revolution).','Rivers give surplus; power collects it; writing counts it.','Civilization without a Bronze Age exists: the Maya.']},

{s:`Exam day. The question says: <i>"To what extent was the discovery of agriculture a turning point?"</i>

Half the room will write "Agriculture was very important" five times in different words. You won't, because you know a story.

Write it as Tala's story without Tala. First, life before: nomads, no surplus. Then the seed, and the dominoes. Then what it did to <b>people's social lives</b>, because the question asks for that: jobs, classes, government, writing.

Now the two words everyone forgets: <b>"to what extent"</b>.`,
 ask:['What does "to what extent" want from you?',['Say how much, and also where the idea stops being true','Write as much as possible','List every date you know'],'It is an invitation to disagree a little. That paragraph is where the good marks are.'],
 t:`So add one honest paragraph. Farming alone did not do it: you also need rivers, trade, and somebody with the power to organise the surplus (Childe). And it was not all good news: farming also brought harder work, and rich and poor.

Open the plan below. You already know everything in it.`,
 keep:['Before → seed → surplus → dominoes → social change → the limits.','"To what extent" = yes, very much, but not alone.']},
],

mesopotamia: [
{s:`Imagine someone offers you free land. You ask: is there wood? No. Stone? No. Metal? No. Does it rain? Almost never. Anything good? Well, there are two big rivers, and they flood without warning and destroy your house.

You would say no thank you. Yet this is where the first civilization on earth was born.

The rivers are the <b>Tigris (دجلة)</b> and the <b>Euphrates (الفرات)</b>, and the Greeks called the place <b>Mesopotamia</b>, "between the rivers". Today it is mostly Iraq. Follow a boy called <b>Ibbi</b> here. He is invented; his city is not.

The south is so dry that the ground is hard for most of the year. But the soil is excellent. It only needs water.`,
 ask:['What do people do with good soil and no rain?',['Dig canals and bring the river to the fields','Move to the mountains','Wait for winter'],'Irrigation. And you cannot dig a canal alone: people must cooperate, plan and obey somebody. The canal is already a small government.'],
 t:`Now the land gives mountains of grain, dates, wool and fish. Ibbi's family is rich in food and has not one plank of wood. So from the very beginning they <b>trade</b>: grain out, timber, stone and metal in.

And what do they have for free, everywhere? Mud. So they make everything from <b>clay</b>: houses, pots, statues, and soon something nobody has ever made. Because fuel is rare, they dry the bricks in the sun, so houses fall apart and are rebuilt on top of the old ones. After centuries the town stands on its own hill of rubble. In Arabic we still call that hill a <b>تل</b>, a <i>tell</i>.`,
 keep:['Between the Tigris and the Euphrates: good soil, no rain, so irrigation.','Rich in food, poor in wood, stone and metal, so trade from day one.','Clay is the material of this civilization.']},

{s:`How do we know any of this? Because archaeologists are patient people who read rubbish.

They dig in the hills of northern Iraq and find the oldest layer: grinding stones, small round huts, sheep bones that show the animals were kept, not hunted. Higher up is <b>Jarmo</b>, about 6750 BCE: a real village, 20 to 25 mud houses, wheat, goats and the first certain pottery. Higher still, people come down from the hills to the plain itself.

Then the story jumps. Small villages start to disappear while a few places grow and grow. The champion is <b>Uruk</b>. Its temples are up to 84 metres long, built for hundreds of people at once.

In Uruk the diggers find something funny: thousands of ugly clay bowls, <b>all the same size</b>.`,
 ask:['Why would a city need thousands of identical bowls?',['To hand out equal food rations to workers','For a giant wedding','Because one potter had no imagination'],'Same bowl = same portion. It looks like the city was feeding its workers from a central store. The bowl shape even became the sign for a litre.'],
 t:`There is your surplus and your government, sitting in a cheap bowl.

One more object: a small stone <b>cylinder seal</b>. You roll it on wet clay and it leaves a picture that says "this is mine". It is your signature, before writing exists.

And how do they know the dates? They compare layers (simpler is usually older), and since the 1950s they measure <b>carbon-14</b> in old wood and bones.`,
 keep:['Hill camps → villages like Jarmo → towns in the plain → Uruk, the first great city.','Identical bowls = rations = a state that organises food.','Cylinder seal = signature before writing.']},

{s:`Ibbi's father works in the temple storehouse, and he has a headache. Yesterday 40 sheep came in. Or was it 30? A farmer swears he already paid. The priest wants the total by sunset.

His grandfather used little clay tokens: one token, one sheep. But tokens get lost, and there are thousands of sheep now.

So Ibbi's father takes a lump of wet clay, draws a sheep and makes a mark for each one.

That is it. That is how <b>writing</b> was invented, around <b>3200 BCE</b>. Not for love poems. For <b>sheep</b>.`,
 ask:['Drawing a curved sheep on wet clay is slow and messy. What will a tired scribe do?',['Press quick straight marks with a cut reed','Switch to a pencil','Stop writing'],'A cut reed leaves a triangle with a tail, like a small nail. That is why we call it cuneiform, "wedge-shaped", الخط المسماري.'],
 t:`After a few centuries the sheep no longer looks like a sheep. It is a pattern of wedges. Then comes the genius step: a sign can also stand for a <b>sound</b>. Now you can write any word, even a name. The <b>Akkadians</b> borrow the signs for their own, completely different language, and cuneiform travels across the Middle East for three thousand years.

Once you can write sheep, you can write laws, letters, prayers and stories. Then it dies, and for ages nobody on earth can read it, until scholars crack the code in the 19th century.`,
 keep:['Writing was born for accounting, about 3200 BCE.','Tokens → pictures → wedges → sounds.','Cuneiform = wedge-shaped, pressed with a reed in clay.']},

{s:`Look at the clock on your phone. Why does an hour have 60 minutes? Why not 100? Nobody ever asked you if you agreed.

Blame Ibbi's teachers. Mesopotamians counted in <b>sixties</b>, because 60 is wonderfully easy to share: you can divide it by 2, 3, 4, 5, 6, 10 and 12. So 60 seconds, 60 minutes, 360 degrees. Every time you are late, you are late in Babylonian.

They did not stop there. They watched the sky and gave us the <b>zodiac</b>. They used the rule of the right-angled triangle that you learned under the name of Pythagoras, around a thousand years <b>before</b> Pythagoras. They wrote law codes, built ziggurats and wrote myths, hymns and the first great epic.`,
 ask:['Your essay says "Greece is not the only cradle". Which fact hurts the myth most?',['Writing, law and the "Pythagoras" rule existed in Mesopotamia long before Greece','The Greeks liked the sea','Mesopotamia was hot'],'Dates win arguments. Give the thing, the place and the date.'],
 t:`Two honest remarks, because your reading makes them. Their science was mostly <b>long careful lists</b>, not general laws like later Greek science. And Mesopotamia was never one country like Egypt: many peoples, many languages, no fixed capital. What held it together was the <b>script</b> and the <b>gods</b>.

A scholar called Landsberger said in 1926: judge this world by its own ideas, not by ours. You know the name for that. <b>Cultural relativism</b>, Unit 1.`,
 keep:['Base 60, the zodiac, law codes, epics: all before Greece.','Many peoples, no single capital; united by script and gods.','Landsberger: judge it by its own concepts (cultural relativism).']},

{s:`It is night in Ibbi's city, and the river is rising. Nobody knows if the water will stop at the fields or come through the door. So people ask the only question that makes sense to them: <b>who is angry?</b>

In this world everything has a god. <b>Enlil</b>, the air, is king. <b>Enki</b> is wisdom. Later, in Babylon, <b>Marduk</b> takes the throne. There are more than a thousand. That is <b>polytheism</b>.

Each city belongs to one god, literally. The god owns it and lives in it, at the top of the <b>ziggurat</b>, a giant stepped tower of mud brick. People are the staff.`,
 ask:['The river is violent and the gods seem moody. What do you think happens after death here?',['Everyone goes to a dark, dusty place, good or bad','Good people go to a green garden','Everyone is reborn as an animal'],'A frightening land gave a pessimistic religion. Keep this: in Egypt you will meet the exact opposite.'],
 t:`There is also a story you know. People decide to build a tower up to the sky, to make a name for themselves. God mixes their languages, nobody understands anybody, and they scatter across the earth. That is the <b>Tower of Babel</b>, and it was probably inspired by the real ziggurat of Babylon. It is a story about human pride: what happens when people want to climb up to God's place.`,
 keep:['Polytheism; each city is the home of its god; ziggurat = his house.','Violent rivers → moody gods → a dark afterlife for everyone.','Babel: human pride against God.']},

{s:`Uruk has a problem, and the problem is the king. <b>Gilgamesh</b> is two-thirds god, stronger than everybody, and unbearable. His people beg the gods for help.

The gods' solution is brilliant: make him a <b>friend</b>. They shape a wild man from clay, <b>Enkidu</b>, who lives with the gazelles. He learns bread, clothes and the city, he becomes "civilized", and he walks into Uruk and blocks the king's way. They fight until the walls shake. Then they hug. Finally, somebody who can say no to him.

Together they go looking for fame. They kill the monster <b>Humbaba</b> in the cedar forest. The goddess <b>Ishtar</b> falls in love with Gilgamesh, and he answers by listing all her ex-lovers and how badly it ended for them. She sends the Bull of Heaven. They kill that too.

The gods have had enough. One of the two must die.`,
 ask:['Who dies, and what does it do to Gilgamesh?',['Enkidu, and Gilgamesh discovers he is afraid of death','Gilgamesh, and Enkidu becomes king','Ishtar, and the city celebrates'],'For the first time he meets an enemy he cannot hit.'],
 t:`The strongest man in the world runs away, looking for someone who knows how not to die. He finds <b>Utnapishtim</b>, the only man who survived the great <b>Flood</b>, in a boat, with birds sent out to look for land. Yes, it sounds like Noah. The peoples of this region shared stories.

Utnapishtim gives him a test: stay awake for a week. Gilgamesh falls asleep immediately. He gets one more chance, a plant that makes you young, and a <b>snake</b> steals it while he is washing.

So he goes home with empty hands, looks at the walls of his city, and understands. You will die. What you build and who you loved will stay.

That story is about four thousand years old. It could have been written last week.`,
 keep:['Tyrant → friend → adventures → Enkidu dies → search for immortality → he fails and accepts.','Themes: friendship, fear of death, human limits, wild nature vs civilization.','It is Utnapishtim who survives the Flood, not Gilgamesh.']},

{s:`Ibbi is walking to school. Who does he pass? At the top, kings, nobles and high priests. In the middle, scribes, merchants and good craftsmen. At the bottom, farmers, builders and labourers. If he finishes school, he becomes a scribe and jumps to the middle. This is why his father shouts about homework.

Now fast-forward, because kings come and go quickly here. First the land is many rival <b>city-states</b>: Ur, Uruk, Lagash, Kish. Around 2334 BCE <b>Sargon of Akkad</b> swallows them all: the first empire. Later comes Babylon, and a king with a problem. <b>Hammurabi</b> rules many peoples with many customs. So he writes one set of <b>282 laws</b> and puts it on a tall black stone.

You know the famous line: an eye for an eye.`,
 ask:['A nobleman breaks the tooth of a poor man in Babylon. What happens?',['He pays some silver','He loses his own tooth','He is put to death'],'"An eye for an eye" only worked between equals. Same stone, different price for different people.'],
 t:`Remember that, it is gold in an essay: written law protects people, because the judge can no longer invent rules, but this law still saw <b>classes</b>.

Then comes the strangest part. The whole world forgets Mesopotamia for almost <b>2,000 years</b>. Europe knows it only from the Bible and a few Greek travellers. In the 1840s the French and the British start digging and fill their museums with winged bulls. And they describe Assyria as cruel and savage, which was very convenient for empires that wanted to rule the region. You met that trick in Unit 2. Its name is <b>Orientalism</b>.`,
 keep:['Upper: kings, nobles, priests. Middle: scribes, merchants. Lower: farmers, labourers.','City-states → Sargon (first empire) → Hammurabi (282 laws, unequal by class).','Forgotten for 2,000 years, dug up by empires: link to Orientalism.']},

{s:`Let's spend one full day with Ibbi in <b>Sumer</b>, the oldest part of the south. The course book is full of these small details, and they are the ones that make an essay feel alive.

Breakfast: barley cake, goat's milk, maybe eggs. If he has a coin of silver (there are no coins, so he'd weigh it), the street in Ur sells <b>fried fish</b>. Yes, fast food. Tablets name fifty kinds of fish.

Then school, the <b>edubba</b>, "the tablet house". Only boys, mostly sons of scribes, and the discipline is hard. He copies hundreds of signs. A surviving text sounds exactly like every mother in history: <i>Why do you idle about? Go to school.</i> Girls don't go, although priestesses and rich girls have private teachers. And the first author in the world whose name we know is a woman: <b>Enheduanna</b>, a high priestess and daughter of Sargon.

At noon he passes the temple.`,
 ask:['In early Sumer, who runs the city?',['The priests, in the name of the god','An elected parliament','The richest merchant'],'First the priests. Then wars between cities made military leaders more useful, and kings took over.'],
 t:`The priest-king does everything: judge, general, canal inspector. Farmers bring a big part of the harvest to the temple.

On the way home Ibbi sees an <b>arch</b>, brick sewers under the street, a water clock, and merchants weighing silver in <b>shekels and minas</b>. All Sumerian.

One warning. Your book says the Sumerians were maybe "Indo-European". Don't write that. Nobody knows where they came from, and their language has no known family. Write: <b>of unknown origin</b>. In the end Sargon's Akkadians conquer them, and then copy their writing and their gods. That is culture: you can win the war and still become the student.`,
 keep:['School (edubba), fried fish, arches, sewers, water clocks, weights.','Priests ruled first, then war leaders became kings.','Sumerians: origin unknown. Conquered by Sargon, about 2334 BCE.']},

{s:`Think of this section as a series with four seasons. Same place, new main character each time.

<b>Season 1: Babylon.</b> A small village becomes a capital under <b>Hammurabi</b> (1792–1750 BCE). His letters survive, and they are wonderfully boring: clear the canal, punish that corrupt official, go easy on the poor farmers. And his laws: if a house falls and kills the owner's son, the <b>builder's son</b> dies. Builders were careful.

<b>Season 2: the Hittites.</b> They come from the north with a secret weapon.`,
 ask:['What was the Hittites\' secret?',['Iron','Gunpowder','Elephants'],'They were the first to use iron weapons widely, and they told nobody how. Surprisingly, their laws were gentler: often you paid for the damage instead of losing a hand.'],
 t:`They sack Babylon, then vanish around 1200 BCE.

<b>Season 3: Assyria.</b> The scary one. Iron, horses, chariots, battering rams, and whole peoples moved by force. They rule through <b>terror</b>. But their last great king, <b>Ashurbanipal</b>, is also a book lover with a library of thousands of tablets at Nineveh. Without him we would have lost much of Gilgamesh. In <b>612 BCE</b> all their enemies unite and burn Nineveh. An empire built on fear has no friends on the last day.

<b>Season 4: the Chaldeans.</b> Babylon is reborn under <b>Nebuchadnezzar II</b>: blue glazed bricks, the Ishtar Gate, and the Hanging Gardens, said to be a present for a wife who missed her green mountains. He also destroys Jerusalem in 587 BCE and takes its people to Babylon. In <b>539 BCE</b> Cyrus of Persia walks in, and the series ends.

Careful, your book has some wrong dates here. The red boxes below tell you what to write.`,
 keep:['Babylon: Hammurabi, 282 laws. Hittites: iron, gentler law.','Assyria: terror + a library; falls in 612 BCE.','Chaldeans: Nebuchadnezzar, Hanging Gardens; falls to Persia in 539 BCE.']},
],

egypt: [
{s:`Now take Ibbi's nightmare and turn it around.

You are <b>Merit</b>, a farmer's daughter in Egypt. (You are invented too. Sorry.) Almost everything around you is desert: about 97% of the country. If you walk an hour away from the river, you can die. And yet you are completely relaxed, because you have the <b>Nile</b>.

The Nile floods too. But it is the most polite flood in the world. It comes at the <b>same time every year</b>. Late June, it rises. All summer it covers the fields. By October it goes back, and by November it has left you a present: a thick layer of black mud, the best soil anywhere.`,
 ask:['Ibbi never knew when the flood would come. Merit can almost mark it on a calendar. How will that change her idea of the world?',['She will think the universe is ordered and fair','She will think the gods are crazy','She will stop believing in gods'],'This is the big idea of the unit: the land shapes what people believe.'],
 t:`Egyptians called their country <b>Kemet</b>, the Black Land, after that mud. The desert was <b>Deshret</b>, the Red Land, where you die.

Merit sees the same pattern everywhere. The river dies and comes back. The sun dies in the west every evening and is born in the east every morning. So surely the <b>king</b>, who is a god, dies and comes back as well. That one thought will cost Egypt millions of tons of stone.

And nobody disturbs her. Desert on both sides, the sea in the north, rapids on the Nile in the south. Mesopotamia was a house with no door. Egypt was a fortress.`,
 keep:['The Nile floods gently, at the same time every year.','River, sun, king: all die and are reborn.','Natural walls + regular flood = one stable country that trusts the universe.']},

{s:`First Egypt is not one country. It is a line of small districts along the river, called <b>nomes</b>. Slowly they group into two kingdoms.

Here is the trap that catches every student. <b>Upper Egypt is in the south. Lower Egypt is in the north.</b> It looks upside down on the map.`,
 ask:['Why is the south called "Upper"?',['The Nile flows from south to north, so the south is upstream','An old mapmaker made a mistake','The south is richer'],'Forget the paper map and think like the water: up is where the river comes from.'],
 t:`Around <b>3100 BCE</b> a king from the south, <b>Narmer</b>, marches north, wins a great battle and puts the two lands together for the first time. He is the first <b>pharaoh</b>, and he puts his capital at Memphis, right where the two halves meet.

But how do you tell everyone, in a country where almost nobody can read? With a hat. The south had a <b>white</b> crown, the north a <b>red</b> one. From now on the pharaoh wears <b>both, one on top of the other</b>, and is called Lord of the Two Lands. There is a carved stone, the <b>Narmer Palette</b>, that shows him with the white crown on one side and the red on the other. It is basically his victory poster.`,
 keep:['Upper = south, Lower = north, because of the direction of the Nile.','Narmer unites them about 3100 BCE: first pharaoh, capital Memphis.','Double crown: white (south) + red (north).']},

{s:`King <b>Djoser</b> is thinking about his grave. Until now kings were buried under a flat mud-brick box called a <b>mastaba</b>. Not very impressive for a god.

His minister <b>Imhotep</b> has an idea. He builds a mastaba in stone. Then a smaller one on top. Then another, and another, until it looks like a staircase to the sky. It is the <b>Step Pyramid</b>, the first pyramid ever. A few generations later the sides are smooth and you get <b>Giza</b>.

This is the <b>Old Kingdom</b> (2686–2181 BCE), the age of pyramids. The king's body must be safe so his spirit can join the gods.

Now be honest. When you picture the workers, you see slaves and whips, because of films.`,
 ask:['Who really built the pyramids?',['Egyptian farmers during the flood months, when their fields were under water','Foreign slaves','Aliens, obviously'],'It was a kind of tax: each household sent a worker. The teams even gave themselves names, like "the king\'s favourites". They were proud of it.'],
 t:`Think how clever that is. For months the fields are under water and everybody is free. The state feeds them and gives them one enormous project.

But a pyramid eats money. Meanwhile the nobles grow rich and start behaving like little kings. Little by little the pharaoh loses control, the country breaks back into its nomes, and the Old Kingdom collapses. The chaos after it is called the <b>First Intermediate Period</b>. "Intermediate" is what historians say when everything is on fire.`,
 keep:['Mastaba → Imhotep\'s Step Pyramid for Djoser → Giza.','Builders: farmers in the flood season, as a form of tax. Not slaves.','Collapse: nobles too strong, money spent.']},

{s:`A strong man from the south, <b>Mentuhotep II</b>, puts Egypt back together, and the <b>Middle Kingdom</b> begins (about 2000–1700 BCE). Life is good. Egypt takes gold from <b>Nubia</b>, in today's Sudan, and welcomes immigrants.

But listen to a pharaoh writing to his son. His advice is: <b>trust nobody</b>, not even in your own palace. The nobles are still dangerous. Even the pyramids tell you the truth. They look the same from outside, but inside they are cheap mud brick under a thin stone skin. Beautiful on the surface, weak in the middle, just like the kingdom.

For generations people from <b>Canaan</b> have been moving into the north. They live there, work there, marry there. Then around 1650 BCE some of them take power. Egyptians call them the <b>Hyksos</b>, "rulers of foreign lands".`,
 ask:['Egypt is bigger and richer. How do the Hyksos win?',['Horse-drawn war chariots and better metal weapons','They poison the Nile','They have more soldiers'],'Egyptians had never seen a chariot. Imagine a man on foot meeting a tank.'],
 t:`The Hyksos rule the north, and they become very Egyptian: hieroglyphs, local gods, everything. In the south, at <b>Thebes</b>, Egyptian princes are watching and learning. They build their own chariots, and around 1550 BCE they throw the Hyksos out.

But something has broken. For two thousand years Egypt felt untouchable. Now it knows that the door can open.`,
 keep:['Middle Kingdom: stable, gold from Nubia, but the king fears his nobles.','Hyksos (about 1650 BCE): from Canaan, win with chariots and metal.','Egypt copies the chariot and expels them.']},

{s:`Egypt wakes up from the Hyksos shock with one idea: <b>never again</b>. If enemies can come in, then the border must be pushed very far away. So the <b>New Kingdom</b> (1550–1077 BCE) becomes an empire: Canaan, Syria, Nubia, all the way to the Euphrates. It is the richest Egypt ever was.

Four people to meet. <b>Hatshepsut</b>, a woman who rules as pharaoh for about 22 years and prefers trade to war. <b>Akhenaten</b>, who tells everyone to worship only the sun disc, the Aten. When he dies, they put the old gods back so fast it is embarrassing. <b>Rameses II</b>, who builds everywhere and fights the Hittites at <b>Kadesh</b> (1274 BCE). And a boy we will come back to.

Now a practical problem. Every old pyramid has been robbed.`,
 ask:['You are a pharaoh. Your body must stay safe for ever. What was the mistake with pyramids?',['They are giant signs saying "gold inside"','They were too small','They were in the wrong country'],'Marking your treasure with the biggest building on earth was, as the lecture says, "not the best idea".'],
 t:`So they hide. Tombs are cut deep in a dry, empty valley, and the workers live in a closed village so that nobody talks. This is the <b>Valley of the Kings</b>.

It fails anyway. The thieves find every tomb except one, a tiny one, four small rooms, for a boy king who died too early to matter. In <b>1922</b> Howard Carter opens it and sees gold everywhere. The boy is <b>Tutankhamun</b>. He is the most famous pharaoh in the world because he was <b>not important enough to rob</b>.`,
 keep:['New Kingdom = empire, because of the Hyksos trauma.','Hatshepsut (trade), Akhenaten (one sun god), Rameses II (Kadesh, 1274 BCE).','Hidden tombs in the Valley of the Kings; Tutankhamun found in 1922.']},

{s:`Merit's brother wants to know his chances in life, so let's climb the Egyptian ladder with him.

At the very top is the <b>pharaoh</b>: king, high priest and god in one person. When one man is all three, the system is called a <b>theocratic monarchy</b>. Under him is the <b>vizier</b>, who does the real work: taxes, building, records. Then <b>priests</b>, <b>nobles</b>, <b>scribes</b>, <b>soldiers</b>, <b>craftsmen</b>, <b>farmers</b>, and at the bottom <b>slaves</b>.

He is a farmer's son. His father says: there is one way up.`,
 ask:['Which job lets a clever poor boy escape the fields?',['Scribe','Vizier','Pharaoh'],'If you can read and write, the state needs you. Scribes did no heavy work and paid no taxes. Homework, again.'],
 t:`Merit herself is luckier than almost any other woman in the ancient world. She can <b>own land, inherit, sign a contract, divorce and go to court</b>. A woman in Athens could only dream of this. Keep that comparison, you will need it in Unit 10.`,
 keep:['Pharaoh = king + high priest + god (theocratic monarchy).','Order: pharaoh, vizier, priests, nobles, scribes, soldiers, craftsmen, farmers, slaves.','Egyptian women had real legal rights.']},

{s:`Tonight Merit's grandmother tells the story everybody in Egypt knows.

<b>Osiris</b> was a good king. His brother <b>Set</b> was jealous, so he locked him in a box and threw him in the Nile. His wife <b>Isis</b> searched the world and found him. Set stole the body again, cut it into <b>14 pieces</b> and scattered them across Egypt. Isis did not give up. She found 13, put him back together with magic and bandages, and he became king of the dead. He was the first mummy.

"You see," says grandmother, "he died and he came back. Like the river. Like the sun. Like us, if we deserve it."

<b>If we deserve it.</b> After death you stand before Osiris, next to a big pair of scales. They put your <b>heart</b> on one side.`,
 ask:['What do they put on the other side?',['A feather','A bar of gold','A stone'],'The Feather of Truth. If your heart is heavy with bad actions, a monster eats it and you simply stop existing. No hell. Just nothing.'],
 t:`If it is light, you swear before 42 gods that you did no wrong, and you walk into a green country where the harvest is always good. For Merit, paradise is basically Egypt without taxes.

The idea behind the feather has a name: <b>Ma'at</b>. Truth, justice, order, balance. The whole universe runs on it, and the pharaoh's first duty is to protect it. This is your best example for the question on <b>social norms in an ancient culture</b>: the value is Ma'at, the norm is to live honestly, and the sanction is the scale.`,
 keep:['Osiris killed by Set, restored by Isis: death, then rebirth.','The heart is weighed against the Feather of Truth.','Ma\'at = truth, justice, order. Value → norm → sanction.']},

{s:`If you are eating, stop for one minute.

When you die, a part of you called the <b>ka</b> stays near your body and needs it as a home. If the body rots, the ka is homeless, and eternity is over. So the body must last for ever. Here is how they did it, in about <b>70 days</b>.

They pull the brain out through the nose with a hook. They take out the organs. They cover the body in a special <b>salt</b> that drinks all the water. Then they wrap it in bandages, head to toe.

But one organ stays inside.`,
 ask:['Which organ do they leave, and why?',['The heart, because it will be weighed','The brain, because it thinks','The stomach, because of the food offerings'],'You just met the scales. Without your heart you cannot be judged. The brain they threw away; they had no idea what it was for.'],
 t:`Then you pack for the trip: food, water, weapons, even a <b>boat</b>. And they carve your <b>name</b> on the tomb, because as long as somebody can say your name, you exist.

Think about that: thousands of years later you are reading about them. It worked.`,
 keep:['The ka needs the body, so the body is preserved: about 70 days.','Out: brain and organs. In: the heart.','Name on the tomb = survival.']},

{s:`Merit's family lives by one question: <b>when does the water come?</b> A priest who can answer it looks like a magician.

Some of them watch the sky for years and notice something. One summer morning the brightest star, <b>Sirius</b>, appears just before sunrise. And soon after, every time, the Nile rises.

So they call that day "day one" and start counting.`,
 ask:['They make 12 months of 30 days. What is wrong with that?',['It gives 360 days, five too few','It gives too many days','Nothing'],'So they add five days of party at the end of the year, for the birthdays of gods. 365. The best solution to a maths problem in history.'],
 t:`Three seasons: flood, growing, harvest. Look at your own calendar, it is a grandchild of this one.

They also write, but not like Ibbi. He pushes a reed into clay. Merit's scribe uses <b>ink on papyrus</b>, a paper made from river plants, and carves beautiful <b>hieroglyphs</b>, "sacred carvings", on monuments. Priests said that writing was a gift from the gods. Very useful, if you are one of the few people who can read.`,
 keep:['Sirius rises before the sun → the flood is coming → New Year.','12 × 30 + 5 feast days at the end of the year = 365.','Papyrus and ink; hieroglyphs on monuments.']},

{s:`Put Ibbi and Merit at the same table and ask them how the world works.

<b>Ibbi:</b> "The river tried to kill us last year. Any day, an army can come over the plain. The gods do what they want. When we die, we eat dust."

<b>Merit:</b> "Our river is on time. Nobody can cross the desert. The gods love justice. When we die, if we were good, there is a garden."

Same period. Both live on a river, dig canals, have priests who write, worship many gods and obey kings.`,
 ask:['So why are their beliefs opposite?',['Their land treated them differently','One of them is lying','Egyptians were more intelligent'],'That is the lecture\'s big argument: geography shapes religion. And never choose the third answer, that is ethnocentrism.'],
 t:`This is a ready essay: <b>compare Egypt and Mesopotamia</b>. Start with what they share, then river, protection, politics, gods, afterlife.

Then add the sentence that makes you look smart: <i>geography explains a lot, but not everything.</i> Politics and contact mattered as well. The Hyksos changed Egypt more than any flood did.`,
 keep:['Shared: river, irrigation, surplus, priest-scribes, many gods.','Different: calm vs violent river, fortress vs open plain, hope vs fear.','Limit: politics and contact also count.']},

{s:`Last walk through Egypt, with the course book as a guide. It is full of small things you can drop into an essay.

We start in a poor house: bread, onions, beer. Farmers pay a big part of the harvest in tax and owe the king work. They lift water with a <b>shaduf</b>, a bucket on a long pole. In some villages people still use it. In a rich house there is fine linen, perfume, make-up for men <b>and</b> women, and a wig.

We look at the monuments. The <b>Great Pyramid</b> of Khufu: about 2.3 million blocks. <b>Karnak</b>, a temple that kings kept extending for 2,000 years. The <b>Sphinx</b>: a lion with a king's face. <b>Abu Simbel</b>: four giant statues of Rameses II, by Rameses II, to celebrate Rameses II.

The walls are covered in writing. And after Egypt fell, for about fourteen centuries, <b>nobody alive could read it</b>.`,
 ask:['How did people finally learn to read hieroglyphs?',['A stone with the same text in Egyptian and in Greek','An old Egyptian taught them','A computer did it'],'The Rosetta Stone, found in 1799 by Napoleon\'s soldiers. Scholars knew Greek, so they could compare.'],
 t:`In <b>1822</b> Jean-François <b>Champollion</b> cracks it, and three thousand years of voices come back at once: prayers, love songs, tax complaints, and the advice of old <b>Ptahhotep</b>, who tells you not to be proud of what you know and to listen to the ignorant as well as the wise.

Floods had a useful side effect too. Every year they wiped out the borders between fields, so people had to measure the land again and again. That is how they became so good at <b>geometry</b>.

The book's dates are sometimes wrong. Use the lecture's dates; the boxes below show which ones.`,
 keep:['Shaduf, linen, beer, wigs, taxes: daily life.','Rosetta Stone (1799) + Champollion (1822) = hieroglyphs decoded.','Floods erased borders → land measuring → geometry.']},
],
});
