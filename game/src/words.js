// Wordlink dictionary: the words the game accepts, plus letter values and the tile bag.
// All words are plain common English, 3 to 8 letters, no proper names.
export const WORDS = new Set((
  // ---- 3 letters ----
  'act add age ago aid air ale all and ant any ape apt arc are arm art ash ask ate ' +
  'bad bag ban bar bat bay bed bee beg bet bid big bin bit bow box boy bud bug bus but buy ' +
  'cab can cap car cat cod cog cow cry cup cut ' +
  'dad dam day den dew did die dig dim dip dog dot dry dub due dug ' +
  'ear eat eel egg ego elf elm end era eve eye ' +
  'fan far fat fee few fig fin fir fit fix flu fly fog for fox fun fur ' +
  'gag gap gas gel gem get gig gin got gum gun gut guy gym ' +
  'ham has hat hay hen her hey hid him hip his hit hog hop hot how hub hue hug hut ' +
  'ice ill ink inn ion ' +
  'jam jar jaw jet job jog joy jug jut ' +
  'keg ken key kid kin kit ' +
  'lab lad lag lam lap law lay leg let lid lie lip lit log lot low ' +
  'mad man map mat may men met mix mom mud mug ' +
  'nap net new nil nod nor not now nut ' +
  'oak oar oat odd off oil old one opt orb ore our out owl own ' +
  'pad pal pan par pat paw pay pea pen per pet pie pig pin pit pod pop pot pro pry pub put ' +
  'rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut ' +
  'sad sag sap saw say sea see set sew she shy sin sip sir sit six ski sky sob sod son sop sow soy spa spy sty sub sum sun ' +
  'tab tag tan tap tar tea ten the tie tin tip toe ton top tow toy try tub tug two ' +
  'use ' +
  'van vat vet via vow ' +
  'war was wax way web wet who why win wit wok won ' +
  'yak yam yap yaw yen yes yet you ' +
  'zip zoo'
).split(' '));

// Scrabble-style letter values: rare letters pay the most.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

// How many of each letter go into the draw bag (Scrabble-style counts).
export const BAG_COUNTS = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1, L: 4, M: 2,
  N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2, W: 2, X: 1, Y: 2, Z: 1,
};

export function buildBag() {
  const bag = [];
  for (const [letter, count] of Object.entries(BAG_COUNTS)) {
    for (let i = 0; i < count; i += 1) bag.push(letter);
  }
  return bag;
}

export function isWord(text) {
  return text.length >= 3 && WORDS.has(text.toLowerCase());
}

// ---- 4 letters ----
for (const w of (
  'able acid acre aged aide airy also alto amen amid ammo angle angry ankle anon ante anti apex apple arch area arena army aroma arrow arts ' +
  'baby back bake bald ball band bank bare bark barn base bash bath beam bean bear beard beast beat beef beer bell belt bench bend berry best bill bird birth bite bitter black blade blame blank blast blend bless blind block blood blow blue board boat body boil bold bolt bomb bond bone bonus book boost boot bore born borrow boss both bottle bottom bowl box boy brain branch brave bread break breath breed brick bride bridge brief bright bring broad broke bronze brook broom brown brush bubble bucket budget build bullet bunch burden burn burst bury bush busy butter button ' +
  'cage cake calm camp canal cancel candle candy cape card care career carpet carry cart case cash cast catch cause cave ceiling cell cent center century certain chain chair chalk chance change chaos chapter charge chart chase cheap check cheese chef chest chicken chief child chip choice choose church circle city civil claim class clean clear clerk clever click client cliff climb clock close cloth cloud club coach coal coast coat code coffee coin cold collect college color column combat come comfort comic command comment common company compare complete computer concert condition conduct confirm connect consider consist contact contain content contest control cook cool copy core corn correct cost cotton couch could count county couple course court cousin cover crack craft crash crazy cream create credit crew crime crisis crisp critic crop cross crowd crucial cruel cry cup cure curious current curtain curve custom cut cycle ' +
  'daily damage dance danger dare dark data date dawn dead deal dear death debate debt decade decide deep deer defeat defend define degree delay deliver demand dense deny depart depend deposit depth deputy derive describe desert design desk despite detail detect develop device devil dial diamond diary diet differ digital dine dinner direct dirt dirty disagree disappear disaster discipline discount discover discuss disease dish dismiss display distance distinct dive divide doctor doll domain door dose double doubt down dozen draft drag drama draw dream dress drift drill drink drive drop drum dry duck due dull dump dust duty'
).split(' ')) WORDS.add(w);

// ---- 5 letters ----
for (const w of (
  'about above abuse actor acute adapt admit adopt adult after again agent agree ahead alarm album alert alike alive allow alone along aloud alpha altar alter amaze amber amend among ample amuse anchor ancient anger animal answer apart apply apron argue arise armor around aside asset atlas atom attic audio audit avoid awake award aware awful ' +
  'bacon badge badly baker balance ball band bank bare bark base basic basin basis basket bath battle beach beam bean bear beast beat beauty beef beer before began begin behave behind being belief bell belong below bench bend benefit berry beside best better beyond bias bill bird birth bite bitter black blade blame blank blast blend bless blind block blood blow blue board boat body boil bold bolt bomb bond bone bonus book boost boot border born borrow boss both bottle bottom bought bowl brain branch brave bread break breath breed breeze brick bride bridge brief bright bring broad broke bronze brook broom brother brown brush bubble bucket budget build bullet bunch burden burn burst bury bush busy butter button ' +
  'cable cable cage cake calm camera camp canal cancel cancer candle candy cape card care career careful carpet carry cart case cash cast catch cause cave ceiling celebrate cell cent center central century certain chain chair chalk chance change chaos chapter charge charity chart chase cheap check cheese chef chemical chest chicken chief child chip choice choose church circle city civil claim class clean clear clerk clever click client cliff climb clock close cloth cloud club coach coal coast coat code coffee coin cold collect college color column combat come comfort comic command comment common company compare complete computer concert condition conduct confident confirm congress connect consider consist constant contact contain content contest context control cook cool copy core corn correct cost cotton couch could count county couple course court cousin cover crack craft crash crazy cream create credit crew crime crisis crisp critic crop cross crowd crucial cruel cry cultural cup cure curious current curtain curve custom cut cycle'
).split(' ')) WORDS.add(w);

// ---- 6 to 8 letters: the long-word payoffs ----
for (const w of (
  'eager early earth ease easily east easy echo edge edit educate effect effort eight either elbow elder elect element elephant elite else email emerge emotion employ empty enemy energy engage engine enjoy enough enter entire entry equal error escape especially essay essential establish estate even evening event every evidence evil exact exam example exceed except exchange excite excuse exercise exhaust exhibit exist exit expect expense expert explain explore export expose express extend extra ' +
  'face fact factor fail fair faith fall false fame family famous fancy farm fashion fast fate father fault favor fear feather feature feed feel fellow female fence fiber fiction field fierce fight figure file fill film final finance find fine finger finish fire firm first fish flag flame flash flat flavor flee fleet flesh flight float flood floor flour flow focus fold folk follow fond food fool foot force forest forget form formal format former forth fortune forward found frame free freeze frequent fresh friend frog from front frost fruit fuel full fund funny furniture future ' +
  'gain game garden gate gather gear gender gene general generous genius gentle gift girl give glad glass global glory glove glow goal goat gold golf good govern grab grade grain grand grant grape graph grasp grass grateful gray great green greet grief grin grip grocery ground group grow growth guard guess guest guide guilty guitar ' +
  'habit hair half hall hand handle hang happen happy hard harm hate have hazard head health hear heart heat heaven heavy heel height hello help here hero hidden high hill hint hire history hobby hold hole holiday hollow holy home honest honor hook hope horizon horn horse hospital host hotel hour house huge human humor hunt hurry hurt husband ' +
  'idea ideal identify ignore image imagine impact imply import impose impress improve incident include income increase indeed index indicate indoor industry infant influence inform ingredient initial injury inner innocent input inquiry insect inside insight insist inspire install instance instead instrument insurance intellectual intend intense intent interact interest internal international internet interpret interrupt interview introduce invent invest invite involve iron island issue item itself ' +
  'jacket jam january jar jaw jazz jeans jet jewel job join joke journal journey joy judge juice jump jungle junior junk just ' +
  'keen keep key kick kid kill kind king kiss kit kitchen knee knife knight knock knot know known ' +
  'label labor lack ladder lady lake lamp land lane language lap large largely laser last late laugh launch law lawn lawsuit layer lazy lead leaf league lean learn least leather leave lecture left leg legal legend leisure lemon lend length lens less lesson let level liar liberal liberty library license lid life lift light like likely limb limit line link lion lip liquid list listen little live load loan local locate lock log logic lonely long look loose lose loss lost lot loud love lover low luck lunch lung luxury ' +
  'machine madam magic mail main major make male mall man manage manner many map march margin mark market marriage married marry mask mass master match mate math matter may mayor meal mean measure meat media medical meet melt member memory mental mention menu mercy mere merit mess metal meter method middle might mild mile milk mill mind mine minor minute mirror miss mission mistake mix mode model modern modest mom moment money monitor month mood moon moral more morning most mother motion motor mount mountain mouse mouth move movie much mud muscle museum music must mutual myself ' +
  'nail name narrow nation native natural nature near neat necessary neck need negative neglect neighbor neither nerve nest net network neutral never new news next nice night nine no noble nod noise none noon nor normal north nose note nothing notice notion novel now nuclear number nurse nut ' +
  'object obtain obvious occasion occupy ocean odd off offer officer often oil old olympic on once one only onto open operate opinion oppose option orange orbit order ordinary organ origin other ought our out outcome outer outfit outline output outside oven over owe own owner ' +
  'pace pack page pain paint pair palace pale pan panel panic paper parent park part party pass past path patient pattern pay peace peak peanut peer pen pencil people pepper per perfect perform perhaps period permanent permit person pet phase phone photo phrase pick picture piece pig pile pilot pin pink pipe pitch place plain plan plane planet plant plastic plate play player pleasant please plenty plot plug plus pocket poem poet point police policy political poll pond pool poor pop popular port pose position positive possess possible post pot potato pound pour powder power practical praise pray precise predict prefer prepare present president press pretty prevent price pride priest prime prince print prior prison private prize probably problem proceed process produce product profession professor profile profit program project promise prompt proof proper property propose protect proud prove provide public pull pulse pump punch pupil purchase pure purpose push put ' +
  'quality quarter queen question quick quiet quit quite quote ' +
  'race radio rail rain raise range rank rapid rare rate rather raw reach react read ready real reason recall receive recent recipe record recover red reduce refer reflect reform refuse regard region regret regular relate release relief remain remark remember remind remote remove rent repair repeat replace reply report represent republic request require rescue research reserve resist resolve resort resource respect respond rest result return reveal revenue review reward rice rich ride right ring rise risk river road rock rocket role roll roof room root rope rough round route row royal rub rude rug rule run rural rush ' +
  'sad safe sail salad salary sale salt same sample sand save say scale scan scare scene scheme school science scope score scout scrap screen sea search season seat second secret section sector secure see seed seek seem segment seize select self sell send senior sense sentence separate series serious serve service session set settle seven several severe shade shake shall shame shape share sharp she sheep sheet shelf shell shift shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show shower shut shy sick side sigh sight sign signal silent silk silver similar simple since sing single sink sir sister sit site situation six size ski skill skin skirt sky slave sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth snake snow so soap soccer social society sock soda soft soil solar soldier solid solution solve some son song soon sorry sort soul sound soup source south space spare speak special species specific speech speed spell spend sphere spill spin spirit split spoke sponsor spoon sport spot spray spread spring square squeeze stable stadium staff stage stair stand star start state station stay steady steak steal steam steel steep stem step stick still sting stir stock stomach stone stop store storm story stove straight strange strategy straw stream street stress stretch strict strike string strip stroke strong structure struggle student studio study stuff stupid style subject submit success such sudden suffer sugar suggest suit summer sun super supply support suppose sure surface surprise surround survey survive suspect swear sweep sweet swim swing switch symbol symptom system ' +
  'table tackle tail take tale talent talk tall tank tap tape target task taste tax tea teach team tear technical tell tend tennis tent term test text than thank that the their them theme then theory there these they thick thin thing think third this those though thought thousand threat three throat through throw thumb thus ticket tide tie tight time tin tip tire title to today toe together toilet tomato tone tongue tonight too tool tooth top topic total touch tough tour toward tower town toy trace track trade train travel treat tree trend trial tribe trick trip troop truck true truly trunk trust truth try tube tune tunnel turn twelve twenty twice twin type typical ' +
  'ugly ultimate unable uncle under union unique unit united universe university unknown unless until up upon upper upset urban urge us use used useful user usual ' +
  'valley value van various vary vast vegetable vehicle vendor venture verb very vessel veteran via victim victory view village vine vintage violence virtual virus visible vision visit visual vital voice volume vote voyage ' +
  'wage wait wake walk wall want war warm warn wash waste watch water wave way weak wealth weapon wear weather web wedding week weird welcome well west wet what wheel when where which while whisper white who whole whom whose why wide wife wild will win wind window wine wing winner winter wipe wire wisdom wise wish with within without witness wolf woman wonder wood wool word work world worry worth would wound wrap wrist write wrong yard year yellow yes yet yield you young your youth zone zoo'
).split(' ')) WORDS.add(w);
