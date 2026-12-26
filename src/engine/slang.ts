import { LanguageId } from '../types';

/**
 * Lab → Slang reference content (browse-only).
 * Deliberately kept out of lessons, Review/SRS, Words Mastered, Word Intercept, Passport and Study Flow.
 *
 * Compact row format (pipe-separated):
 *   term | pinyin (zh only, tone marks) | literal | meaning | intensity | dialects | example | example pinyin (zh only) | example English | when (not) to use | warning (optional)
 * dialects: space-separated dialect ids, or "all".
 */

export type SlangIntensity = 'mild' | 'moderate' | 'strong' | 'very-strong';
export type SlangSection = 'everyday' | 'mature';

export interface SlangEntry {
  id: string;
  section: SlangSection;
  term: string;
  pinyin?: string;
  literal: string;
  meaning: string;
  intensity: SlangIntensity;
  dialects: string[] | 'all';
  example: string;
  examplePinyin?: string;
  exampleEn: string;
  usage: string;
  warning?: string;
}

export const INTENSITY_LABEL: Record<SlangIntensity, string> = {
  mild: 'Mild',
  moderate: 'Moderate',
  strong: 'Strong',
  'very-strong': 'Very strong'
};

export const DIALECT_TAG: Record<string, string> = {
  'es-419': 'LatAm',
  'es-ES': 'Spain',
  'pt-BR': 'Brazil',
  'pt-PT': 'Portugal',
  'de-DE': 'Germany',
  'fr-FR': 'France',
  'fr-CA': 'Québec',
  'zh-CN': 'Mainland'
};

type Raw = Record<SlangSection, string>;

const ES: Raw = {
  everyday: `
güey (wey)|ox (buey)|dude, bro; also "idiot" depending on tone|mild|es-419|¿Qué onda, güey? ¿Vamos al cine?|What's up, dude? Want to go to the movies?|Everywhere among young Mexicans, even spelled "wey" in texts. Avoid with elders, bosses or strangers.
chido|cool, nice|cool, great|mild|es-419|¡Qué chido está tu carro!|Your car is so cool!|Casual and friendly. Very Mexican; understood across Latin America.
padre|father|cool, awesome (Mexico)|mild|es-419|La fiesta estuvo muy padre.|The party was really awesome.|Only the slang sense is Mexican. With family or in church, "padre" just means father or priest.
¿Qué onda?|What wave?|What's up? How's it going?|mild|es-419|¡Hola! ¿Qué onda? ¿Todo bien?|Hi! What's up? All good?|Informal greeting between friends.
órale|come on / wow / OK|expresses surprise, agreement or encouragement|mild|es-419|¿Ya terminaste? —¡Órale, qué rápido!|You finished already? —Wow, that was fast!|Very Mexican. Tone decides whether it means "wow", "OK" or "hurry up".
ándale|walk (imperative)|come on, hurry up; OK, sure|mild|es-419|¡Ándale, que llegamos tarde!|Come on, we're going to be late!|Friendly and common; fine with most people.
neta|truth|really? / for real; the truth|mild|es-419|¿Neta te vas a mudar a Canadá?|Are you really moving to Canada?|Casual. "La neta" = the truth.
no manches|don't stain|no way! / you're kidding! / come on!|mild|es-419|¿Perdiste las llaves otra vez? ¡No manches!|You lost your keys again? No way!|Clean, family-safe version of the vulgar "no mames".
híjole|oh boy|wow, yikes, oh no|mild|es-419|Híjole, se me olvidó tu cumpleaños.|Oh no, I forgot your birthday.|Mild and safe; expresses surprise or dismay.
chale|ugh, darn|disappointment or annoyance: "aw, man"|mild|es-419|Chale, se canceló el concierto.|Aw man, the concert got canceled.|Casual Mexican; harmless.
ahorita|little now|right now, in a moment, or later — depends on context|mild|es-419|Ahorita te llamo.|I'll call you in a bit.|Don't assume it means "immediately"; in Mexico it often means "soon" or even "not now".
lana|wool|money|mild|es-419|No traigo lana, ¿puedes pagar tú?|I don't have any money, can you pay?|Informal. Also common: "feria", "varo".
chamba|job, work|job, work|mild|es-419|Encontré chamba en un restaurante.|I found a job at a restaurant.|Informal but widely used in Mexico and Central America.
cuate|twin|buddy, pal|mild|es-419|Voy al partido con mis cuates.|I'm going to the game with my buddies.|Friendly Mexican term for a close friend.
fresa|strawberry|preppy, posh, snobby|mild|es-419|Ese café es muy fresa, todo cuesta cien pesos.|That café is so posh, everything costs a hundred pesos.|Teasing, usually light. Can be mildly mocking.
chavo / chava|kid, young person|guy / girl, kid|mild|es-419|Ese chavo es mi primo.|That guy is my cousin.|Informal and neutral.
platicar|to chat|to chat, talk (Mexico & Central America)|mild|es-419|Vamos a platicar un rato.|Let's chat for a while.|Everyday in Mexico; in Spain people say "charlar".
sale|it comes out|OK, deal, sounds good|mild|es-419|¿Nos vemos a las ocho? —Sale.|See you at eight? —OK.|Casual agreement.
chévere|cool, great|cool, great, nice|mild|es-419|¡Qué chévere tu idea!|What a great idea!|Very common in the Caribbean, Venezuela, Colombia, Ecuador and Peru.
bacano / bacán|cool|cool, great|mild|es-419|Esa canción está bacana.|That song is cool.|Colombia ("bacano"); Chile and Peru ("bacán").
parce / parcero|partner|buddy, friend (Colombia)|mild|es-419|¿Qué más, parce?|What's up, buddy?|Colombian. Friendly among peers.
pana|buddy|buddy, friend|mild|es-419|Mi pana me ayudó con la mudanza.|My buddy helped me with the move.|Venezuela, Caribbean, Ecuador. Friendly.
plata|silver|money|mild|es-419|No tengo plata para el taxi.|I don't have money for the taxi.|Normal everyday word for money in most of South America.
laburo|work (from Italian lavoro)|job, work|mild|es-419|Salgo del laburo a las seis.|I get off work at six.|Argentina and Uruguay. Informal but neutral.
pibe / piba|kid, boy / girl|kid, guy / girl|mild|es-419|Los pibes están jugando en la plaza.|The kids are playing in the square.|Argentina and Uruguay.
che|hey|hey; filler like "man"|mild|es-419|Che, ¿me pasás la sal?|Hey, can you pass me the salt?|Argentina, Uruguay, Paraguay. Friendly.
tío / tía|uncle / aunt|guy / girl; dude (Spain)|mild|es-ES|Tío, ¿vienes a la fiesta?|Dude, are you coming to the party?|Spain. Used constantly among friends. In Latin America it usually just means uncle/aunt.
molar|to like, to be cool|to be cool; to like something|mild|es-ES|Me mola mucho tu chaqueta.|I really like your jacket.|Spain. Works like "gustar": "me mola".
guay|cool|cool, great|mild|es-ES|¡Qué guay! ¿Vamos a la playa?|Cool! Shall we go to the beach?|Spain. Friendly and harmless.
vale|it is worth|OK, alright|mild|es-ES|¿Quedamos a las cinco? —Vale.|Shall we meet at five? —OK.|Spain's all-purpose "OK". Understood but less used in Latin America.
currar|to work|to work|mild|es-ES|Hoy me toca currar hasta tarde.|Today I have to work late.|Spain. "El curro" = the job.
pasta|pasta, dough|money|mild|es-ES|No tengo pasta para salir este finde.|I don't have money to go out this weekend.|Spain. Informal.
chaval / chavala|kid, young person|kid, guy / girl|mild|es-ES|Ese chaval juega muy bien al fútbol.|That kid plays soccer really well.|Spain. Neutral and informal.
flipar|to flip|to be amazed, blown away|mild|es-ES|Flipé con la película, es increíble.|I was blown away by the movie, it's incredible.|Spain. "Estás flipando" = you're crazy / no way.
mogollón|a lot|a lot, loads|mild|es-ES|Había mogollón de gente en el concierto.|There were loads of people at the concert.|Spain. Informal.
cutre|shabby, tacky|cheap-looking, shabby, lame|mild|es-ES|El hotel era un poco cutre.|The hotel was a bit shabby.|Spain. Mildly negative.
guiri|foreign tourist|foreign tourist (often British or Northern European)|mild|es-ES|En verano la playa se llena de guiris.|In summer the beach fills up with foreign tourists.|Spain. Teasing, usually not hostile, but don't say it to a tourist's face.
majo / maja|nice|nice, lovely (person)|mild|es-ES|Tu hermana es muy maja.|Your sister is really nice.|Spain. Warm compliment.
colega|colleague|buddy, mate|mild|es-ES|Voy con mis colegas al partido.|I'm going to the game with my buddies.|Spain. Among friends; "compañero" is more neutral.
curro|job|job, work|mild|es-ES|Tengo un curro nuevo.|I have a new job.|Spain. Informal.
birra|beer|beer|mild|es-ES|¿Tomamos una birra?|Shall we have a beer?|Spain. Casual.
¡Qué pasada!|What a passing!|Amazing! / Incredible!|mild|es-ES|¡Qué pasada de concierto!|What an amazing concert!|Spain. Positive surprise.
la peña|the rock|people, the gang|mild|es-ES|Vino mucha peña a la fiesta.|Lots of people came to the party.|Spain. Informal.
liarla|to tie it up|to mess up; to cause a scene|mild|es-ES|La lié en el examen.|I messed up on the exam.|Spain. Informal.
flipante|flipping|amazing, mind-blowing|mild|es-ES|La vista es flipante.|The view is mind-blowing.|Spain. Informal.
tronco|trunk|dude, mate|mild|es-ES|¿Qué pasa, tronco?|What's up, dude?|Spain. A bit dated but still heard.
estar hecho polvo|to be made dust|to be exhausted|mild|es-ES|Después del viaje estoy hecho polvo.|After the trip I'm exhausted.|Spain. Informal.
peli|movie (short for película)|movie|mild|all|¿Vemos una peli?|Shall we watch a movie?|Informal everywhere.
quedar|to remain|to meet up, make plans|mild|es-ES|¿Quedamos el sábado?|Shall we meet up on Saturday?|Spain. Everyday informal use.
chulo / chula|—|cool; or cocky, arrogant|mild|es-ES|¡Qué chula tu moto!|Your motorcycle is so cool!|Spain. About a person, "chulo" can mean cocky.
guapo / guapa|handsome / pretty|handsome; also a friendly way to address someone|mild|es-ES|¡Hola, guapa! ¿Qué tal?|Hi there! How are you?|Spain. Friendly address, not always about looks.
vale ya|OK already|enough already, stop it|mild|es-ES|¡Vale ya! Deja de gritar.|Enough already! Stop shouting.|Spain. Informal.
molar mazo|to like a lot|to like a lot ("mazo" = a lot)|mild|es-ES|Me mola mazo esta serie.|I really like this series.|Spain. Youth slang.
coger|to take, grab|to take, catch, grab (Spain)|mild|es-ES|Cojo el autobús a las ocho.|I catch the bus at eight.|Spain: completely innocent everyday verb.|In most of Latin America this verb is vulgar (sexual). Use "tomar" or "agarrar" there.
finde|weekend (short for fin de semana)|weekend|mild|all|¿Qué haces este finde?|What are you doing this weekend?|Informal everywhere.
porfa|please (short for por favor)|please|mild|all|¿Me pasas el agua, porfa?|Can you pass me the water, please?|Friendly and casual.
profe|teacher (short for profesor)|teacher|mild|all|Profe, ¿puedo ir al baño?|Teacher, can I go to the bathroom?|Common among students; friendly.
`,
  mature: `
mierda|shit|shit; crap; something bad|moderate|all|¡Mierda! Perdí el autobús.|Shit! I missed the bus.|Common exclamation. Rude in polite company; never at work or with elders.
joder|to fuck, to annoy|fuck! / damn!; to annoy|strong|es-ES|¡Joder, qué frío hace!|Fuck, it's so cold!|Spain's most common swear. "No me jodas" = you've got to be kidding. Understood but less used in Latin America.
coño|cunt|damn! / hell! (Spain)|strong|es-ES|¿Pero qué coño dices?|What the hell are you saying?|Very common in Spain as an exclamation. In parts of the Caribbean it is a much harsher insult.
gilipollas|jerk, asshole|idiot, jerk|moderate|es-ES|No seas gilipollas y pide perdón.|Don't be a jerk and apologize.|Spain. Insulting; also used jokingly between close friends.
capullo|flower bud; cocoon|jerk, idiot|moderate|es-ES|Ese capullo me quitó el sitio.|That jerk took my spot.|Spain. Insult, milder than gilipollas.
hostia|communion wafer|damn! / wow!|moderate|es-ES|¡Hostia, qué golazo!|Damn, what a great goal!|Spain. Blasphemous in origin but now a common exclamation. Avoid around religious people.
cojones|testicles|balls; guts; "damn"|strong|es-ES|Tiene cojones presentarse aquí después de eso.|He's got some nerve showing up here after that.|Spain. "Me importa un cojón" = I don't give a damn.
me cago en…|I shit on…|damn…! (anger or surprise)|strong|es-ES|¡Me cago en la leche, otra vez tarde!|Damn it, late again!|Spain. "Me cago en la leche / en diez" are softened versions; "me cago en Dios" is blasphemous and offensive.
de puta madre|of a whore mother|awesome, fantastic|moderate|es-ES|La cena estaba de puta madre.|Dinner was freaking awesome.|Spain. Positive meaning, but still vulgar because of "puta".
vete a tomar por culo|go take it up the ass|fuck off|very-strong|es-ES|Si no te gusta, vete a tomar por culo.|If you don't like it, fuck off.|Spain. Very aggressive; a serious insult.
estar hasta los cojones|to be up to the balls|to be fed up|strong|es-ES|Estoy hasta los cojones de este trabajo.|I'm so fed up with this job.|Spain. Crude; among friends.
cabrón|male goat|bastard, asshole; (Mexico, friendly) dude; tough|strong|all|¡Qué cabrón! Me robó la cartera.|What a bastard! He stole my wallet.|Usually an insult. In Mexico, among close male friends, "¡qué cabrón!" can be admiration or teasing.|Friendly only between close friends; as an insult it is strong.
pendejo|pubic hair (origin)|idiot, jerk, asshole|strong|es-419|No seas pendejo, maneja con cuidado.|Don't be an idiot, drive carefully.|Strong insult in Mexico and much of Latin America. In Argentina and Spain it more often means "kid" or "naive".|Meaning changes by country.
pinche|kitchen helper|damn, freaking|moderate|es-419|¡Pinche tráfico! Voy a llegar tarde.|Damn traffic! I'm going to be late.|Mexico. Crude intensifier; common but rude.
no mames|don't suck|no way! / come on! / you're kidding!|moderate|es-419|¿No mames? ¿De verdad ganaste?|No way! You really won?|Mexico. Vulgar; use "no manches" to be polite.
¿Qué pedo?|What fart?|What's up?; what's going on?; what the hell?|moderate|es-419|¿Qué pedo, güey? ¿Sales hoy?|What's up, dude? Are you going out today?|Mexico. Vulgar but extremely common among young friends. Not with strangers or elders.
chingar|to fuck, to screw over|to fuck; to bother; to ruin|very-strong|es-419|Me chingaron el coche.|They wrecked my car.|Mexico. Highly vulgar; the root of many strong insults.
chinga tu madre|fuck your mother|fuck you (very offensive)|very-strong|es-419|(Heard in road rage or fights)|Fuck you.|Mexico. One of the worst insults. Recognize it, never say it.
verga|ship's yardarm; penis|dick; damn; "nothing" (ni verga)|strong|es-419|No entendí ni verga.|I didn't understand a damn thing.|Mexico and Central America. Crude.
a la verga|to the dick|to hell with it; go to hell|strong|es-419|¡Vete a la verga!|Go to hell!|Mexico. Aggressive and vulgar.
culero|coward; asshole|asshole, jerk|strong|es-419|Ese culero no me pagó.|That asshole didn't pay me.|Mexico. Strong insult.
carajo|crow's nest (ship)|damn! / hell!|moderate|es-419|¡Vete al carajo!|Go to hell!|Latin America and Spain. "Me importa un carajo" = I don't give a damn.
boludo / boluda|big-balled|idiot; (Argentina) dude|moderate|es-419|Dale, boludo, vamos.|Come on, dude, let's go.|Argentina and Uruguay. Between friends it means "dude"; to a stranger it is an insult.|Friendly only among close friends.
pelotudo|big-balled|asshole, idiot|strong|es-419|¡Qué pelotudo! Chocó el auto.|What an idiot! He crashed the car.|Argentina and Uruguay. Stronger than boludo.
concha|shell|vulva (Southern Cone); shell (elsewhere)|very-strong|es-419|En Argentina, "concha" es una palabra vulgar.|In Argentina, "concha" is a vulgar word.|In Argentina, Uruguay and Paraguay it is vulgar. In Spain, Mexico and Peru it innocently means shell.|Innocent in Spain and Mexico, vulgar in Argentina. "Concha de tu madre" is a very strong insult.
coger|to take, grab|to fuck (Latin America); to take, catch (Spain)|strong|es-419|En México, "coger" tiene un sentido sexual.|In Mexico, "coger" has a sexual meaning.|Latin America: vulgar, "to have sex".|Classic false friend: in Spain "coger el autobús" simply means "to catch the bus".
puto / puta|male / female prostitute|fucking (intensifier); jerk; whore|strong|all|¡Hace un puto frío!|It's fucking cold!|Vulgar intensifier. "Puta" as a noun aimed at a woman is a grave insult.
hijo de puta|son of a whore|son of a bitch|very-strong|all|¡Hijo de puta, me robaste!|Son of a bitch, you robbed me!|Very strong insult everywhere.
mamón|suckling|jerk, show-off; sucker|moderate|all|No seas mamón, comparte.|Don't be a jerk, share.|Insult, sometimes playful among friends.
huevón / weón|big-balled|dude; idiot, lazy person|moderate|es-419|Oye, weón, ¿cachai?|Hey, dude, you know what I mean?|Chile ("weón") uses it constantly as "dude". Elsewhere it means lazy or stupid.|Friendly in Chile among peers; insulting otherwise.
vete a la mierda|go to the shit|go to hell|strong|all|Si sigues mintiendo, vete a la mierda.|If you keep lying, go to hell.|Aggressive everywhere.
la hostia|the communion wafer|amazing; or a blow|moderate|es-ES|Ese coche es la hostia.|That car is amazing.|Spain. Can be praise or "dar una hostia" = to hit. Crude.
cojonudo|—|awesome, great|moderate|es-ES|La paella estaba cojonuda.|The paella was awesome.|Spain. Positive but crude.
coñazo|—|pain, drag, bore|moderate|es-ES|La reunión fue un coñazo.|The meeting was a drag.|Spain. Crude.
qué putada|what a whore-thing|what a bummer, what a shame|moderate|es-ES|¡Qué putada! Se canceló.|What a bummer! It got canceled.|Spain. Crude but common.
estar de mala hostia|to be of bad wafer|to be in a bad mood|moderate|es-ES|Hoy está de mala hostia.|He's in a bad mood today.|Spain. Crude.
cabrón / cabrona|male goat|bastard (Spain)|strong|es-ES|¡Qué cabrón!|What a bastard!|Spain. Insult.
capullo integral|complete cocoon|total jerk|moderate|es-ES|Es un capullo integral.|He's a total jerk.|Spain. Insult.
subnormal|subnormal|offensive insult for a stupid person|strong|es-ES|(Offensive insult)|Offensive insult.|Ableist. Don't use it.|Ableist.
hijo de la chingada|son of the fucked one|son of a bitch (Mexico)|very-strong|es-419|(Serious insult)|Son of a bitch.|Mexico. Very strong insult.
mamahuevo|egg sucker|insult (Caribbean)|very-strong|es-419|(Serious insult)|Strong insult.|Caribbean, especially Dominican Republic and Venezuela. Very offensive.
forro / forra|lining|jerk, unpleasant person (Argentina)|moderate|es-419|Qué forro, no me avisó.|What a jerk, he didn't tell me.|Argentina. Insult.
la concha de tu madre|the shell of your mother|very strong insult (Argentina)|very-strong|es-419|(Serious insult)|Very strong insult.|Argentina and Uruguay. Extremely offensive.
malparido|badly born|bastard (Colombia)|strong|es-419|(Insult)|Bastard.|Colombia. Strong insult.
gil|—|idiot, sucker (Argentina)|moderate|es-419|No seas gil.|Don't be a sucker.|Argentina. Mild-to-moderate insult.
maricón|—|homophobic slur|very-strong|all|(Offensive slur)|Offensive slur for a gay man.|A slur. Never use it; included so you recognize it.|Slur: understand it, do not use it.
`,
};

const PT: Raw = {
  everyday: `
cara|face|guy, dude|mild|pt-BR|Aquele cara é meu vizinho.|That guy is my neighbor.|Brazil. Very common; also "meu caro" is formal "my dear", different word.
legal|legal|cool, nice|mild|pt-BR|Que legal! Adorei o presente.|Cool! I loved the present.|Brazil. The most common "cool".
beleza|beauty|cool; OK, all good|mild|pt-BR|Beleza, te vejo amanhã.|OK, see you tomorrow.|Brazil. Agreement or greeting ("Beleza?").
valeu|it was worth|thanks|mild|pt-BR|Valeu pela ajuda!|Thanks for the help!|Brazil. Casual thanks.
mano|brother (short for irmão)|bro, dude|mild|pt-BR|E aí, mano, tudo certo?|Hey bro, all good?|Brazil. Young people, friendly.
e aí?|and there?|what's up?|mild|pt-BR|E aí, beleza?|What's up, all good?|Brazil. Casual greeting.
grana|—|money|mild|pt-BR|Estou sem grana este mês.|I'm broke this month.|Brazil. Informal.
trampo|work|job, work|mild|pt-BR|Saio do trampo às seis.|I leave work at six.|Brazil. "Trampar" = to work.
rolê|stroll|outing, hangout, trip|mild|pt-BR|Vamos dar um rolê no parque?|Shall we go hang out in the park?|Brazil. Young people.
tipo|type|like (filler)|mild|pt-BR|Eu estava, tipo, muito cansado.|I was, like, really tired.|Filler in speech.
tá ligado?|are you connected?|you know? / get it?|mild|pt-BR|É longe, tá ligado?|It's far, you know?|Brazil. Casual.
massa|dough, mass|cool, great|mild|pt-BR|O show foi massa!|The show was great!|Brazil, especially the Northeast.
da hora|of the hour|cool, awesome|mild|pt-BR|Seu tênis é da hora.|Your sneakers are cool.|Brazil. Informal.
firmeza|firmness|all good; deal|mild|pt-BR|Firmeza? Então fechado.|All good? Then it's a deal.|Brazil. Casual.
zoar|to mock|to tease, joke around; to mess up|mild|pt-BR|Para de me zoar!|Stop teasing me!|Brazil. Playful teasing among friends.
perrengue|hardship|hassle, struggle|mild|pt-BR|A viagem foi um perrengue.|The trip was a hassle.|Brazil. Informal.
bagunça|mess|mess; fooling around|mild|all|Que bagunça é essa no quarto?|What's this mess in the room?|Informal, common in Brazil and Portugal.
galera|crowd|gang, everyone, guys|mild|pt-BR|Oi, galera!|Hi, everyone!|Brazil. Friendly.
mina|mine|girl, young woman|mild|pt-BR|Aquela mina é minha colega.|That girl is my classmate.|Brazil. Informal; can sound disrespectful depending on tone.
moleque|kid|kid, boy|mild|pt-BR|Os moleques estão jogando bola.|The kids are playing ball.|Brazil. Informal.
fixe|fixed|cool, nice|mild|pt-PT|Que fixe! Vamos à praia.|Cool! Let's go to the beach.|Portugal's everyday "cool".
bué|a lot|very, a lot|mild|pt-PT|Estou bué cansado.|I'm really tired.|Portugal. "Bué de" + noun = lots of.
giro / gira|turning|cute, nice, pretty|mild|pt-PT|Que camisola tão gira!|What a cute sweater!|Portugal. In Brazil "giro" is just a turn/rotation.
pá|short for rapaz|dude, man (filler)|mild|pt-PT|Então, pá, tudo bem?|So, dude, all good?|Portugal. Filler between friends.
gajo / gaja|guy / girl|guy / girl|mild|pt-PT|Aquele gajo trabalha comigo.|That guy works with me.|Portugal. Informal; "gaja" can sound disrespectful.
porreiro|cool|cool, great|mild|pt-PT|O jantar foi porreiro.|Dinner was great.|Portugal. Friendly.
cena|scene|thing, stuff|mild|pt-PT|Que cena estranha!|What a weird thing!|Portugal. "Cenas" = stuff.
malta|gang, crowd|folks, friends, everyone|mild|pt-PT|A malta vai ao cinema.|The gang is going to the movies.|Portugal. Friendly.
ganda|—|great, huge (intensifier)|mild|pt-PT|Foi uma ganda festa!|It was a great party!|Portugal. Informal.
bicho|animal, bug|guy, dude (Portugal, informal address)|mild|pt-PT|Ó bicho, anda cá!|Hey dude, come here!|Portugal, informal. In Brazil "bicho" is an animal.
chunga|—|bad, dodgy, tacky|mild|pt-PT|A comida estava chunga.|The food was bad.|Portugal. Informal.
bestial|beastly|great, awesome|mild|pt-PT|O concerto foi bestial!|The concert was awesome!|Portugal. Positive.
ya|—|yeah|mild|pt-PT|Ya, eu sei.|Yeah, I know.|Portugal. Casual.
desenrascar-se|to untangle oneself|to manage, figure it out somehow|mild|pt-PT|Não te preocupes, eu desenrasco-me.|Don't worry, I'll manage.|Portugal. Very typical.
bueda|bué de|lots of|mild|pt-PT|Havia bueda gente.|There were lots of people.|Portugal. Informal spelling of "bué de".
estar lixado|to be screwed|to be in trouble, annoyed|mild|pt-PT|Estou lixado, perdi o comboio.|I'm in trouble, I missed the train.|Portugal. Mild.
tipo assim|type like this|like, sort of (filler)|mild|pt-PT|Foi, tipo assim, estranho.|It was, like, weird.|Portugal. Filler.
pessoal|people|guys, everyone|mild|all|Olá, pessoal!|Hi, guys!|Friendly.
chato|flat|annoying, boring|mild|all|Que chato!|How annoying!|Informal.
tás bem?|are you well?|you OK?|mild|pt-PT|Olá, tás bem?|Hi, you OK?|Portugal. Casual contraction of "estás".
rapariga|girl|girl (Portugal); prostitute (Brazil)|mild|pt-PT|A rapariga está a ler.|The girl is reading.|Portugal: neutral "girl".|In Brazil "rapariga" is offensive, implying a prostitute. Use "garota" or "menina" in Brazil.
bicha|—|queue (Portugal); gay slur (Brazil)|mild|pt-PT|A bicha para o banco era enorme.|The line for the bank was huge.|Portugal: common word for a queue.|In Brazil "bicha" is a homophobic slur. Use "fila".
puto|—|kid, boy (Portugal); male prostitute / insult (Brazil)|mild|pt-PT|Os putos estão na escola.|The kids are at school.|Portugal: informal "kid".|In Brazil "puto" is vulgar. Don't use it there.
show|show|great, awesome|mild|pt-BR|Show! Vamos lá.|Great! Let's go.|Brazil. Casual.
top|top|great, top-notch|mild|pt-BR|Seu trabalho ficou top.|Your work turned out great.|Brazil. Informal.
maneiro|—|cool|mild|pt-BR|Que carro maneiro!|What a cool car!|Brazil. Informal.
bacana|—|cool, nice|mild|pt-BR|Ele é um cara bacana.|He's a nice guy.|Brazil. Informal.
parça|partner|buddy, pal|mild|pt-BR|Fala, parça!|Hey, buddy!|Brazil. Informal, from "parceiro".
treta|—|trouble, fight, drama|mild|pt-BR|Deu treta na festa.|There was drama at the party.|Brazil. Informal.
mó|maior|so, really (intensifier)|mild|pt-BR|Estou mó cansado.|I'm so tired.|Brazil. Informal speech.
tchau|bye (from Italian ciao)|bye|mild|pt-BR|Tchau, até amanhã!|Bye, see you tomorrow!|Brazil's normal goodbye.
miúdo / miúda|small|kid, boy / girl|mild|pt-PT|Os miúdos estão no parque.|The kids are in the park.|Portugal. Informal.
`,
  mature: `
merda|shit|shit; crap|moderate|all|Merda! Esqueci a carteira.|Shit! I forgot my wallet.|Common exclamation; rude in polite company.
porra|club, cudgel|fuck! / damn!|strong|all|Porra, outra vez chuva!|Damn, rain again!|Very common in Brazil and Portugal. Vulgar.
caralho|—|fuck! / damn!; dick|strong|all|Que caralho estás a fazer?|What the fuck are you doing?|Strong. "Pra caralho" (BR) = extremely.
puta|whore|whore; fucking (intensifier)|strong|all|Que puta sorte!|What fucking luck!|Vulgar. As an insult to a woman it is grave.
filho da puta|son of a whore|son of a bitch|very-strong|all|(Serious insult)|Son of a bitch.|Very strong insult. Abbreviated "FDP" online.
puta que pariu|the whore who gave birth|for fuck's sake!|very-strong|all|Puta que pariu, perdi o voo!|For fuck's sake, I missed the flight!|Very vulgar exclamation, common in Brazil.
foda|—|fucking awesome; fucked up, tough|strong|pt-BR|Esse filme é foda!|This movie is fucking awesome!|Brazil. Can be positive or negative; vulgar either way.
foda-se|fuck oneself|fuck it; I don't care|strong|all|Foda-se, vou embora.|Fuck it, I'm leaving.|Vulgar. Portugal and Brazil.
vai se foder|go fuck yourself|fuck off|very-strong|pt-BR|Vai se foder!|Fuck off!|Brazil. Very aggressive. Portugal: "vai-te foder".
cacete|club, stick|damn!; dick|moderate|all|Cacete, que susto!|Damn, what a scare!|Crude but fairly common.
bosta|dung|shit, crap; worthless|moderate|all|Esse serviço é uma bosta.|This service is crap.|Crude.
buceta|—|pussy (vulgar)|very-strong|pt-BR|(Vulgar word)|Vulgar word for female genitals.|Very vulgar. Recognize it, don't use it.
cu|—|ass (vulgar)|strong|all|(Vulgar word)|Ass.|Vulgar.
vai tomar no cu|go take it in the ass|fuck off|very-strong|pt-BR|Vai tomar no cu!|Fuck off!|Brazil. Very aggressive insult.
cuzão|big ass|asshole|strong|pt-BR|Aquele cuzão furou a fila.|That asshole cut the line.|Brazil. Strong insult.
arrombado|broken into|asshole|strong|pt-BR|Seu arrombado!|You asshole!|Brazil. Strong insult.
babaca|—|jerk, asshole|moderate|pt-BR|Não seja babaca.|Don't be a jerk.|Brazil. Insult, common.
otário|sucker|sucker, idiot|moderate|pt-BR|Ele é um otário, acreditou em tudo.|He's a sucker, he believed everything.|Brazil. Insult.
desgraça|disgrace|damn!; wretch|moderate|all|Que desgraça!|What a disaster!|Can be an exclamation or an insult.
caramba|—|wow, darn|mild|all|Caramba, que lindo!|Wow, how beautiful!|Clean substitute; safe.
putz|—|darn, oops|mild|pt-BR|Putz, esqueci!|Darn, I forgot!|Brazil. Mild, safe.
droga|drug|darn, crap|mild|all|Droga, perdi o ônibus.|Darn, I missed the bus.|Mild substitute.
cabrão|male goat|bastard, asshole|strong|pt-PT|Aquele cabrão mentiu-me.|That bastard lied to me.|Portugal. Strong insult.
vai à merda|go to the shit|go to hell|strong|pt-PT|Vai à merda!|Go to hell!|Portugal. Brazil: "vai à merda" / "vai pra merda".
bolas|balls|darn|mild|pt-PT|Bolas, esqueci-me das chaves!|Darn, I forgot my keys!|Portugal. Mild.
chiça|—|darn|mild|pt-PT|Chiça, outra vez?!|Darn, again?!|Portugal. Mild euphemism.
vai-te foder|go fuck yourself|fuck off (Portugal)|very-strong|pt-PT|Vai-te foder!|Fuck off!|Portugal. Very aggressive.
filho da mãe|son of the mother|son of a gun, bastard|moderate|pt-PT|Aquele filho da mãe!|That son of a gun!|Portugal. Insult, moderate.
corno|horn|cuckold; jerk|strong|all|Seu corno!|You jerk!|Insult.
puta merda|whore shit|fucking shit|strong|pt-PT|Puta merda!|Fucking shit!|Portugal. Vulgar.
carago|—|darn (euphemism for caralho)|mild|pt-PT|Carago!|Darn!|Portugal. Mild euphemism.
merda de…|shit of|damn…|moderate|all|Merda de dia!|Damn day!|Crude.
vai para o caralho|go to the caralho|go to hell|very-strong|pt-PT|Vai para o caralho!|Go to hell!|Portugal. Very aggressive.
idiota|idiot|idiot|moderate|all|Não sejas idiota.|Don't be an idiot.|Insult.
estúpido|stupid|stupid|moderate|all|Que estúpido!|How stupid!|Insult.
bicha|—|homophobic slur (Brazil); queue (Portugal)|very-strong|pt-BR|(Offensive slur)|Offensive slur for a gay man.|Brazil: a slur. Never use it.|In Portugal "bicha" commonly means a queue.
rapariga|girl|often offensive, implying a prostitute (Brazil)|strong|pt-BR|(Offensive usage)|Offensive in Brazil.|Brazil. Avoid; say "garota" or "menina".|In Portugal "rapariga" is a neutral word for "girl".
puto|—|male prostitute; jerk (Brazil)|strong|pt-BR|(Offensive usage)|Vulgar insult in Brazil.|Brazil. Don't use it.|In Portugal "puto" informally means "kid, boy".
viado|deer (veado)|homophobic slur (Brazil)|very-strong|pt-BR|(Offensive slur)|Offensive slur for a gay man.|Slur. Never use it; included so you recognize it.|Slur: understand it, do not use it.
`,
};

const DE: Raw = {
  everyday: `
krass|crass|crazy, intense; awesome|mild|all|Krass, das hast du selbst gemacht?|Crazy, you made that yourself?|Youth slang, very common. Positive or negative.
geil|horny (original meaning)|awesome, great|mild|all|Das Konzert war voll geil!|The concert was totally awesome!|Very common among young people for "awesome".|Originally means "horny"; avoid in formal settings or with older people.
Alter|old one|dude, man|mild|all|Alter, das gibt's doch nicht!|Dude, no way!|Casual address among friends.
Digga (Digger)|thick one|dude, bro|mild|all|Digga, komm mal her!|Dude, come here!|From Hamburg; now used by young people across Germany.
Bock haben|to have a buck|to feel like doing something|mild|all|Ich hab keinen Bock auf Hausaufgaben.|I don't feel like doing homework.|Very common. "Null Bock" = no motivation at all.
Kohle|coal|money|mild|all|Ich hab keine Kohle mehr.|I don't have any money left.|Informal.
Knete|modeling clay|money|mild|all|Das kostet 'ne Menge Knete.|That costs a lot of money.|Informal.
Mäuse|mice|money, bucks|mild|all|Das Handy hat 300 Mäuse gekostet.|The phone cost 300 bucks.|Informal.
abgefahren|departed|awesome, wild|mild|all|Die Party war total abgefahren.|The party was totally awesome.|Informal, positive.
der Hammer|the hammer|awesome, amazing|mild|all|Das Essen war der Hammer!|The food was amazing!|Informal compliment.
mega|mega|super, really|mild|all|Das ist mega cool.|That's super cool.|Youth intensifier.
voll|full|totally, really|mild|all|Ich bin voll müde.|I'm totally tired.|Informal intensifier.
chillen|to chill|to relax, hang out|mild|all|Wir chillen heute im Park.|We're hanging out in the park today.|Youth slang, from English.
quatschen|to chat|to chat|mild|all|Lass uns später quatschen.|Let's chat later.|Informal but friendly.
labern|to babble|to blab, talk nonsense|mild|all|Laber nicht so viel!|Don't talk so much nonsense!|Informal, can be dismissive.
checken|to check|to get it, understand|mild|all|Checkst du, was ich meine?|Do you get what I mean?|Youth slang.
peilen|to take a bearing|to understand|mild|all|Ich peil das nicht.|I don't get it.|Informal.
Kumpel|miner|buddy, pal|mild|all|Er ist ein guter Kumpel von mir.|He's a good buddy of mine.|Friendly, common.
Typ|type|guy|mild|all|Der Typ da drüben ist mein Bruder.|That guy over there is my brother.|Informal, neutral to slightly dismissive.
Tussi|—|chick, girl (often dismissive)|mild|all|Die Tussi hat mich ignoriert.|That chick ignored me.|Can be derogatory; use carefully.
logo|—|of course|mild|all|Kommst du mit? —Logo!|Are you coming? —Of course!|Informal.
krass ey|crazy, man|wow, man|mild|all|Krass, ey!|Wow, man!|Youth slang.
ey|hey|hey, man (filler)|mild|all|Ey, warte mal!|Hey, wait a minute!|Informal filler.
Alter Schwede|old Swede|wow!, oh boy!|mild|all|Alter Schwede, ist das teuer!|Oh boy, is that expensive!|Harmless exclamation of surprise.
abhauen|to cut off|to leave, take off|mild|all|Ich hau jetzt ab.|I'm taking off now.|Informal.
Kohldampf|cabbage steam|hunger|mild|all|Ich hab Kohldampf!|I'm starving!|Humorous, informal.
malochen|to toil|to work hard|mild|all|Er malocht jeden Tag.|He works hard every day.|Informal, from Ruhr area.
durchdrehen|to spin through|to freak out, lose it|mild|all|Ich dreh gleich durch!|I'm about to lose it!|Informal.
spinnen|to spin|to be crazy|mild|all|Du spinnst doch!|You're crazy!|Informal, teasing.
Bock|buck|desire (see Bock haben)|mild|all|Hast du Bock auf Pizza?|Do you feel like pizza?|Very common among young people.
tschüssikowski|bye (playful)|bye-bye|mild|all|Tschüssikowski!|Bye-bye!|Playful, humorous.
Moin|—|hi, hello (northern Germany)|mild|all|Moin! Wie geht's?|Hi! How are you?|Northern Germany, any time of day. Friendly.
`,
  mature: `
Scheiße|shit|shit, crap|moderate|all|Scheiße! Ich hab meinen Schlüssel verloren.|Shit! I lost my key.|Very common. Rude in polite company.
Mist|manure|darn, crap|mild|all|Mist, der Bus ist weg!|Darn, the bus is gone!|Mild; acceptable in most casual settings.
verdammt|damned|damn|moderate|all|Verdammt, ich bin zu spät!|Damn, I'm late!|Common, moderate.
Kacke|crap|crap|moderate|all|So eine Kacke!|What a load of crap!|Cruder than Mist, milder than Scheiße.
Scheiß-|shit-|damn, freaking (prefix)|moderate|all|Das Scheißwetter nervt.|This damn weather is annoying.|Crude intensifier.
Arsch|ass|ass|strong|all|Beweg deinen Arsch!|Move your ass!|Vulgar.
Arschloch|asshole|asshole|strong|all|So ein Arschloch!|What an asshole!|Strong insult.
ficken|to fuck|to fuck|very-strong|all|(Vulgar verb)|To fuck.|Very vulgar.
verfickt|fucked|fucking|very-strong|all|Die verfickte Tür klemmt.|The fucking door is stuck.|Very vulgar intensifier.
Hurensohn|son of a whore|son of a bitch|very-strong|all|(Serious insult)|Son of a bitch.|Very strong insult.
Wichser|wanker|wanker, jerk|strong|all|Du Wichser!|You wanker!|Strong insult.
Schlampe|slut|slut|very-strong|all|(Offensive insult)|Slut.|Very offensive, especially toward women.
Fotze|cunt|cunt|very-strong|all|(Vulgar word)|Cunt.|Extremely vulgar.
Hure|whore|whore|very-strong|all|(Offensive insult)|Whore.|Very offensive.
Nutte|hooker|hooker|very-strong|all|(Offensive insult)|Hooker.|Very offensive.
Fresse|mug, face|mouth (rude)|strong|all|Halt die Fresse!|Shut your mouth!|Rude. "Fresse" refers to a face/mouth crudely.
leck mich|lick me|kiss my ass; no way!|strong|all|Leck mich, das glaube ich nicht!|Kiss my ass, I don't believe it!|Vulgar. Short for "leck mich am Arsch".
verpiss dich|piss off|piss off, get lost|strong|all|Verpiss dich!|Piss off!|Aggressive.
Depp|fool|idiot, fool|moderate|all|Du Depp!|You idiot!|Southern Germany and Austria. Insult, sometimes teasing.
Trottel|fool|idiot, dope|moderate|all|Ich Trottel hab's vergessen.|Silly me, I forgot.|Mild insult, often about oneself.
Vollidiot|complete idiot|total idiot|moderate|all|Was für ein Vollidiot!|What a total idiot!|Insult.
Blödmann|stupid man|idiot|moderate|all|Blödmann!|Idiot!|Mild insult.
Idiot|idiot|idiot|moderate|all|Du Idiot!|You idiot!|Insult.
Drecksau|dirty sow|dirty bastard|strong|all|(Insult)|Dirty bastard.|Strong insult.
Sau|sow|damn (intensifier); pig|moderate|all|Es ist saukalt!|It's damn cold!|As prefix "sau-" = very. As insult "du Sau" = you pig.
Schwein|pig|pig (insult); "Schwein haben" = to be lucky|moderate|all|Du Schwein!|You pig!|Insult when aimed at a person. "Schwein gehabt!" = lucky!
zum Teufel|to the devil|what the hell|moderate|all|Was zum Teufel ist hier los?|What the hell is going on here?|Moderate.
verflucht|cursed|damn|moderate|all|Verflucht noch mal!|Damn it!|Moderate.
Scheibenkleister|pane of glass (nonsense euphemism)|darn (euphemism for Scheiße)|mild|all|Scheibenkleister!|Darn!|Clean substitute, often humorous.
Mistkerl|manure guy|bastard, scoundrel|moderate|all|Dieser Mistkerl!|That scoundrel!|Insult.
Arschkriecher|ass crawler|ass-kisser|strong|all|Er ist ein Arschkriecher.|He's an ass-kisser.|Crude.
behindert|disabled|used as an insult: "stupid"|strong|all|(Offensive usage)|Offensive when used to mean "stupid".|Ableist insult. Don't use it.|Offensive to disabled people.
Spasti|spastic|offensive insult for a clumsy or stupid person|strong|all|(Offensive insult)|Offensive insult.|Ableist. Don't use it.|Ableist slur.
`,
};

const FR: Raw = {
  everyday: `
mec|guy|guy, dude|mild|fr-FR|Ce mec est sympa.|That guy is nice.|France. Informal.
meuf|woman (verlan of femme)|girl, woman, girlfriend|mild|fr-FR|C'est qui, cette meuf ?|Who's that girl?|France. Informal; can sound disrespectful.
pote|buddy|buddy, friend|mild|fr-FR|Je sors avec mes potes.|I'm going out with my friends.|France. Very common.
truc|thing|thing, stuff|mild|all|C'est quoi, ce truc ?|What's this thing?|Informal, very common.
boulot|work|work, job|mild|fr-FR|Je vais au boulot.|I'm going to work.|France. Informal.
bosser|to work|to work, study hard|mild|fr-FR|Je bosse ce week-end.|I'm working this weekend.|France. Informal.
bouffer|to gobble|to eat|mild|fr-FR|On bouffe où ce soir ?|Where are we eating tonight?|Informal, casual.
bouffe|food|food|mild|fr-FR|La bouffe était bonne.|The food was good.|Informal.
fric|money|money|mild|fr-FR|J'ai plus de fric.|I have no more money.|Informal.
thune|money|money|mild|fr-FR|T'as de la thune ?|Do you have money?|France. Informal.
ouf|crazy (verlan of fou)|crazy; amazing|mild|fr-FR|C'est un truc de ouf !|It's insanely cool!|France. Youth slang. "De ouf" = insanely.
chelou|shady (verlan of louche)|weird, shady|mild|fr-FR|Il est chelou, ce type.|That guy is weird.|France. Youth slang.
relou|heavy (verlan of lourd)|annoying|mild|fr-FR|Il est trop relou.|He's so annoying.|France. Youth slang.
kiffer|to like (from Arabic)|to like, love|mild|fr-FR|Je kiffe cette chanson.|I love this song.|France. Youth slang.
grave|serious|totally, really|mild|fr-FR|T'as aimé ? —Grave !|Did you like it? —Totally!|France. Youth slang.
stylé|stylish|cool, stylish|mild|fr-FR|Ta veste est trop stylée.|Your jacket is so cool.|France. Youth slang.
chanmé|mean (verlan of méchant)|awesome|mild|fr-FR|Ce film est chanmé.|This movie is awesome.|France. Youth slang.
vachement|cow-like|really, very|mild|fr-FR|C'est vachement bien.|It's really good.|France. Informal.
bagnole|car|car|mild|fr-FR|Ma bagnole est en panne.|My car is broken down.|France. Informal.
bouquin|book|book|mild|fr-FR|Je lis un bouquin.|I'm reading a book.|Informal.
galère|galley|hassle, pain|mild|fr-FR|Trouver un appart, c'est la galère.|Finding an apartment is a hassle.|Informal.
nickel|nickel|perfect|mild|fr-FR|C'est nickel !|It's perfect!|Informal.
dingue|crazy|crazy|mild|fr-FR|C'est dingue !|That's crazy!|Informal.
marrant|funny|funny|mild|fr-FR|Il est trop marrant.|He's so funny.|Informal.
flic|cop|cop|mild|fr-FR|Les flics sont arrivés.|The cops arrived.|Informal.
gosse|kid|kid (France)|mild|fr-FR|Les gosses jouent dehors.|The kids are playing outside.|France: kid.|In Québec "gosse" is vulgar (testicles). Use "enfant" there.
se barrer|to leave|to leave, take off|mild|fr-FR|Je me barre.|I'm out of here.|Informal.
nana|girl|girl, woman|mild|fr-FR|C'est une nana sympa.|She's a nice girl.|France. Informal.
canon|cannon|gorgeous, hot|mild|fr-FR|Elle est canon.|She's gorgeous.|Informal.
c'est mort|it's dead|no way, forget it|mild|fr-FR|Avoir des places ? C'est mort.|Get tickets? No chance.|France. Informal.
chum|buddy|boyfriend; buddy (Québec)|mild|fr-CA|Mon chum vient souper.|My boyfriend is coming for dinner.|Québec. In France "chum" is not used.
blonde|blonde|girlfriend (Québec)|mild|fr-CA|Ma blonde est médecin.|My girlfriend is a doctor.|Québec: girlfriend, regardless of hair color.|In France "blonde" just means a blonde woman.
char|chariot|car (Québec)|mild|fr-CA|Mon char est dans le garage.|My car is in the garage.|Québec. In France "char" is a tank or float.
dépanneur|troubleshooter|convenience store (Québec)|mild|fr-CA|Je vais au dépanneur.|I'm going to the convenience store.|Québec. Everyday word.
pantoute|pas en tout|not at all|mild|fr-CA|J'aime pas ça pantoute.|I don't like that at all.|Québec. Informal.
plate|flat|boring, annoying (Québec)|mild|fr-CA|Ce film est plate.|This movie is boring.|Québec. In France "plat" means flat.
niaiser|to fool|to fool around, waste time; to tease|mild|fr-CA|Arrête de niaiser!|Stop fooling around!|Québec. Informal.
niaiseux|silly|silly, dumb|mild|fr-CA|C'est niaiseux.|That's silly.|Québec. Mild.
patente|thing|thing, gadget|mild|fr-CA|C'est quoi, cette patente?|What's this thing?|Québec. Informal.
écœurant|disgusting|amazing, awesome (Québec)|mild|fr-CA|C'était écœurant!|It was awesome!|Québec: positive, "awesome".|In France "écœurant" means disgusting. False friend.
capoter|to capsize|to freak out; to be thrilled|mild|fr-CA|J'ai capoté quand j'ai vu ça.|I freaked out when I saw that.|Québec. Informal.
frette|froid|freezing cold|mild|fr-CA|Il fait frette ce matin.|It's freezing this morning.|Québec. Informal.
icitte|ici|here|mild|fr-CA|Viens icitte!|Come here!|Québec. Informal, rural flavor.
astheure|à cette heure|now|mild|fr-CA|Je pars astheure.|I'm leaving now.|Québec. Informal.
tantôt|—|later; earlier today|mild|fr-CA|Je te rappelle tantôt.|I'll call you back later.|Québec. Everyday.
achaler|—|to annoy, bother|mild|fr-CA|Arrête de m'achaler!|Stop bothering me!|Québec. Informal.
achalant|—|annoying|mild|fr-CA|C'est achalant.|It's annoying.|Québec. Informal.
cossin|—|thing, knick-knack|mild|fr-CA|Ramasse tes cossins.|Pick up your stuff.|Québec. Informal.
bébelle|—|toy, gadget|mild|fr-CA|C'est quoi, cette bébelle?|What's this gadget?|Québec. Informal.
pogner|—|to grab; to catch on, be popular|mild|fr-CA|Cette chanson pogne.|This song is catching on.|Québec. Informal.
avoir du fun|to have fun|to have fun|mild|fr-CA|On a eu du fun!|We had fun!|Québec. Very common.
tiguidou|—|all good, OK|mild|fr-CA|Tiguidou!|All good!|Québec. Playful.
débrouillard|resourceful|resourceful|mild|fr-CA|Il est débrouillard.|He's resourceful.|Québec and France.
correct|correct|OK, fine|mild|fr-CA|C'est correct, pas de problème.|It's fine, no problem.|Québec. Everyday "OK".
bibitte|—|bug, critter; thing|mild|fr-CA|Il y a une bibitte sur la table.|There's a bug on the table.|Québec. Informal.
genre|kind|like (filler)|mild|all|C'était, genre, bizarre.|It was, like, weird.|Filler.
c'est malade|it's sick|it's awesome|mild|fr-CA|Ton show était malade!|Your show was awesome!|Québec and France youth slang.
full|full|very, really (Québec)|mild|fr-CA|C'est full bon.|It's really good.|Québec. Informal.
magasiner|to shop|to shop (Québec)|mild|fr-CA|On va magasiner.|We're going shopping.|Québec. Standard there; France says "faire du shopping".
`,
  mature: `
merde|shit|shit|moderate|all|Merde ! J'ai raté mon train.|Shit! I missed my train.|Very common. Rude in polite company.
putain|whore|fuck! / damn!|strong|all|Putain, il fait froid !|Fuck, it's cold!|Extremely common in France as an exclamation. Vulgar.
bordel|brothel|damn! / mess|moderate|all|Bordel, où sont mes clés ?|Damn, where are my keys?|Also "c'est le bordel" = it's a mess.
con / conne|idiot|idiot, jerk|moderate|all|Il est vraiment con.|He's really stupid.|Common insult; sometimes teasing among friends.
connard / connasse|asshole / bitch|asshole|strong|all|Quel connard !|What an asshole!|Strong insult.
salaud|bastard|bastard|strong|all|Quel salaud !|What a bastard!|Strong insult.
salope|bitch, slut|bitch|very-strong|all|(Offensive insult)|Bitch.|Very offensive toward women.
enculé|buggered|asshole, motherfucker|very-strong|all|(Serious insult)|Motherfucker.|Very strong insult.
niquer|to fuck|to fuck; to screw up|very-strong|fr-FR|(Vulgar verb)|To fuck, to ruin.|Very vulgar.
nique ta mère|fuck your mother|fuck you|very-strong|fr-FR|(Serious insult)|(Serious insult)|Fuck you.|Very strong. Recognize it, don't use it.
fils de pute|son of a whore|son of a bitch|very-strong|all|(Serious insult)|Son of a bitch.|Very strong insult.
chier|to shit|to shit; "faire chier" = to piss off|strong|all|Tu me fais chier !|You're pissing me off!|Vulgar.
fait chier|makes shit|damn it; it's annoying|moderate|all|Fait chier, j'ai oublié !|Damn it, I forgot!|Common, crude.
cul|ass|ass|strong|all|(Vulgar word)|Ass.|Vulgar.
couilles|balls|balls; guts|strong|all|Il a des couilles.|He's got guts.|Vulgar.
va te faire foutre|go get fucked|fuck off|very-strong|all|Va te faire foutre !|Fuck off!|Very aggressive.
ta gueule|your mug|shut up|strong|all|Ta gueule !|Shut up!|Rude.
gueule|animal mouth|mouth, face (rude)|moderate|all|Il a une sale gueule.|He looks nasty.|Crude when referring to people.
enfoiré|bastard|bastard|strong|fr-FR|Quel enfoiré !|What a bastard!|France. Strong insult.
bâtard|bastard|bastard|strong|all|Quel bâtard !|What a bastard!|Strong insult.
pétasse|bitch|bitch|strong|fr-FR|(Offensive insult)|Bitch.|Offensive toward women.
crétin|cretin|idiot|moderate|all|Quel crétin !|What an idiot!|Insult, moderate.
abruti|moron|moron|moderate|all|Espèce d'abruti !|You moron!|Insult.
débile|moronic|stupid; (youth) crazy|moderate|all|C'est débile.|That's stupid.|Insulting when aimed at a person.
tabarnak (tabarnac)|tabernacle|fuck! / damn! (Québec)|strong|fr-CA|Tabarnak, j'ai oublié mes clés !|Fuck, I forgot my keys!|Québec sacre. Very common, vulgar. Also spelled tabarnac.
câlisse (calisse)|chalice|fuck! / damn! (Québec)|strong|fr-CA|Câlisse, il fait frette !|Damn, it's freezing!|Québec sacre. Vulgar.
ostie (esti)|host|damn! / fucking (Québec)|strong|fr-CA|Ostie de char !|Damn car!|Québec sacre. "Esti" is a common spelling.
crisse|Christ|damn! / fucking (Québec)|strong|fr-CA|Crisse, arrête !|Damn, stop!|Québec sacre. Blasphemous in origin.
sacrament|sacrament|damn! (Québec)|strong|fr-CA|Sacrament !|Damn!|Québec sacre.
ciboire|ciborium|damn! (Québec)|strong|fr-CA|Ciboire, c'est cher !|Damn, that's expensive!|Québec sacre.
calvaire|calvary|damn! (Québec)|moderate|fr-CA|Calvaire !|Damn!|Québec sacre, somewhat milder.
maudit|cursed|damn|moderate|fr-CA|Maudit trafic !|Damn traffic!|Québec. Moderate.
baptême|baptism|damn! (Québec)|moderate|fr-CA|Baptême !|Damn!|Québec sacre, milder.
tabarnouche|tabernacle (softened)|darn (Québec)|mild|fr-CA|Tabarnouche !|Darn!|Québec. Clean substitute for tabarnak.
câlisse de…|chalice of|fucking… (Québec)|strong|fr-CA|Câlisse de niaiseux !|Fucking idiot!|Québec. Vulgar intensifier.
cave|cellar|idiot (Québec)|moderate|fr-CA|T'es cave !|You're an idiot!|Québec. Insult.
colon|colonist|idiot, hick (Québec)|moderate|fr-CA|Quel colon !|What an idiot!|Québec. Insult.
épais|thick|dumb, thick (Québec)|moderate|fr-CA|Il est épais.|He's dumb.|Québec. Insult.
crisser son camp|to throw one's camp|to get the hell out (Québec)|strong|fr-CA|Crisse ton camp !|Get the hell out!|Québec. Vulgar.
plotte|—|vulgar word for female genitals; insult (Québec)|very-strong|fr-CA|(Vulgar word)|Vulgar.|Very vulgar.
gosse|kid (France)|testicles (Québec)|strong|fr-CA|(Vulgar in Québec)|Testicles.|In Québec vulgar.|In France "gosse" innocently means "kid".
tapette|fly swatter|homophobic slur|very-strong|all|(Offensive slur)|Offensive slur for a gay man.|Slur. Never use it.|Slur: understand it, do not use it.
`,
};

const ZH: Raw = {
  everyday: `
666|liù liù liù|six six six|awesome, slick (from 溜 liù, slick)|mild|all|你太666了！|Nǐ tài liù liù liù le!|You're awesome!|Internet slang, gaming origin. Playful.
牛|niú|ox|awesome|mild|all|你真牛！|Nǐ zhēn niú!|You're really awesome!|Clean version of 牛逼. Fine in casual speech.
给力|gěilì|give power|awesome, cool, great|mild|all|这个活动很给力！|Zhège huódòng hěn gěilì!|This event is awesome!|Informal, positive.
靠谱|kàopǔ|lean on a score|reliable|mild|all|他办事很靠谱。|Tā bànshì hěn kàopǔ.|He's very reliable.|Informal but widely accepted.
吐槽|tǔcáo|to spit out a slot|to roast, complain, make fun of|mild|all|网友都在吐槽这部电影。|Wǎngyǒu dōu zài tǔcáo zhè bù diànyǐng.|Netizens are all roasting this movie.|Internet slang, lighthearted.
点赞|diǎnzàn|to tap like|to like (a post); to praise|mild|all|记得点赞哦！|Jìde diǎnzàn o!|Remember to like!|Social media.
打卡|dǎkǎ|to punch a card|to check in (at a place)|mild|all|我们去那家店打卡吧。|Wǒmen qù nà jiā diàn dǎkǎ ba.|Let's go check in at that shop.|Social media.
种草|zhòngcǎo|to plant grass|to be tempted to buy something|mild|all|这篇推荐让我种草了。|Zhè piān tuījiàn ràng wǒ zhòngcǎo le.|This recommendation made me want to buy it.|Internet shopping slang.
安利|ānlì|Amway|to recommend enthusiastically|mild|all|我给你安利一部好剧。|Wǒ gěi nǐ ānlì yí bù hǎo jù.|Let me recommend a good show to you.|Internet slang.
躺平|tǎngpíng|to lie flat|to opt out of the rat race, do the minimum|mild|all|他不想内卷，选择躺平。|Tā bù xiǎng nèijuǎn, xuǎnzé tǎngpíng.|He doesn't want to compete endlessly, so he chooses to lie flat.|Social buzzword.
内卷|nèijuǎn|involution|intense, pointless competition|mild|all|现在工作太内卷了。|Xiànzài gōngzuò tài nèijuǎn le.|Work is way too competitive now.|Social buzzword.
佛系|fóxì|Buddha-style|laid-back, going with the flow|mild|all|我对成绩很佛系。|Wǒ duì chéngjì hěn fóxì.|I'm laid-back about grades.|Informal.
社死|shèsǐ|social death|extreme embarrassment|mild|all|刚才叫错名字，真社死。|Gāngcái jiào cuò míngzi, zhēn shèsǐ.|I just called the wrong name, so embarrassing.|Internet slang.
破防|pòfáng|to break defense|to be emotionally hit, moved to tears|mild|all|这个视频让我破防了。|Zhège shìpín ràng wǒ pòfáng le.|This video really got to me.|Internet slang.
绝绝子|juéjuézǐ|absolutely absolute|amazing, awesome|mild|all|这家奶茶绝绝子！|Zhè jiā nǎichá juéjuézǐ!|This milk tea is amazing!|Internet slang, playful.
yyds|yǒngyuǎn de shén|forever god (永远的神)|the GOAT, greatest ever|mild|all|他是yyds！|Tā shì yǒngyuǎn de shén!|He's the GOAT!|Internet abbreviation.
栓Q|shuān Q|bolt Q|thank you (sarcastic, from English "thank you")|mild|all|又加班，栓Q。|Yòu jiābān, shuān Q.|Overtime again, thanks a lot.|Sarcastic internet slang.
芭比Q|bābǐ Q|barbecue|done for, ruined (from "barbecue")|mild|all|忘带钥匙，芭比Q了。|Wàng dài yàoshi, bābǐ Q le.|I forgot my keys, I'm done for.|Playful internet slang.
摆烂|bǎilàn|to let it rot|to give up trying|mild|all|考试没复习，干脆摆烂。|Kǎoshì méi fùxí, gāncuì bǎilàn.|I didn't study for the exam, so I just gave up.|Internet slang.
打工人|dǎgōngrén|working person|worker, wage earner (self-mocking)|mild|all|早上好，打工人！|Zǎoshang hǎo, dǎgōngrén!|Good morning, workers!|Humorous, self-deprecating.
吃瓜|chīguā|to eat melon|to watch drama as a bystander|mild|all|我只是来吃瓜的。|Wǒ zhǐshì lái chīguā de.|I'm just here for the drama.|Internet slang.
上头|shàngtóu|to go to the head|to be hooked; to get worked up|mild|all|这个游戏太上头了。|Zhège yóuxì tài shàngtóu le.|This game is so addictive.|Internet slang.
真香|zhēnxiāng|really fragrant|so good (after saying you wouldn't)|mild|all|说好不吃的，结果真香。|Shuō hǎo bù chī de, jiéguǒ zhēnxiāng.|I said I wouldn't eat it, but it turned out delicious.|Meme phrase.
老铁|lǎotiě|old iron|buddy, bro|mild|all|老铁，没毛病！|Lǎotiě, méi máobìng!|Bro, no problem!|Northeastern origin, internet slang.
亲|qīn|dear|dear, sweetie (customer service)|mild|all|亲，请问有什么需要？|Qīn, qǐngwèn yǒu shénme xūyào?|Dear, how can I help you?|Online shopping tone.
菜鸟|càiniǎo|rookie bird|newbie|mild|all|我是菜鸟，请多指教。|Wǒ shì càiniǎo, qǐng duō zhǐjiào.|I'm a newbie, please guide me.|Informal.
学霸|xuébà|study tyrant|straight-A student|mild|all|她是我们班的学霸。|Tā shì wǒmen bān de xuébà.|She's the top student in our class.|Informal.
学渣|xuézhā|study dregs|poor student|mild|all|我是学渣。|Wǒ shì xuézhā.|I'm a bad student.|Self-mocking.
摸鱼|mōyú|to catch fish|to slack off at work|mild|all|上班别摸鱼。|Shàngbān bié mōyú.|Don't slack off at work.|Informal.
无语|wúyǔ|speechless|speechless, I'm done|mild|all|他又迟到了，无语。|Tā yòu chídào le, wúyǔ.|He's late again, I'm speechless.|Informal.
土豪|tǔháo|local tyrant|rich person (often flashy)|mild|all|他真是个土豪。|Tā zhēn shì gè tǔháo.|He's really rich.|Teasing.
显眼包|xiǎnyǎnbāo|eye-catching bun|attention-seeker (playful)|mild|all|你这个显眼包！|Nǐ zhège xiǎnyǎnbāo!|You little show-off!|Playful, affectionate teasing.
搭子|dāzi|partner|activity partner (meal buddy, travel buddy)|mild|all|她是我的饭搭子。|Tā shì wǒ de fàn dāzi.|She's my meal buddy.|Youth slang.
`,
  mature: `
卧槽|wòcáo|lying trough|holy shit, wow|moderate|all|卧槽，太厉害了！|Wòcáo, tài lìhai le!|Holy shit, that's amazing!|Euphemism for 我操. Common online; crude.
我操|wǒcào|I fuck|fuck!|strong|all|(Vulgar exclamation)|(Vulgar exclamation)|Fuck!|Very vulgar.
我靠|wǒkào|I lean|damn, wow|mild|all|我靠，真的吗？|Wǒkào, zhēn de ma?|Damn, really?|Milder euphemism.
我去|wǒqù|I go|darn, wow|mild|all|我去，吓我一跳。|Wǒqù, xià wǒ yí tiào.|Darn, you startled me.|Mild, fairly safe.
妈的|māde|mother's|damn|moderate|all|妈的，又下雨了。|Māde, yòu xiàyǔ le.|Damn, it's raining again.|Crude.
他妈的|tāmāde|his mother's|fucking, damn it|strong|all|他妈的，又堵车了。|Tāmāde, yòu dǔchē le.|Damn it, traffic jam again.|Vulgar.
傻逼|shǎbī|stupid cunt|fucking idiot|very-strong|all|(Strong insult)|(Strong insult)|Fucking idiot.|Very strong insult. Often censored as 煞笔 or SB.
牛逼|niúbī|ox cunt|awesome, badass|moderate|all|你太牛逼了！|Nǐ tài niúbī le!|You're so badass!|Positive but vulgar because of 逼. Use 牛 instead in polite company.|Positive meaning, vulgar origin.
装逼|zhuāngbī|pretend cunt|to show off, act pretentious|moderate|all|别装逼了。|Bié zhuāngbī le.|Stop showing off.|Vulgar.
二逼|èrbī|two cunt|idiot, doofus|moderate|all|你真二逼。|Nǐ zhēn èrbī.|You're such a doofus.|Crude, sometimes joking.
滚蛋|gǔndàn|roll egg|get lost, scram|moderate|all|滚蛋！|Gǔndàn!|Get lost!|Rude.
滚|gǔn|roll|get out|moderate|all|滚！|Gǔn!|Get out!|Rude.
混蛋|húndàn|mixed egg|bastard|strong|all|你这个混蛋！|Nǐ zhège húndàn!|You bastard!|Strong insult.
王八蛋|wángbadàn|turtle egg|bastard, son of a bitch|strong|all|王八蛋！|Wángbadàn!|Bastard!|Strong insult.
扯淡|chědàn|pull eggs|nonsense, bullshit|moderate|all|别扯淡了。|Bié chědàn le.|Stop talking nonsense.|Crude.
放屁|fàngpì|to fart|nonsense, bullshit|moderate|all|放屁！|Fàngpì!|Bullshit!|Crude.
屌丝|diǎosī|dick hair|loser, underdog (self-mocking)|moderate|all|我就是个屌丝。|Wǒ jiùshì gè diǎosī.|I'm just a loser.|Crude origin; often self-deprecating.
屌|diǎo|dick|awesome; dick|strong|all|太屌了！|Tài diǎo le!|So awesome!|Vulgar.
鸡巴|jība|—|dick|very-strong|all|(Vulgar word)|(Vulgar word)|Dick.|Very vulgar.
婊子|biǎozi|—|bitch, whore|very-strong|all|(Offensive insult)|(Offensive insult)|Bitch.|Very offensive.
贱人|jiànrén|lowly person|bitch, jerk|strong|all|贱人！|Jiànrén!|Jerk!|Strong insult.
去死|qùsǐ|go die|go to hell, drop dead|strong|all|去死吧！|Qùsǐ ba!|Drop dead!|Aggressive.
废物|fèiwù|waste|loser, good-for-nothing|moderate|all|你这个废物！|Nǐ zhège fèiwù!|You loser!|Insult.
垃圾|lājī|garbage|trash, garbage (insult)|moderate|all|这游戏真垃圾。|Zhè yóuxì zhēn lājī.|This game is trash.|Can insult people or things.
脑残|nǎocán|brain damaged|idiot (offensive)|strong|all|(Offensive insult)|Idiot.|Ableist. Don't use it.|Ableist.
智障|zhìzhàng|intellectual disability|idiot (offensive)|strong|all|(Offensive insult)|Idiot.|Ableist. Don't use it.|Ableist.
尼玛|nímǎ|your mom (euphemism)|damn (euphemism for 你妈)|moderate|all|尼玛，又错了。|Nímǎ, yòu cuò le.|Damn, wrong again.|Internet euphemism.
草|cǎo|grass|fuck (euphemism for 操)|moderate|all|草，忘了。|Cǎo, wàng le.|Fuck, I forgot.|Internet euphemism.
靠|kào|lean|damn|mild|all|靠，又迟到了。|Kào, yòu chídào le.|Damn, late again.|Mild.
操你妈|cào nǐ mā|fuck your mother|fuck you|very-strong|all|(Serious insult)|(Serious insult)|Fuck you.|Very strong. Recognize it, don't use it.
你妈的|nǐ mā de|your mother's|damn you|strong|all|(Insult)|(Insult)|Damn you.|Strong.
狗东西|gǒu dōngxi|dog thing|bastard, scum|strong|all|狗东西！|Gǒu dōngxi!|Bastard!|Strong insult.
畜生|chùsheng|beast|beast, brute|strong|all|畜生！|Chùsheng!|Beast!|Strong insult.
白痴|báichī|idiot|idiot|moderate|all|白痴！|Báichī!|Idiot!|Insult.
笨蛋|bèndàn|stupid egg|dummy, silly|mild|all|你这个笨蛋。|Nǐ zhège bèndàn.|You dummy.|Mild, often affectionate.
`,
};

function parse(lang: LanguageId, section: SlangSection, raw: string, zh: boolean): SlangEntry[] {
  const out: SlangEntry[] = [];
  raw.split('\n').map((l) => l.trim()).filter(Boolean).forEach((line, i) => {
    const p = line.split('|').map((s) => s.trim());
    const need = zh ? 10 : 8;
    if (p.length < need) throw new Error(`slang ${lang} ${section} row ${i}: ${p.length} fields: ${line}`);
    let k = 0;
    const term = p[k++];
    const pinyin = zh ? p[k++] : undefined;
    const literal = p[k++];
    const meaning = p[k++];
    const intensity = p[k++] as SlangIntensity;
    const d = p[k++];
    const example = p[k++];
    const examplePinyin = zh ? p[k++] : undefined;
    const exampleEn = p[k++];
    const usage = p[k++];
    const warning = p[k++] || undefined;
    if (term === 'YYDS') return;
    out.push({
      id: `${lang}-${section}-${i}`,
      section,
      term,
      pinyin,
      literal,
      meaning,
      intensity,
      dialects: d === 'all' ? 'all' : d.split(/\s+/),
      example,
      examplePinyin,
      exampleEn,
      usage,
      warning
    });
  });
  return out;
}

const RAW: Record<LanguageId, Raw> = { es: ES, pt: PT, de: DE, fr: FR, zh: ZH };

export const SLANG: Record<LanguageId, Record<SlangSection, SlangEntry[]>> = Object.fromEntries(
  (Object.keys(RAW) as LanguageId[]).map((lang) => [
    lang,
    {
      everyday: parse(lang, 'everyday', RAW[lang].everyday, lang === 'zh'),
      mature: parse(lang, 'mature', RAW[lang].mature, lang === 'zh')
    }
  ])
) as Record<LanguageId, Record<SlangSection, SlangEntry[]>>;

export function slangForDialect(entries: SlangEntry[], dialectId: string): SlangEntry[] {
  return entries.filter((e) => e.dialects === 'all' || e.dialects.includes(dialectId));
}

export function dialectTagLabel(entry: SlangEntry, langDialects: string[]): string {
  if (entry.dialects === 'all') return langDialects.length > 1 ? 'All regions' : DIALECT_TAG[langDialects[0]] || '';
  return entry.dialects.map((d) => DIALECT_TAG[d] || d).join(' · ');
}
