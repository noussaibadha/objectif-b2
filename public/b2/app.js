{
/* ---------- data ---------- */
const TENSES={
ps:{n:"Present simple",r:"Habitudes, vérités générales, horaires. Avec he/she/it le verbe prend un <b>-s</b>. Négation et question avec <b>do / does</b> + verbe de base (jamais de -s après does).",q:[
["My sister ___ (work) in a hospital.","works"],["We ___ (not / eat) meat on Fridays.","don't eat"],["___ (you / speak) Spanish?","Do you speak"],["The train ___ (leave) at 8:15 every morning.","leaves"],["He ___ (not / understand) the question.","doesn't understand"],["Water ___ (boil) at 100 degrees.","boils"],["How often ___ (she / go) to the gym?","does she go"],["I usually ___ (take) the subway to school.","take"]]},
pc:{n:"Present continuous",r:"Action en cours maintenant, ou situation temporaire. <b>am / is / are + verbe-ing</b>. Pas avec les verbes d'état : know, like, want, understand, need.",q:[
["Look! It ___ (snow).","is snowing"],["I ___ (study) English in New York this month.","am studying"],["They ___ (not / listen) to the teacher right now.","aren't listening"],["What ___ (you / do) at the moment?","are you doing"],["She ___ (wait) for the bus.","is waiting"],["We ___ (have) dinner, can I call you back?","are having"],["___ (he / work) today?","Is he working"],["Prices ___ (go) up these days.","are going"]]},
past:{n:"Past simple",r:"Action terminée à un moment précis du passé (yesterday, last week, in 2020). Réguliers en <b>-ed</b>, irréguliers à connaître par cœur. Négation et question avec <b>did</b> + verbe de base.",q:[
["I ___ (visit) the MoMA yesterday.","visited"],["She ___ (buy) a new coat last week.","bought"],["We ___ (not / go) out last night.","didn't go"],["___ (you / see) the fireworks?","Did you see"],["He ___ (lose) his keys this morning.","lost"],["The plane ___ (land) two hours late.","landed"],["I ___ (not / understand) the joke.","didn't understand"],["When ___ (you / arrive) in New York?","did you arrive"]]},
pastc:{n:"Past continuous",r:"Action en cours à un moment du passé, souvent interrompue par une action au past simple. <b>was / were + verbe-ing</b>. « I was walking when it started to rain. »",q:[
["I ___ (walk) home when it started to rain.","was walking"],["They ___ (watch) TV when I called.","were watching"],["What ___ (you / do) at 10 pm last night?","were you doing"],["She ___ (not / listen) when the teacher explained it.","wasn't listening"],["While we ___ (eat), the lights went out.","were eating"],["He ___ (drive) too fast when the police stopped him.","was driving"],["The sun ___ (shine) when we left.","was shining"]]},
pp:{n:"Present perfect",r:"Lien entre passé et présent : expérience (ever, never), résultat visible maintenant, durée jusqu'à maintenant (since, for), just / already / yet. <b>have / has + participe passé</b>. Jamais avec une date précise (yesterday, in 2020 → past simple).",q:[
["I ___ (never / be) to Japan.","have never been"],["She ___ (already / finish) her homework.","has already finished"],["___ (you / ever / eat) sushi?","Have you ever eaten"],["We ___ (live) here since 2020.","have lived"],["He ___ (not / call) me yet.","hasn't called"],["They ___ (lose) their passports! They can't travel.","have lost"],["How long ___ (you / know) her?","have you known"],["I ___ (just / see) your message.","have just seen"]]},
ppc:{n:"Present perfect continuous",r:"Durée d'une action qui continue jusqu'à maintenant, ou activité récente qui laisse des traces. <b>have / has been + verbe-ing</b>. « I've been waiting for 40 minutes! »",q:[
["I ___ (wait) for you for 40 minutes!","have been waiting"],["She ___ (learn) English since September.","has been learning"],["How long ___ (you / work) here?","have you been working"],["It ___ (rain) all day.","has been raining"],["They ___ (not / sleep) well lately.","haven't been sleeping"],["You look tired. ___ (you / run)?","Have you been running"]]},
pastp:{n:"Past perfect",r:"Le passé avant le passé : une action terminée avant une autre action passée. <b>had + participe passé</b>. « When I arrived, the movie had already started. »",q:[
["When I arrived, the movie ___ (already / start).","had already started"],["She ___ (never / see) snow before she came to New York.","had never seen"],["We ___ (not / eat) anything, so we were starving.","hadn't eaten"],["He told me he ___ (lose) his phone.","had lost"],["___ (you / finish) before the teacher came?","Had you finished"],["By the time we got there, everyone ___ (leave).","had left"]]},
fut:{n:"Le futur",r:"<b>will</b> : décision sur le moment, promesse, prédiction. <b>going to</b> : intention déjà décidée, ou indice visible. <b>present continuous</b> : rendez-vous organisé. <b>will be + -ing</b> : en cours à un moment du futur. <b>will have + participe</b> : terminé avant un moment futur.",q:[
["Look at those clouds. It ___ (rain).","is going to rain"],["I'm tired. I think I ___ (go) to bed.","will go"],["We ___ (fly) to Paris next Friday, we already have the tickets.","are flying|are going to fly"],["Don't worry, I ___ (help) you.","will help"],["She ___ (start) a new job in January. She signed the contract.","is starting|is going to start"],["This time next week, I ___ (lie) on a beach.","will be lying"],["By June, I ___ (finish) my course.","will have finished"]]},
cond:{n:"Conditionnels",r:"<b>0</b> : if + présent, présent (vérité). <b>1</b> : if + présent, will (situation réelle). <b>2</b> : if + past, would + base (imaginaire). <b>3</b> : if + had + participe, would have + participe (regret passé). Jamais will ou would juste après if.",q:[
["If it rains, we ___ (stay) at home.","will stay"],["If I ___ (have) more money, I would travel more.","had"],["If I were you, I ___ (talk) to her.","would talk"],["If you heat ice, it ___ (melt).","melts"],["If she ___ (study) harder, she would have passed.","had studied"],["We ___ (not / miss) the train if we had left earlier.","wouldn't have missed"],["What ___ (you / do) if you won the lottery?","would you do"],["Unless you ___ (hurry), you'll be late.","hurry"]]},
pass:{n:"Voix passive",r:"<b>be au bon temps + participe passé</b>. On garde le temps de la phrase active : is built, was built, has been built, will be built, is being built, had been built.",q:[
["This bridge ___ (build) in 1883.","was built"],["English ___ (speak) all over the world.","is spoken"],["The results ___ (announce) tomorrow.","will be announced"],["My bag ___ (steal)! I can't find it anywhere.","has been stolen"],["The room ___ (clean) right now.","is being cleaned"],["The email ___ (not / send) yet.","hasn't been sent"],["The package ___ (deliver) before I got home.","had been delivered"]]},
b2:{n:"Niveau B2",r:"<b>Discours indirect</b> : on recule d'un temps (is → was, will → would, present perfect → past perfect). <b>wish + past</b> = regret sur le présent, <b>wish + had + participe</b> = regret sur le passé. <b>used to + base</b> = habitude passée qui n'existe plus.",q:[
["She said she ___ (be) tired.","was"],["He told me he ___ (call) me the next day.","would call"],["I wish I ___ (speak) English fluently.","spoke|could speak"],["I wish I ___ (not / say) that yesterday.","hadn't said"],["When I was a kid, I ___ (play) outside every day.","used to play"],["They asked me where I ___ (live).","lived"],["If only I ___ (know) the answer!","knew"],["She ___ (not / like) vegetables as a child, but now she loves them.","didn't use to like|used not to like"]]}
};
const DICT=["Could you tell me where the nearest subway station is?","I've been living in New York for almost three weeks now.","If I had known it was so cold, I would have brought a warmer jacket.","The class was cancelled because the teacher was sick.","She asked me whether I wanted to join them for dinner.","I'm not used to speaking English all day, but it's getting easier.","We should have booked the tickets earlier; now they're sold out.","Would you mind opening the window? It's really hot in here.","Despite the rain, thousands of people were waiting in line.","By the time I got to the station, the last train had already left.","It's the first time I've ever seen so many skyscrapers.","I'd rather stay in tonight and watch a movie.","He's been working on that project since last summer.","The museum is closed on Mondays, so let's go on Tuesday instead.","I wish I could understand native speakers when they talk fast.","They told us the flight would be delayed by two hours.","Whatever happens, don't forget to send me a message.","Unless we leave now, we're going to miss the beginning.","I've never been so tired in my whole life.","The more you practice, the more confident you'll become.","Honestly, I didn't expect the city to be this noisy.","Can you speak a little more slowly, please?","It turned out that the restaurant was fully booked.","I'm looking forward to seeing you next weekend."];
const TOPICS=["Describe your neighborhood in New York and how it's different from home.","Talk about a job you've had. What did you like and what was difficult?","What did you do last weekend? Give as many details as possible.","If you could live in any city in the world, which one would you choose and why?","Describe a person who has influenced you.","Talk about a mistake you made and what you learned from it.","What are the advantages and disadvantages of social media?","Explain a project you've worked on as a developer, to someone who doesn't code.","What would you change about your daily routine if you had more free time?","Describe your plans for next year.","Talk about a movie or series you've watched recently. Would you recommend it?","Do you think AI will change the way people work? Give examples.","Describe a typical day at Kaplan.","Tell a story about a trip that didn't go as planned.","What's the best advice you've ever received?","Compare life in Paris and life in New York.","Talk about a skill you'd like to learn and how you would do it.","Should students take a gap year? Give your opinion with arguments.","Describe your favorite food and how to prepare it.","What makes a good teacher?","Talk about something you've been doing a lot lately.","If you hadn't studied web development, what would you have done?","Describe a place you love to go when you need to relax.","What are your goals for the next five years?"];
const NW=10;
const PLAN=[
{p:1,g:"Present simple, present continuous, past simple + les 50 irréguliers",k:"past",e:"BBC 6 Minute English, avec transcript",o:"Te présenter, raconter ton week-end"},
{p:1,g:"Past continuous + present perfect (ever, never, just, already, yet)",k:"pp",e:"VOA Learning English",o:"Tes expériences, une histoire avec une interruption"},
{p:1,g:"Present perfect vs past simple + present perfect continuous",k:"ppc",e:"BBC 6 Minute English sans transcript",o:"Ton parcours d'études et de boulot",m:"Test EF SET pour te situer"},
{p:2,g:"Le futur (will, going to, présent continu) + past perfect",k:"fut",e:"All Ears English",o:"Tes projets, une histoire avec des retours en arrière"},
{p:2,g:"Conditionnels 0, 1 et 2",k:"cond",e:"Luke's English Podcast",o:"Conseils et situations imaginaires"},
{p:2,g:"Modaux (should, must, have to, might) + voix passive",k:"pass",e:"TED-Ed à vitesse normale",o:"Donner ton avis, expliquer un process",m:"Test EF SET de mi-parcours, viser B1+"},
{p:3,g:"Conditionnel 3 + wish / if only",k:"cond",e:"TED Talks",o:"Regrets et souhaits"},
{p:3,g:"Discours indirect + used to / get used to",k:"b2",e:"Interviews et podcasts natifs",o:"Rapporter une conversation, ta vie avant et maintenant"},
{p:3,g:"Connecteurs (although, despite, however), relatives, gérondif ou infinitif",k:"b2",e:"Contenu natif sans sous-titres",o:"Argumenter pour et contre en 3 min"},
{p:3,g:"Révision générale + examens blancs",k:"b2",e:"Contenu natif au choix",o:"Examen blanc à l'oral tous les jours",m:"Ton test !"}];
const LESSONS={
ps:{intro:"Le temps des habitudes et des choses vraies tout le temps. C'est le temps le plus utilisé en anglais, et celui où les francophones font le plus d'erreurs à cause du -s.",
use:[["Habitudes et routines","Ce que tu fais régulièrement, souvent avec une fréquence.","I go to the gym every Monday.","Je vais à la salle tous les lundis."],
["Vérités générales","Les faits, les lois de la nature, ce qui est toujours vrai.","Water boils at 100 degrees.","L'eau bout à 100 degrés."],
["Situations permanentes","Où tu vis, ce que tu fais dans la vie, ce qui ne change pas.","She works in a bank.","Elle travaille dans une banque."],
["Horaires et programmes","Les trains, les cours, les films : tout ce qui suit un horaire fixe.","The class starts at nine.","Le cours commence à 9h."],
["Verbes d'état","know, like, love, want, need, believe, understand, mean : ils restent au présent simple même pour maintenant.","I don't understand what you mean.","Je ne comprends pas ce que tu veux dire."]],
form:[["I / you / we / they work","I don't work","Do you work?"],["he / she / it works","She doesn't work","Does she work?"]],
extra:"<b>Orthographe du -s :</b> après s, sh, ch, x, o on ajoute <b>-es</b> (watch → watches, go → goes). Consonne + y devient <b>-ies</b> (study → studies). have devient <b>has</b>.<br><b>Place des adverbes :</b> avant le verbe (I <i>always</i> take the subway), mais après be (She is <i>always</i> late).",
marks:["always","usually","often","sometimes","rarely","never","every day","on Mondays","once a week","in the morning"],
traps:[["He work in a hospital.","He works in a hospital.","Avec he, she, it : toujours le -s. C'est l'erreur n°1."],["She doesn't works.","She doesn't work.","Le -s est déjà sur does, le verbe reste à la base."],["I am work every day.","I work every day.","On ne met pas am / is / are devant un verbe au présent simple."],["Do she like it?","Does she like it?","Question avec he, she, it : does."]],
vs:"<b>Present simple ou present continuous ?</b> « I work in a bank » c'est ton job, c'est stable. « I'm working from home today » c'est juste aujourd'hui, c'est temporaire. En français on dit « je travaille » dans les deux cas, en anglais non."},
pc:{intro:"Le temps de ce qui se passe en ce moment, ou de ce qui est temporaire. Si tu peux dire « je suis en train de », c'est souvent lui.",
use:[["En train de se passer maintenant","L'action est en cours au moment où tu parles.","She's talking on the phone right now.","Elle est au téléphone, là."],
["Situation temporaire","Vrai en ce moment, mais pas pour toujours.","I'm staying in New York for three weeks.","Je suis à New York pour trois semaines."],
["Changement en cours","Quelque chose qui évolue petit à petit.","My English is getting better.","Mon anglais s'améliore."],
["Futur déjà organisé","Un rendez-vous prévu, avec une date.","I'm meeting Sarah tomorrow.","Je vois Sarah demain."],
["Agacement avec always","Une habitude qui énerve.","He's always complaining!","Il se plaint tout le temps !"]],
form:[["I am ('m) working","I'm not working","Am I working?"],["he / she / it is ('s) working","She isn't working","Is she working?"],["you / we / they are ('re) working","They aren't working","Are they working?"]],
extra:"<b>Orthographe du -ing :</b> le -e final tombe (make → making). Verbe court consonne-voyelle-consonne : on double (run → running, sit → sitting, stop → stopping). -ie devient -ying (lie → lying).",
marks:["now","right now","at the moment","today","this week","currently","Look!","Listen!"],
traps:[["I'm knowing the answer.","I know the answer.","Les verbes d'état (know, like, want, need, understand) ne prennent presque jamais -ing."],["I working now.","I'm working now.","Ne jamais oublier am / is / are."],["I'm wanting a coffee.","I want a coffee.","want est un verbe d'état."]],
vs:"<b>Present continuous ou present simple ?</b> « What do you do? » = c'est quoi ton métier. « What are you doing? » = qu'est-ce que tu fais, là maintenant. Une question piège classique dans les tests."},
past:{intro:"Le temps du récit : une action terminée, à un moment fini du passé. Il correspond souvent au passé composé français, et c'est là que ça se complique.",
use:[["Action terminée, moment précis","On sait quand, et c'est fini.","I visited the MoMA yesterday.","J'ai visité le MoMA hier."],
["Suite d'actions","Pour raconter une histoire, étape par étape.","I woke up, had a coffee and left.","Je me suis réveillée, j'ai pris un café et je suis partie."],
["Habitude passée terminée","Ce que tu faisais avant et que tu ne fais plus.","When I was a kid, I played outside every day.","Quand j'étais petite, je jouais dehors tous les jours."],
["Situation passée","Un état qui n'est plus vrai.","I lived in Lyon for two years.","J'ai vécu à Lyon pendant deux ans (et plus maintenant)."]],
form:[["I / you / he / she / we / they worked","I didn't work","Did you work?"],["Irréguliers : went, saw, bought, had, took","I didn't go","Did you go?"],["be : I / he / she was, you / we / they were","I wasn't","Were you...?"]],
extra:"<b>Les irréguliers à connaître absolument :</b> go → went, see → saw, buy → bought, have → had, make → made, take → took, get → got, come → came, say → said, tell → told, think → thought, leave → left, find → found, give → gave, know → knew, feel → felt.<br><b>Prononciation du -ed :</b> /t/ après p, k, s, sh, ch (worked, stopped), /d/ en général (played, lived), /ɪd/ seulement après t et d (wanted, needed). On ne dit jamais « work-ed ».",
marks:["yesterday","last week","last year","two days ago","in 2020","when I was...","this morning (fini)"],
traps:[["I didn't went.","I didn't go.","Après did / didn't, le verbe revient à la base."],["Did you saw it?","Did you see it?","Même règle pour la question."],["I have seen him yesterday.","I saw him yesterday.","Moment fini (yesterday) = past simple, jamais present perfect."],["Ago three days.","Three days ago.","ago se met après la durée."]],
vs:"<b>Past simple ou present perfect ?</b> Si tu donnes ou sous-entends un moment fini (hier, en 2020, quand j'étais petite), c'est past simple. Si ça a un lien avec maintenant sans moment précis, c'est present perfect."},
pastc:{intro:"Le temps du décor et des actions interrompues. Il montre une action en cours à un moment du passé.",
use:[["En cours à un moment précis","Ce que tu étais en train de faire à une heure donnée.","At 8 pm I was having dinner.","À 20h, j'étais en train de dîner."],
["Action longue interrompue","L'action longue au past continuous, l'interruption au past simple.","I was walking home when it started to rain.","Je rentrais à pied quand il a commencé à pleuvoir."],
["Deux actions en parallèle","Avec while.","While I was cooking, he was watching TV.","Pendant que je cuisinais, il regardait la télé."],
["Décor d'une histoire","Pour planter l'ambiance.","The sun was shining and people were laughing.","Le soleil brillait et les gens riaient."]],
form:[["I / he / she / it was working","I wasn't working","Was she working?"],["you / we / they were working","They weren't working","Were you working?"]],
extra:"<b>Astuce :</b> <i>when</i> + action courte (past simple), <i>while</i> + action longue (past continuous). « While I was sleeping, the phone rang. »",
marks:["while","when","at 10 pm yesterday","all day yesterday","at that moment"],
traps:[["When I was a kid, I was playing outside every day.","When I was a kid, I used to play / I played outside every day.","L'imparfait d'habitude français ne se traduit PAS par le past continuous."],["I was buying a coat yesterday.","I bought a coat yesterday.","Action finie, sans interruption : past simple."],["I was knowing him.","I knew him.","Verbe d'état : pas de -ing."]],
vs:"<b>Imparfait français ≠ past continuous.</b> « Je jouais » peut être une habitude (I played / I used to play) ou une action en cours (I was playing). Demande-toi : c'était en cours à un moment précis ? Si oui, past continuous."},
pp:{intro:"LE temps qui pose problème aux francophones parce qu'il n'existe pas vraiment en français. Il fait le lien entre le passé et maintenant.",
use:[["Expérience de vie","Tu l'as fait (ou pas) dans ta vie, le moment n'a pas d'importance.","Have you ever been to London?","Tu es déjà allée à Londres ?"],
["Résultat visible maintenant","L'action est passée mais la conséquence est là.","I've lost my keys.","J'ai perdu mes clés (et je ne les ai toujours pas)."],
["Durée jusqu'à maintenant","Avec for et since : ça a commencé avant et ça continue.","I've lived here for two years.","J'habite ici depuis deux ans."],
["Action récente","Avec just, already, yet.","I've just seen your message.","Je viens de voir ton message."],
["Période pas encore finie","today, this week, this year : la période continue.","I've drunk three coffees today.","J'ai bu trois cafés aujourd'hui."]],
form:[["I / you / we / they have ('ve) worked","I haven't worked","Have you worked?"],["he / she / it has ('s) worked","She hasn't worked","Has she worked?"],["Participes irréguliers : been, done, gone, seen, eaten, written, taken","He hasn't eaten","Have you seen...?"]],
extra:"<b>for ou since ?</b> <b>for</b> + une durée (for three weeks, for two years). <b>since</b> + un point de départ (since Monday, since 2020, since I arrived).<br><b>yet</b> se met à la fin, dans les négations et questions (Have you finished yet?). <b>already</b> et <b>just</b> se mettent entre have et le participe.",
marks:["ever","never","just","already","yet","for","since","so far","recently","today","this week"],
traps:[["I live here since 2020.","I've lived here since 2020.","« Depuis » + présent en français = present perfect en anglais. Piège n°1 !"],["I have seen him yesterday.","I saw him yesterday.","Jamais de present perfect avec un moment fini."],["I'm here since Monday.","I've been here since Monday.","Même piège avec be."],["She has gone to Paris (elle est revenue).","She has been to Paris.","been = elle y est allée et revenue. gone = elle y est encore."]],
vs:"<b>Le test simple :</b> est-ce que je dis QUAND, avec un moment terminé ? Oui → past simple. Non, et ça a un lien avec maintenant → present perfect. « I've visited New York » (expérience) / « I visited New York in December » (moment précis)."},
ppc:{intro:"Le cousin du present perfect, mais qui insiste sur la durée ou sur l'activité elle-même.",
use:[["Durée d'une action qui continue","Ça a commencé avant, ça continue, et on insiste sur combien de temps.","I've been waiting for an hour!","Ça fait une heure que j'attends !"],
["Activité récente avec des traces","L'action vient de s'arrêter mais on voit le résultat.","You're out of breath. Have you been running?","T'es essoufflée. Tu as couru ?"],
["How long...?","La question type pour demander une durée.","How long have you been learning English?","Ça fait combien de temps que tu apprends l'anglais ?"]],
form:[["I / you / we / they have been working","I haven't been working","Have you been working?"],["he / she / it has been working","She hasn't been working","Has she been working?"]],
extra:"<b>Present perfect ou present perfect continuous ?</b> Résultat, quantité → present perfect : « I've written three emails ». Durée, activité → continuous : « I've been writing emails all morning ».",
marks:["for","since","how long","all day","all morning","lately","recently"],
traps:[["I've been knowing her for years.","I've known her for years.","Verbes d'état (know, like, have au sens posséder) : present perfect simple."],["I'm waiting since 2 pm.","I've been waiting since 2 pm.","Encore le piège du « depuis »."],["I've been reading three books.","I've read three books.","Quand tu comptes, c'est le present perfect simple."]],
vs:"Les deux sont souvent possibles avec live, work, study : « I've lived / I've been living here for two years ». Le continuous insiste juste un peu plus sur la durée."},
pastp:{intro:"Le passé du passé. Il sert à dire qu'une action s'est passée AVANT une autre action déjà passée. C'est le plus-que-parfait français.",
use:[["Une action avant une autre","La première action au past perfect, la deuxième au past simple.","When I arrived, the movie had already started.","Quand je suis arrivée, le film avait déjà commencé."],
["Expérience avant un moment passé","never ... before.","She had never seen snow before she came here.","Elle n'avait jamais vu de neige avant de venir ici."],
["Discours indirect","Pour rapporter ce que quelqu'un a dit sur le passé.","He told me he had lost his phone.","Il m'a dit qu'il avait perdu son téléphone."],
["Regrets","Avec if et wish.","I wish I had studied more.","J'aurais aimé travailler plus."]],
form:[["I / you / he / she / we / they had worked","I hadn't worked","Had you worked?"]],
extra:"<b>Compare :</b> « When I arrived, the movie <b>started</b> » = il a commencé au moment où je suis arrivée. « When I arrived, the movie <b>had started</b> » = il avait commencé avant, j'ai raté le début. Une seule petite différence, deux sens différents.",
marks:["before","after","by the time","already","never ... before","when","until"],
traps:[["When I arrived, everyone left.","When I arrived, everyone had left.","Si les gens étaient partis AVANT ton arrivée, c'est past perfect."],["I had went.","I had gone.","had + participe passé (3e colonne), pas le prétérit."]],
vs:"Pas besoin de past perfect quand l'ordre est déjà clair avec before ou after : « I had a shower before I went out » est correct. Il devient obligatoire quand l'ordre changerait le sens."},
fut:{intro:"En anglais, il n'y a pas UN futur, il y en a plusieurs, et chacun a son sens. Le choix dépend de quand et comment tu as pris ta décision.",
use:[["will : décision sur le moment","Tu décides en parlant.","It's cold. I'll close the window.","Il fait froid. Je vais fermer la fenêtre."],
["will : promesse, offre, prédiction","Une opinion sur le futur, souvent avec I think.","Don't worry, I'll help you. / I think it will rain.","T'inquiète, je vais t'aider. / Je pense qu'il va pleuvoir."],
["going to : intention déjà décidée","Tu avais déjà prévu avant de parler.","I'm going to study tonight.","Je vais réviser ce soir (c'était prévu)."],
["going to : indice visible","Tu vois que ça va arriver.","Look at those clouds. It's going to rain.","Regarde ces nuages, il va pleuvoir."],
["Present continuous : rendez-vous","C'est organisé, avec une date et souvent un billet.","I'm flying to Paris on Friday.","Je prends l'avion pour Paris vendredi."],
["will be + -ing / will have + participe","En cours à un moment futur / terminé avant un moment futur.","This time tomorrow I'll be taking my test. By June, I'll have finished.","Demain à cette heure je serai en train de passer mon test. D'ici juin, j'aurai fini."]],
form:[["I / you / he / she will ('ll) go","I won't go","Will you go?"],["I am going to go / she is going to go","I'm not going to go","Are you going to go?"]],
extra:"<b>Règle d'or :</b> après <b>when, if, as soon as, before, after, until</b>, on met le PRÉSENT, pas will. « When I <b>arrive</b>, I'll call you. » Alors qu'en français on dit « quand j'arriverai ».",
marks:["tomorrow","next week","soon","in two days","tonight","I think","probably","by June"],
traps:[["When I will arrive, I'll call you.","When I arrive, I'll call you.","Jamais will après when / if."],["I will to go.","I will go.","Jamais de to après will."],["I go to Paris tomorrow (c'est prévu).","I'm going to Paris tomorrow.","Pour un projet perso, present continuous ou going to."]],
vs:"<b>will ou going to ?</b> Le téléphone sonne : « I'll get it! » (décidé à l'instant). Ta pote te demande tes plans : « I'm going to visit Brooklyn » (déjà décidé)."},
cond:{intro:"Les phrases avec if. Il y a 4 types, et chacun a SA combinaison de temps fixe. Une fois que tu as la formule, c'est mécanique.",
use:[["Type 0 : vérité générale","if + présent, présent. C'est toujours vrai.","If you heat ice, it melts.","Si on chauffe de la glace, elle fond."],
["Type 1 : situation réelle possible","if + présent, will + base. Ça peut vraiment arriver.","If it rains, I'll stay home.","S'il pleut, je resterai à la maison."],
["Type 2 : situation imaginaire","if + past simple, would + base. Peu probable ou pas vrai maintenant.","If I had more money, I would travel more.","Si j'avais plus d'argent, je voyagerais plus."],
["Type 3 : regret sur le passé","if + had + participe, would have + participe. C'est trop tard.","If I had studied, I would have passed.","Si j'avais révisé, j'aurais réussi."],
["Mixte : passé → présent","if + had + participe, would + base.","If I had learned English as a kid, I would be fluent now.","Si j'avais appris l'anglais petite, je serais bilingue maintenant."]],
form:[["Type 1 : If + present, will + base","If it doesn't rain, ...","What will you do if...?"],["Type 2 : If + past, would ('d) + base","I wouldn't go","What would you do if...?"],["Type 3 : If + had + pp, would have + pp","I wouldn't have gone","What would you have done if...?"]],
extra:"<b>Bonne nouvelle :</b> les temps correspondent au français ! « Si j'<b>avais</b> » (imparfait) = If I <b>had</b> (past). « Si j'<b>avais eu</b> » = If I <b>had had</b>.<br><b>If I were you :</b> avec be au type 2, on peut dire were à toutes les personnes. <b>unless</b> = if not (Unless you hurry = If you don't hurry).",
marks:["if","unless","as long as","what if","I'd","If I were you"],
traps:[["If I would have money, I would travel.","If I had money, I would travel.","Jamais would juste après if."],["If it will rain, I'll stay.","If it rains, I'll stay.","Jamais will juste après if."],["If I would have known...","If I had known...","Type 3 : had + participe après if."]],
vs:"La virgule n'est nécessaire que quand la phrase commence par if : « If it rains, I'll stay » / « I'll stay if it rains »."},
pass:{intro:"La voix passive sert quand l'action est plus importante que celui qui la fait, ou quand on ne sait pas qui l'a faite. Très utilisée à l'écrit et dans les tests.",
use:[["On ne sait pas qui","Ou ce n'est pas important.","My bag has been stolen!","On m'a volé mon sac !"],
["L'action compte plus","Infos, histoire, sciences, process.","This bridge was built in 1883.","Ce pont a été construit en 1883."],
["Avec by","Pour préciser qui l'a fait.","The book was written by a French author.","Le livre a été écrit par un auteur français."],
["Traduire « on »","Le « on » français devient souvent un passif.","I was told the class was cancelled.","On m'a dit que le cours était annulé."]],
form:[["Présent : is made / are made","is not made","Is it made...?"],["Présent continu : is being made","isn't being made","Is it being made?"],["Past simple : was made / were made","wasn't made","Was it made?"],["Present perfect : has been made","hasn't been made","Has it been made?"],["Past perfect : had been made","hadn't been made","Had it been made?"],["Futur : will be made","won't be made","Will it be made?"],["Modal : can / must / should be made","can't be made","Can it be made?"]],
extra:"<b>La formule unique :</b> be au même temps que la phrase active + participe passé. Tu conjugues juste be.<br><b>have something done :</b> pour un service que quelqu'un fait pour toi. « I had my hair cut » = je me suis fait couper les cheveux.",
marks:["by","is made","was built","has been","will be","It is said that"],
traps:[["The bridge built in 1883.","The bridge was built in 1883.","Ne jamais oublier be."],["The email has been sended.","The email has been sent.","Le participe irrégulier compte aussi ici."],["I cut my hair (chez le coiffeur).","I had my hair cut.","Si quelqu'un l'a fait pour toi : have something done."]],
vs:"Active : « Someone cleans the room every day. » Passive : « The room is cleaned every day. » Même temps (présent), on change juste le point de vue."},
b2:{intro:"Les structures qui font passer un B1 à un B2 : le discours indirect, les regrets avec wish, et les habitudes du passé. Ce sont elles qui font la différence à l'oral et à l'écrit.",
use:[["Discours indirect : say / tell","Pour rapporter ce que quelqu'un a dit. tell + une personne, say sans personne.","She said she was tired. / He told me he would call.","Elle a dit qu'elle était fatiguée. / Il m'a dit qu'il appellerait."],
["Questions rapportées","Ordre normal sujet + verbe, plus de do / did.","He asked me where I lived.","Il m'a demandé où j'habitais."],
["wish + past : regret présent","Tu aimerais que ce soit différent maintenant.","I wish I spoke English fluently.","J'aimerais parler anglais couramment."],
["wish + had + participe : regret passé","Tu regrettes quelque chose de fait ou pas fait.","I wish I hadn't said that.","Je regrette d'avoir dit ça."],
["used to : habitude passée finie","Ce que tu faisais avant, plus maintenant.","I used to live in Lyon.","Avant, j'habitais à Lyon."],
["be / get used to + -ing","Être habitué / s'habituer à quelque chose.","I'm getting used to speaking English all day.","Je m'habitue à parler anglais toute la journée."]],
form:[["Discours direct → indirect","\"I am tired\" → she said she was tired","\"I will call\" → he said he would call"],["\"I have finished\" → she said she had finished","\"I can come\" → he said he could come","\"Do you like it?\" → she asked if I liked it"],["used to / didn't use to + base","I didn't use to like coffee","Did you use to...?"]],
extra:"<b>Le recul des temps (backshift) :</b> présent → passé, present perfect et past simple → past perfect, will → would, can → could. On recule d'un cran parce que c'est rapporté.<br><b>If only</b> = wish en plus fort : « If only I knew! »",
marks:["said that","told me that","asked if","asked whether","I wish","If only","used to","be used to","get used to"],
traps:[["He said me that...","He told me that... / He said that...","said ne prend pas de personne directement."],["He asked me where did I live.","He asked me where I lived.","Pas de did dans une question rapportée."],["I'm used to speak English.","I'm used to speaking English.","be used to + -ing (to est une préposition ici)."],["I wish I can speak.","I wish I could speak.","Après wish, on recule : can → could."]],
vs:"<b>used to ou be used to ?</b> « I used to work at night » = avant, je travaillais la nuit. « I'm used to working at night » = j'ai l'habitude de travailler la nuit. Une petite lettre, deux sens totalement différents."}
};
const PHASES={1:["Solidifier le B1","semaines 1 à 3"],2:["Passer B1+","semaines 4 à 6"],3:["Monter au B2","semaines 7 à 10"]};
const TASKS=[
{id:"conj",t:"Conjugaison",d:"30 phrases sur le temps de la semaine",m:20,go:"#conjugaison"},
{id:"dict",t:"Dictées",d:"10 dictées dans l'onglet Écoute",m:15,go:"#ecoute"},
{id:"pod",t:"Podcast ou vidéo",d:"Un épisode de la ressource de la semaine, puis réécoute 5 min en répétant",m:25,go:"#ecoute"},
{id:"oral",t:"Oral",d:"2 sujets de 2 min, corrigés, puis shadowing des versions modèles",m:30,go:"#oral"},
{id:"words",t:"Carnet de mots",d:"5 mots ou expressions entendus aujourd'hui",m:10},
{id:"talk",t:"Parler à un vrai humain",d:"Une vraie conversation : prof, camarade, serveur, n'importe qui",m:20}];

/* ---------- state ---------- */
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const parse=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const blank=()=>({v:1,start:today(),days:{},stats:{},errs:[],words:[],weeks:[],oral:0,extra:{}});
let S=blank();
const PKEY="b2profile";
let PID=null,PROF=null,PROFS=[];
const cacheKey=()=>"b2state_"+PID;
let ref=null,loaded=false,saveT=null;
const putState=(st,keepalive)=>fetch("/api/state/"+PID,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(st),keepalive:!!keepalive}).then(r=>{if(!r.ok)throw new Error("save "+r.status)});
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function save(){
  if(!PID)return;
  try{localStorage.setItem(cacheKey(),JSON.stringify(S))}catch(e){}
  if(!ref||!loaded)return;
  clearTimeout(saveT);saveT=setTimeout(()=>{saveT=null;ref.set(JSON.parse(JSON.stringify(S))).then(()=>{$("sync").textContent="Progression synchronisée."}).catch(()=>{$("sync").textContent="Sauvegarde en ligne impossible pour l'instant, gardée sur cet appareil."})},1200);
}
function flush(){if(!saveT||!ref||!loaded)return;clearTimeout(saveT);saveT=null;putState(S,true).catch(()=>{})}
addEventListener("pagehide",flush);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flush();else if(PID)refreshProfiles()});
function day(){const k=today();return S.days[k]||(S.days[k]={t:{},n:0})}
function daysLeft(){return Math.round((parse(S.exam||"2027-03-05")-parse(today()))/864e5)}
function weekOf(st){return Math.max(1,Math.min(NW,Math.floor((parse(today())-parse(st.start||today()))/864e5/7)+1))}
function week(){return weekOf(S)}
function streak(){return streakOf(S)}
function streakOf(st){const days=st.days||{};let n=0,d=parse(today());const act=k=>{const x=days[k];return x&&(x.n>0||Object.values(x.t||{}).some(Boolean))};const key=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(!act(key(d)))d.setDate(d.getDate()-1);while(act(key(d))){n++;d.setDate(d.getDate()-1)}return n}

/* ---------- header ---------- */
const MOTS=["Small steps every day. The skyline doesn't build itself.","You don't need perfect English. You need daily English.","Every mistake today is one you won't make next month.","Speak first, polish later.","Ten minutes of listening beats zero minutes of worrying.","New York is your classroom. Use it.","B2 is just B1 with more practice.","Your future self is going to thank you for today.","Confidence comes from repetition, not from talent.","One more sentence. Then one more."];
const LVL=["Rookie","Explorer","Talker","Storyteller","Debater","Fluent-ish","B2 ready"];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function addXP(n){S.xp=(S.xp||0)+n;const dx=day();dx.xp=(dx.xp||0)+n;const before=Math.floor((S.xp-n)/400),after=Math.floor(S.xp/400);if(after>before){toast("Niveau "+(after+1)+" débloqué : "+LVL[Math.min(after,LVL.length-1)]+" !");confetti()}}
let tT=null;function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>t.classList.remove("on"),2600)}
function confetti(){
  if(reduce)return;const c=$("conf"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;
  const cols=["#ff6a45","#ffd23f","#ff9ec4","#7fd6ff","#ffffff"];
  const P=Array.from({length:140},()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:Math.random()*-12-4,s:Math.random()*7+4,c:cols[Math.floor(Math.random()*5)],r:Math.random()*6}));
  let f=0;(function step(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++f<110)requestAnimationFrame(step);else x.clearRect(0,0,c.width,c.height)})();
}
function drawSky(){
  $("sky").innerHTML=skySVG(S,"h");
  const k=S.weeks.filter(x=>x<=NW).length;$("skyl").textContent=k+" fenêtre"+(k>1?"s":"")+" allumée"+(k>1?"s":"")+" sur "+NW+" · la tour, c'est toi";
}
function skySVG(st,uid){
  const weeks=st.weeks||[];
  let sd=7;const r=()=>(sd=(sd*9301+49297)%233280)/233280;
  let g=`<defs><linearGradient id="skyg${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1033" stop-opacity="0"/><stop offset=".45" stop-color="#5a2153"/><stop offset=".85" stop-color="#ff7a4d"/><stop offset="1" stop-color="#ffb46b"/></linearGradient></defs><rect width="1200" height="300" fill="url(#skyg${uid})"/><circle cx="880" cy="262" r="74" fill="#ffc77a" opacity=".9"/>`;
  for(let i=0;i<40;i++)g+=`<circle cx="${(r()*1200).toFixed(0)}" cy="${(r()*110).toFixed(0)}" r="${(r()*1.4+.4).toFixed(1)}" fill="#fff" opacity="${(r()*.6+.2).toFixed(2)}"/>`;
  const back=[[0,70,150],[60,90,120],[140,60,175],[190,80,140],[260,70,190],[320,90,130],[400,60,160],[450,80,205],[520,40,150],[660,40,165],[690,70,195],[750,90,135],[830,60,180],[880,80,150],[950,70,200],[1010,90,140],[1090,60,170],[1140,60,130]];
  back.forEach(([bx,bw,bh])=>{g+=`<rect x="${bx}" y="${300-bh}" width="${bw}" height="${bh}" fill="#2a1745"/>`;for(let wy=300-bh+12;wy<290;wy+=16)for(let wx=bx+8;wx<bx+bw-10;wx+=14)if(r()<.16)g+=`<rect x="${wx}" y="${wy}" width="6" height="7" fill="#ffd99a" opacity="${(r()*.5+.3).toFixed(2)}"/>`});
  const front=[[20,110,95],[120,80,120],[210,100,85],[330,90,110],[430,90,95],[700,100,105],[790,80,130],[900,110,90],[1000,90,115],[1100,100,95]];
  front.forEach(([bx,bw,bh])=>g+=`<rect x="${bx}" y="${300-bh}" width="${bw}" height="${bh}" fill="#120a22"/>`);
  g+=`<polygon points="600,14 604,60 596,60" fill="#120a22"/><rect x="580" y="58" width="40" height="22" fill="#120a22"/><rect x="560" y="78" width="80" height="16" fill="#120a22"/><rect x="535" y="92" width="130" height="208" fill="#120a22"/>`;
  g+=`<text x="600" y="10" text-anchor="middle" fill="#ffd23f" font-family="Space Grotesk" font-weight="700" font-size="15">B2</text>`;
  const w=weekOf(st);
  for(let n=1;n<=NW;n++){const row=Math.floor((n-1)/2),col=(n-1)%2,wx=col?605:550,wy=262-row*38;const done=weeks.includes(n),now=n===w&&!done;
    g+=`<rect class="${now?"now":""}" x="${wx}" y="${wy}" width="45" height="26" rx="2" fill="${done?"#ffd23f":now?"#ffffff":"#2e2050"}"><title>Semaine ${n}${done?" validée":""}</title></rect>`}
  g+=`<rect y="292" width="1200" height="8" fill="#1d1033"/>`;
  return g;
}
function head(){
  const nm=(PROF&&PROF.name)||S.name;$("hiName").textContent=nm?"Hey "+nm+",":"Hey there,";
  renderDuoLine();
  const w=week(),d=day(),done=TASKS.filter(t=>d.t[t.id]).length,pct=Math.round(done/TASKS.length*100);
  $("eyebrow").textContent="Semaine "+w+" sur "+NW+(daysLeft()>=0?" · J-"+daysLeft()+" avant ton test":" · test passé");
  const doy=Math.floor((parse(today())-new Date(new Date().getFullYear(),0,0))/864e5);$("mot").textContent=MOTS[doy%MOTS.length];
  $("ringFg").style.strokeDashoffset=(314.16*(1-done/TASKS.length)).toFixed(1);$("ringTxt").textContent=pct+"%";
  $("ringTitle").textContent=done===TASKS.length?"Journée bouclée !":done?"Continue comme ça":"Séance du jour";
  $("ringSub").textContent=done+" tâche"+(done>1?"s":"")+" sur "+TASKS.length+" · environ 2h";
  const nx=TASKS.find(t=>!d.t[t.id]);const cta=$("cta");
  if(nx){cta.textContent="Prochaine étape : "+nx.t+" ("+nx.m+" min) →";cta.href=nx.go||"#today"}else{cta.textContent="Bonus : un sujet d'oral de plus →";cta.href="#oral"}
  const xp=S.xp||0,lv=Math.floor(xp/400);$("lvlName").textContent="Niveau "+(lv+1)+" · "+LVL[Math.min(lv,LVL.length-1)];$("lvlXp").textContent=(xp%400)+" / 400 XP";$("xpFill").style.width=(xp%400)/4+"%";
  $("kStreak").textContent=streak();
  let ok=0,n=0;for(const s of Object.values(S.stats)){ok+=s.ok;n+=s.n}
  $("kAcc").textContent=n?Math.round(ok/n*100)+"%":"–";$("kSpeak").textContent=S.oral||0;
  drawSky();
  if(done===TASKS.length&&!d.cele){d.cele=true;addXP(50);save();confetti();toast("Séance du jour terminée, +50 XP. Proud of you!")}
}
function renderHeat(){$("heat").innerHTML=heatHTML(S)}
function heatHTML(st){
  const days=st.days||{},out=[],d0=parse(today());
  for(let i=34;i>=0;i--){const d=new Date(d0);d.setDate(d.getDate()-i);const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");const x=days[k];const c=x?Object.values(x.t||{}).filter(Boolean).length:0;out.push(`<i class="${c>=5?"a3":c>=3?"a2":c>=1?"a1":""} ${i===0?"td":""}" title="${k} : ${c} tâche(s)"></i>`)}
  return out.join("");
}

/* ---------- today ---------- */
function renderToday(){
  const d=day(),w=PLAN[week()-1];
  $("todayDate").textContent=new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})+" · semaine "+week()+" · environ 2h";
  $("tasks").innerHTML=TASKS.map(t=>`<label class="task ${d.t[t.id]?"done":""}"><input type="checkbox" data-t="${t.id}" ${d.t[t.id]?"checked":""}><div><b>${t.t}</b><span class="small">${t.d}</span>${t.go?` · <a href="${t.go}" class="small">y aller</a>`:""}</div><span class="min">${t.m} min</span></label>`).join("");
  $("weekFocus").innerHTML=`<b>${esc(w.g)}</b><br><span class="small">Écoute : ${esc(w.e)}<br>Oral : ${esc(w.o)}${w.m?"<br>Objectif : "+esc(w.m):""}</span>`;
  renderHeat();$("wordList").innerHTML=S.words.slice().reverse().slice(0,30).map((x,i)=>`<li><span><b>${esc(x.en)}</b> · ${esc(x.fr)}</span><button class="x" data-w="${S.words.length-1-i}" aria-label="Supprimer">✕</button></li>`).join("")||'<li class="small">Rien pour l\'instant.</li>';
}
$("tasks").addEventListener("change",e=>{const id=e.target.dataset.t;if(!id)return;day().t[id]=e.target.checked;if(e.target.checked){addXP(15);toast("+15 XP")}save();renderToday();head()});
$("wordForm").addEventListener("submit",e=>{e.preventDefault();const en=$("wEn").value.trim();if(!en)return;S.words.push({en,fr:$("wFr").value.trim(),d:today()});$("wEn").value="";$("wFr").value="";const n=S.words.filter(x=>x.d===today()).length;if(n>=5)day().t.words=true;addXP(5);save();renderToday();head();$("wEn").focus()});
$("wordList").addEventListener("click",e=>{const i=e.target.dataset.w;if(i==null)return;S.words.splice(+i,1);save();renderToday()});
$("goConj").addEventListener("click",()=>{location.hash="conjugaison";pickTense(PLAN[week()-1].k)});

/* ---------- conjugaison ---------- */
let cur="ps",q=null,answered=false,sess=0,combo=0;
const keys=["mix","err",...Object.keys(TENSES)];
function bank(k){return TENSES[k].q.concat((S.extra[k]||[]).map(x=>[x.s,x.a,x.why]))}
function norm(s){return s.toLowerCase().replace(/[’`]/g,"'").replace(/\bcant\b/g,"cannot").replace(/\bwont\b/g,"will not").replace(/\b(has|have|had|does|do|did|is|are|was|were|would|could|should)nt\b/g,"$1 not").replace(/can't/g,"cannot").replace(/won't/g,"will not").replace(/n't/g," not").replace(/'re/g," are").replace(/'ve/g," have").replace(/'ll/g," will").replace(/'m/g," am").replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim()}
function variants(s){let v=[norm(s)];for(const[a,b]of[["'s",[" is"," has"]],["'d",[" had"," would"]]])v=v.flatMap(x=>x.includes(a)?b.map(r=>x.split(a).join(r)):[x]);return v.map(x=>x.replace(/\s+/g," ").trim())}
function renderTenses(){$("tenseBtns").innerHTML=keys.map(k=>`<button class="${k===cur?"on":""}" data-k="${k}">${k==="mix"?"Tout mélanger":k==="err"?"Mes erreurs ("+S.errs.length+")":TENSES[k].n}</button>`).join("")}
function newQ(){
  renderTenses();answered=false;$("qFb").className="fb";$("qIn").value="";
  let k=cur,item;
  if(cur==="err"&&S.errs.length){const e=S.errs[Math.floor(Math.random()*S.errs.length)];k=e.k;item=[e.s,e.a,e.why]}
  else{if(cur==="mix"||cur==="err")k=Object.keys(TENSES)[Math.floor(Math.random()*11)];const b=bank(k);let i=Math.floor(Math.random()*b.length);if(q&&b[i][0]===q.s&&b.length>1)i=(i+1)%b.length;item=b[i]}
  q={k,s:item[0],a:item[1],why:item[2]||""};
  $("qMeta").textContent=TENSES[k].n;
  $("qText").innerHTML=esc(q.s).replace("___",'<span class="blank"></span>');
  $("ruleTitle").textContent=TENSES[k].n;$("ruleText").innerHTML=TENSES[k].r;
  $("qCount").textContent=sess?sess+" / 30 aujourd'hui":"";
  $("qBtn").textContent="Vérifier";$("qIn").focus({preventScroll:true});
}
function check(){
  if(answered){newQ();return}
  const v=$("qIn").value.trim();if(!v)return;
  const goods=q.a.split("|"),mine=variants(v),ok=goods.some(g=>mine.includes(norm(g)));
  answered=true;sess++;addXP(ok?10:2);combo=ok?combo+1:0;if(combo&&combo%5===0){toast(combo+" bonnes réponses d'affilée, on fire !");if(combo%10===0)confetti()}if(sess===30)toast("30 phrases faites, tâche validée !");const st=S.stats[q.k]||(S.stats[q.k]={ok:0,n:0});st.n++;if(ok)st.ok++;
  day().n=(day().n||0)+1;if(sess>=30)day().t.conj=true;
  const ei=S.errs.findIndex(e=>e.s===q.s);
  if(!ok&&ei<0){S.errs.push({k:q.k,s:q.s,a:q.a,why:q.why});if(S.errs.length>60)S.errs.shift()}
  if(ok&&ei>=0&&cur==="err")S.errs.splice(ei,1);
  const fb=$("qFb");fb.className="fb "+(ok?"ok":"ko");
  fb.innerHTML=`<b>${ok?"Bien joué !":"Pas tout à fait."}</b><p>${esc(q.s.replace("___",goods[0]))}</p>${q.why?`<p class="small">${esc(q.why)}</p>`:""}`;
  $("qBtn").textContent="Suivante";save();head();renderBars();
}
$("qForm").addEventListener("submit",e=>{e.preventDefault();check()});
$("qSkip").addEventListener("click",newQ);
$("tenseBtns").addEventListener("click",e=>{const k=e.target.dataset.k;if(!k)return;pickTense(k)});
function showLesson(k){
  const L=LESSONS[k],T=TENSES[k];if(!L){newQ();return}
  lessonK=k;renderTenses();
  const ex=[];
  let o=`<div class="lhead"><span class="eb">Leçon</span><h3>${T.n}</h3><p>${L.intro}</p></div>`;
  o+=`<div><h3 style="margin-bottom:12px">Quand l'utiliser</h3><div class="uses">`+L.use.map(u=>{ex.push(u[2]);return `<div class="use"><h4>${u[0]}</h4><span class="small" style="font-size:14px">${u[1]}</span><div class="ex"><button class="spk" data-ex="${ex.length-1}" aria-label="Écouter l'exemple">▶</button><div><b>${esc(u[2])}</b><br><span class="small">${esc(u[3])}</span></div></div></div>`}).join("")+`</div></div>`;
  o+=`<div class="card"><h3>Comment le construire</h3><div class="scroll"><table class="ftab stack"><thead><tr><th>Affirmatif</th><th>Négatif</th><th>Question</th></tr></thead><tbody>`+L.form.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")+`</tbody></table></div><p class="rule" style="margin:14px 0 0">${L.extra}</p></div>`;
  o+=`<div class="grid2"><div class="card"><h3>Les pièges pour les francophones</h3>`+L.traps.map(t=>`<div class="trap"><s>${esc(t[0])}</s><span class="rt">${esc(t[1])}</span><span class="why">${esc(t[2])}</span></div>`).join("")+`</div><div><div class="card"><h3>Les mots qui l'annoncent</h3><div class="chips">${L.marks.map(m=>`<span>${esc(m)}</span>`).join("")}</div></div><div class="card" style="margin-top:18px"><h3>À ne pas confondre</h3><p class="rule" style="margin:0">${L.vs}</p></div></div></div>`;
  o+=`<div class="lgo"><button class="yel" id="lGo">J'ai compris, je m'entraîne →</button></div>`;
  const el=$("lesson");el.innerHTML=o;el.classList.remove("hidden");$("exo").classList.add("hidden");
  el._ex=ex;el.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
}
let lessonK=null;
$("lesson").addEventListener("click",e=>{
  const b=e.target.closest(".spk");if(b){speak($("lesson")._ex[+b.dataset.ex],0.9);return}
  if(e.target.id==="lGo"){S.seen=S.seen||{};if(!S.seen[lessonK]){S.seen[lessonK]=true;addXP(20);toast("Leçon lue, +20 XP")}save();head();$("lesson").classList.add("hidden");$("exo").classList.remove("hidden");if(cur!==lessonK&&cur!=="mix"&&cur!=="err")cur=lessonK;if(!q||q.k!==lessonK||cur!=="mix")newQ();$("exo").scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})}
});
$("qLesson").addEventListener("click",()=>showLesson(q.k));
function pickTense(k){cur=k;q=null;$("lesson").classList.add("hidden");$("exo").classList.remove("hidden");if(TENSES[k]&&!(S.seen||{})[k])showLesson(k);else newQ()}

function renderBars(){$("bars").innerHTML=Object.keys(TENSES).map(k=>{const s=S.stats[k];const p=s&&s.n?Math.round(s.ok/s.n*100):0;return `<div class="b"><span>${TENSES[k].n}</span><span class="t"><i style="width:${p}%"></i></span><span class="small">${s&&s.n?p+" %":"–"}</span></div>`}).join("")}

/* ---------- dictées ---------- */
let tts=null,dIdx=0,dRate=1;
function pickD(){const all=DICT.concat(S.extra.dict||[]);dIdx=Math.floor(Math.random()*all.length);$("dIn").value="";$("dRes").classList.add("hidden");$("dMeta").textContent="Phrase "+(dIdx+1)+" sur "+all.length;return all}
const dSent=()=>DICT.concat(S.extra.dict||[])[dIdx];
function speak(text,rate){
  if(tts)return tts.speak(text,{language:"en",rate}).catch(()=>{});
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=rate*0.95;speechSynthesis.speak(u)}catch(e){$("dNoVoice").classList.remove("hidden")}
}
$("dPlay").addEventListener("click",()=>{dRate=1;speak(dSent(),1)});
$("dSlow").addEventListener("click",()=>{speak(dSent(),0.75)});
$("dNext").addEventListener("click",pickD);
function words(s){return s.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean)}
$("dForm").addEventListener("submit",e=>{
  e.preventDefault();const a=words(dSent()),b=words($("dIn").value);if(!b.length)return;
  const L=Array.from({length:a.length+1},()=>new Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  let i=0,j=0,out=[];
  while(i<a.length||j<b.length){
    if(i<a.length&&j<b.length&&a[i]===b[j]){out.push(`<span class="g">${esc(a[i])}</span>`);i++;j++}
    else if(j<b.length&&(i>=a.length||L[i][j+1]>=L[i+1][j])){out.push(`<span class="r">${esc(b[j])}</span>`);j++}
    else{out.push(`<span class="m">${esc(a[i])}</span>`);i++}
  }
  $("dScore").textContent=Math.round(L[0][0]/a.length*100)+" %";$("dDiff").innerHTML=out.join(" ");$("dOrig").textContent=dSent();
  $("dRes").classList.remove("hidden");
  const sc=L[0][0]/a.length;addXP(5+Math.round(sc*10));if(sc===1)toast("Dictée parfaite !");const d=day();d.dict=(d.dict||0)+1;d.n=(d.n||0)+1;if(d.dict>=10)d.t.dict=true;save();head();
});

/* ---------- oral ---------- */
let dict=null,tIv=null,tLeft=120,listening=false;
function newTopic(){$("oTopic").textContent=TOPICS[Math.floor(Math.random()*TOPICS.length)];$("oIn").value="";resetTimer()}
function resetTimer(){clearInterval(tIv);tIv=null;tLeft=120;$("oTimer").textContent="2:00"}
function startTimer(){if(tIv)return;tIv=setInterval(()=>{tLeft--;$("oTimer").textContent=Math.floor(Math.max(tLeft,0)/60)+":"+String(Math.max(tLeft,0)%60).padStart(2,"0");if(tLeft<=0){clearInterval(tIv);tIv=null;if(dict&&listening)dict.stop().catch(()=>{})}},1000)}
$("oNew").addEventListener("click",newTopic);
$("oTime").addEventListener("click",()=>tIv?resetTimer():startTimer());
$("oMic").addEventListener("click",()=>{
  if(!dict)return;
  if(listening){dict.stop().catch(()=>{});return}
  dict.start().catch(e=>{$("oMsg").textContent=e&&e.code==="not_granted"?"Micro refusé, tu peux taper ta réponse.":"Le micro n'a pas démarré, réessaie."});
  startTimer();
});
$("oFix").addEventListener("click",async()=>{
  const txt=$("oIn").value.trim();
  if(!sample){$("oMsg").textContent="La correction par Claude n'est pas dispo dans cette vue.";return}
  if(txt.split(/\s+/).length<8){$("oMsg").textContent="Dis ou écris au moins quelques phrases d'abord.";return}
  $("oMsg").textContent="Claude corrige…";$("oFix").disabled=true;
  try{
    const r=await sample.json({kind:"oral",topic:$("oTopic").textContent,text:txt});
    S.oral=(S.oral||0)+1;addXP(40);toast("+40 XP pour ton oral");day().t.oral=true;day().n=(day().n||0)+1;save();head();
    const o=$("oOut");o.textContent="";
    const c1=document.createElement("div");c1.className="card";
    c1.innerHTML='<div class="row" style="justify-content:space-between"><h3 style="margin:0">Ta version corrigée</h3><span class="lvl"></span></div><p></p>';
    c1.querySelector(".lvl").textContent="Niveau estimé : "+(r.level||"?");c1.querySelector("p").textContent=r.corrected||"";
    const c2=document.createElement("div");c2.className="card";c2.innerHTML="<h3>Tes erreurs</h3>";
    (r.errors||[]).forEach(e=>{const d=document.createElement("div");d.className="err";d.innerHTML="<s></s> → <b></b><div class='small'></div>";d.querySelector("s").textContent=e.wrong;d.querySelector("b").textContent=e.right;d.querySelector(".small").textContent=e.why;c2.appendChild(d)});
    if(!(r.errors||[]).length)c2.insertAdjacentHTML("beforeend","<p>Aucune erreur importante, bravo.</p>");
    const c3=document.createElement("div");c3.className="card";c3.innerHTML='<div class="row" style="justify-content:space-between"><h3 style="margin:0">Version modèle B2</h3><button class="yel">▶ Écouter et répéter</button></div><p></p><ul></ul>';
    c3.querySelector("p").textContent=r.model||"";(r.tips||[]).forEach(t=>{const li=document.createElement("li");li.textContent=t;c3.querySelector("ul").appendChild(li)});
    c3.querySelector("button").addEventListener("click",()=>speak(r.model||"",0.9));
    o.append(c1,c2,c3);$("oMsg").textContent="";
    if(innerWidth<860)c1.scrollIntoView({behavior:"smooth"});
  }catch(e){$("oMsg").textContent=e&&e.code==="daily_limit"?"Limite de corrections atteinte pour aujourd'hui, reviens demain.":e&&e.code==="rate_limited"?(e.error||"Trop de demandes, réessaie dans une minute."):e&&e.code==="not_granted"?"Accès à Claude refusé.":"La correction a échoué, réessaie."}
  $("oFix").disabled=false;
});

/* ---------- génération d'exos ---------- */
$("qMore").addEventListener("click",async()=>{
  if(!sample)return;let k=q.k;$("qGenMsg").textContent="Claude prépare 10 phrases…";$("qMore").disabled=true;
  const ex=bank(k).slice(0,3).map(x=>x[0]+" -> "+x[1]).join("\n");
  try{
    const r=await sample.json({kind:"gen",tense:TENSES[k].n,examples:ex});
    const add=(Array.isArray(r)?r:[]).filter(x=>x&&typeof x.s==="string"&&x.s.includes("___")&&typeof x.a==="string").map(x=>({s:x.s,a:x.a,why:String(x.why||"")}));
    S.extra[k]=(S.extra[k]||[]).concat(add).slice(-80);save();cur=k;$("qGenMsg").textContent=add.length+" nouvelles phrases ajoutées.";newQ();
  }catch(e){$("qGenMsg").textContent=e&&e.code==="daily_limit"?"Limite du jour atteinte, reviens demain.":e&&e.code==="rate_limited"&&e.error?e.error:"La génération a échoué, réessaie."}
  $("qMore").disabled=false;
});

/* ---------- plan ---------- */
function renderPlan(){
  $("uName").value=(PROF&&PROF.name)||S.name||"";
  $("examDate").value=S.exam||"2027-03-05";
  const w=week();
  $("planStart").textContent="Commencé le "+parse(S.start).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})+". Coche une semaine quand tu as atteint son objectif.";
  let h="";[1,2,3].forEach(p=>{
    h+=`<div class="phase"><h3>Phase ${p} · ${PHASES[p][0]}</h3><span class="small">${PHASES[p][1]}</span></div><div class="weeks">`;
    PLAN.forEach((x,i)=>{if(x.p!==p)return;const n=i+1,done=S.weeks.includes(n);
      h+=`<div class="wk ${n===w?"now":""} ${done?"done":""}"><header><h4>Semaine ${n}${n===w?" · maintenant":""}</h4><input type="checkbox" data-wk="${n}" ${done?"checked":""} aria-label="Semaine ${n} faite"></header><p><b>${esc(x.g)}</b></p><p class="small">Écoute : ${esc(x.e)}<br>Oral : ${esc(x.o)}</p>${x.m?`<p class="ms">🎯 ${esc(x.m)}</p>`:""}</div>`});
    h+="</div>"});
  $("planBody").innerHTML=h;
}
$("examDate").addEventListener("change",e=>{if(!e.target.value)return;S.exam=e.target.value;save();head();toast("Date du test enregistrée")});
$("examForm").addEventListener("submit",e=>e.preventDefault());
$("uName").addEventListener("change",e=>{const v=e.target.value.trim();if(!v||!PID)return;S.name=v;if(PROF)PROF.name=v;save();head();
  fetch("/api/profiles/"+PID,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({name:v})}).then(r=>r.ok&&r.json()).then(j=>{if(j&&j.profile){PROF=j.profile;head()}}).catch(()=>{})});
$("planBody").addEventListener("change",e=>{const n=+e.target.dataset.wk;if(!n)return;S.weeks=S.weeks.filter(x=>x!==n);if(e.target.checked){S.weeks.push(n);addXP(100);confetti();toast("Semaine "+n+" validée, une fenêtre de plus s'allume !")}save();renderPlan();head()});

/* ---------- routing ---------- */
const VIEWS={today:"v-today",conjugaison:"v-conj",ecoute:"v-ecoute",oral:"v-oral",plan:"v-plan",duo:"v-duo"};
function route(){
  const h=location.hash.slice(1),v=VIEWS[h]?h:"today";
  document.querySelectorAll("section.view").forEach(s=>s.classList.toggle("on",s.id===VIEWS[v]));
  document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+v));
  if(v==="today")renderToday();if(v==="plan")renderPlan();if(v==="duo"){renderDuo();refreshProfiles()}if(v==="conjugaison"){if(!q&&$("lesson").classList.contains("hidden")){if(TENSES[cur]&&!(S.seen||{})[cur])showLesson(cur);else newQ()}renderBars()}
}
addEventListener("hashchange",route);
function all(){head();route()}

/* ---------- capacités (remplacent window.claude) ---------- */
/* Correction de l'oral et génération d'exos : route /api/claude (prompts côté serveur) */
const sample={json:body=>fetch("/api/claude",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(Object.assign({profileId:PID},body))}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok)throw {code:j.code||"error",error:j.error};return j.result})};
/* Voix : speechSynthesis du navigateur (fallback déjà présent dans speak()) */
if(!("speechSynthesis" in window))$("dNoVoice").classList.remove("hidden");
/* Micro : Web Speech API, même interface que l'ancien claude.use("dictation") */
function makeDict(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;
  let rec=null,fin=null,st=null;
  return {
    onFinal(f){fin=f},onState(f){st=f},
    start(){return new Promise((res,rej)=>{
      rec=new SR();rec.lang="en-US";rec.continuous=true;rec.interimResults=true;
      rec.onstart=()=>{st&&st({state:"listening"});res()};
      rec.onresult=e=>{let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal){const t=r[0].transcript.trim();if(t&&fin)fin({text:t})}else interim+=r[0].transcript}$("oMsg").textContent=interim?"… "+interim.trim():""};
      rec.onerror=e=>{const code=e.error==="not-allowed"||e.error==="service-not-allowed"?"not_granted":e.error;if(code==="not_granted")$("oMsg").textContent="Micro refusé, tu peux taper ta réponse.";rej({code})};
      rec.onend=()=>{st&&st({state:"idle"});if(/^… /.test($("oMsg").textContent))$("oMsg").textContent=""};
      try{rec.start()}catch(err){rej(err)}
    })},
    stop(){try{rec&&rec.stop()}catch(e){}return Promise.resolve()}
  };
}
dict=makeDict();
if(!dict)$("oMic").classList.add("hidden");
else{
  dict.onFinal(({text})=>{const t=$("oIn");t.value=(t.value?t.value.trim()+" ":"")+text});
  dict.onState(({state})=>{listening=state==="listening";$("oMic").textContent=listening?"■ Stop":"🎙 Parler"});
}

/* ---------- profils ---------- */
const lvlOf=st=>{const xp=st.xp||0,lv=Math.floor(xp/400);return {xp,lv,name:"Niveau "+(lv+1)+" · "+LVL[Math.min(lv,LVL.length-1)]}};
const accOf=st=>{let ok=0,n=0;for(const s of Object.values(st.stats||{})){ok+=s.ok;n+=s.n}return n?Math.round(ok/n*100)+"%":"–"};
const dayPctOf=st=>{const x=(st.days||{})[today()];const done=x?TASKS.filter(t=>(x.t||{})[t.id]).length:0;return Math.round(done/TASKS.length*100)};
const keyOf=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function weekXPOf(st){const days=st.days||{},d=parse(today()),back=(d.getDay()+6)%7;let n=0;for(let i=0;i<=back;i++){const x=days[keyOf(d)];n+=x&&x.xp||0;d.setDate(d.getDate()-1)}return n}
const plural=(n,w)=>n+" "+w+(n>1?"s":"");
/* le profil courant utilise l'état en mémoire (le plus frais) */
const people=()=>PROFS.map(p=>p.id===PID?Object.assign({},p,{name:(PROF&&PROF.name)||p.name,state:S,me:true}):Object.assign({},p,{state:Object.assign(blank(),p.state||{})}));

async function fetchProfiles(){const r=await fetch("/api/profiles",{cache:"no-store"});if(!r.ok)throw new Error("profiles "+r.status);PROFS=(await r.json()).profiles||[];return PROFS}
let profT=null;
function refreshProfiles(){if(!PID)return;fetchProfiles().then(()=>{renderDuoLine();if(location.hash==="#duo")renderDuo()}).catch(()=>{})}

function renderDuoLine(){
  const el=$("duoLine");if(!el)return;
  const o=PROFS.find(p=>p.id!==PID);
  if(!o){el.classList.add("hidden");return}
  el.innerHTML=`<b>${esc(o.name)}</b> a fait ${dayPctOf(o.state||{})}% de sa séance aujourd'hui`;el.classList.remove("hidden");
}

function renderDuo(){
  const ps=people().sort((a,b)=>(b.me?1:0)-(a.me?1:0));
  const head=$("duoHead");
  if(ps.length<2){head.textContent="Tu es seul·e pour l'instant. Crée le profil de ton binôme via « Changer de profil » pour vous comparer."}
  else{
    const r=ps.map(p=>({n:p.name,x:weekXPOf(p.state)})).sort((a,b)=>b.x-a.x),a=r[0],b=r[1];
    head.innerHTML=a.x===0?"Personne n'a encore pris d'XP cette semaine. Le premier qui s'y met prend la tête !"
      :a.x===b.x?`Égalité parfaite cette semaine : <span>${a.x} XP</span> chacun. Qui va craquer en premier ?`
      :`<span>${esc(a.n)}</span> est devant cette semaine avec <span>${a.x-b.x} XP</span> d'avance (${a.x} contre ${b.x}). ${esc(b.n)}, à toi de jouer !`;
  }
  $("duoGrid").innerHTML=ps.map(p=>{const st=p.state,l=lvlOf(st),wk=(st.weeks||[]).filter(x=>x<=NW).length;
    return `<div class="card dcard ${p.me?"me":""}">
      <div class="dtop"><h3>${esc(p.name)}${p.me?" <span class=\"small\">(toi)</span>":""}</h3><span class="lvl">${esc(l.name)}</span></div>
      <div><div class="xpbar"><i style="width:${(l.xp%400)/4}%"></i></div><span class="small">${l.xp} XP au total · ${l.xp%400} / 400 vers le niveau suivant · ${weekXPOf(st)} XP cette semaine</span></div>
      <div class="dk">
        <div><b>${streakOf(st)}</b><span>jours d'affilée</span></div>
        <div><b>${accOf(st)}</b><span>conjugaison</span></div>
        <div><b>${st.oral||0}</b><span>oraux faits</span></div>
        <div><b>${wk} / ${NW}</b><span>semaines validées</span></div>
        <div><b>${dayPctOf(st)}%</b><span>séance du jour</span></div>
      </div>
      <svg class="msky" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-label="Skyline de ${esc(p.name)} : ${wk} fenêtre(s) allumée(s)">${skySVG(st,"d"+p.id)}</svg>
      <div><h4 style="font-size:15px">5 dernières semaines</h4><div class="heat">${heatHTML(st)}</div></div>
    </div>`}).join("");
}

/* ---------- écran "Qui es-tu ?" ---------- */
function showWho(){
  $("app").classList.add("hidden");$("who").classList.remove("hidden");
  $("whoSky").innerHTML=skySVG(blank(),"w");
  fetchProfiles().then(renderWho).catch(()=>{$("pcards").innerHTML='<p class="small">Impossible de charger les profils. Vérifie ta connexion et recharge la page.</p>'});
}
function renderWho(){
  $("pcards").innerHTML=PROFS.map(p=>{const st=Object.assign(blank(),p.state||{}),l=lvlOf(st),sk=streakOf(st);
    return `<button class="pcard" data-p="${esc(p.id)}"><span class="pn">${esc(p.name)}</span><span class="pl">${esc(l.name)} · ${l.xp} XP</span><span class="ps">${sk?"🔥 "+plural(sk,"jour")+" d'affilée":"Série à lancer aujourd'hui"}</span><span class="xpbar"><i style="width:${(l.xp%400)/4}%"></i></span></button>`}).join("")||'<p class="small">Aucun profil pour l\'instant. Crée le tien ci-dessous.</p>';
}
$("pcards").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;const p=PROFS.find(x=>x.id===b.dataset.p);if(p)enter(p,p.state)});
$("newProf").addEventListener("submit",async e=>{
  e.preventDefault();const name=$("newName").value.trim();if(!name)return;
  $("whoMsg").textContent="Création…";
  try{const r=await fetch("/api/profiles",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name})});const j=await r.json();
    if(!r.ok)throw new Error(j.error||"");PROFS.push(j.profile);$("whoMsg").textContent="";enter(j.profile,null)}
  catch(err){$("whoMsg").textContent="Impossible de créer le profil"+(err&&err.message?" : "+err.message:"")+"."}
});
$("swProf").addEventListener("click",e=>{e.preventDefault();flush();try{localStorage.removeItem(PKEY)}catch(x){}location.replace(location.pathname)});

/* ---------- démarrage ---------- */
let started=false;
function start(){
  $("who").classList.add("hidden");$("app").classList.remove("hidden");
  cur=PLAN[week()-1].k;q=null;
  if(!started){started=true;pickD();newTopic()}
  all();
  clearInterval(profT);profT=setInterval(()=>{if(document.visibilityState==="visible")refreshProfiles()},60000);
}
/* entrée depuis l'écran des profils : l'état vient de la liste */
function enter(p,state){
  PID=p.id;PROF=p;try{localStorage.setItem(PKEY,PID)}catch(e){}
  ref={set:st=>putState(st)};
  S=Object.assign(blank(),state||{});if(!S.name)S.name=p.name;
  loaded=true;if(!state)save();else try{localStorage.setItem(cacheKey(),JSON.stringify(S))}catch(e){}
  $("sync").textContent=state?"Progression synchronisée.":"";
  start();
}
/* profil mémorisé : cache local d'abord, puis le serveur */
function boot(){
  let id=null;try{id=localStorage.getItem(PKEY)}catch(e){}
  if(!id){showWho();return}
  PID=id;ref={set:st=>putState(st)};
  try{const l=localStorage.getItem(cacheKey());if(l)S=Object.assign(blank(),JSON.parse(l))}catch(e){}
  start();
  const tm=setTimeout(()=>{$("sync").textContent="Synchro lente, ta progression reste sur cet appareil pour l'instant."},10000);
  fetch("/api/state/"+id,{cache:"no-store"}).then(async r=>{clearTimeout(tm);
    if(r.status===404){try{localStorage.removeItem(PKEY);localStorage.removeItem(cacheKey())}catch(e){}PID=null;ref=null;S=blank();showWho();return}
    if(!r.ok)throw new Error("state "+r.status);
    const j=await r.json();PROF=j.profile;
    if(j.state){S=Object.assign(blank(),j.state);loaded=true;try{localStorage.setItem(cacheKey(),JSON.stringify(S))}catch(e){}cur=PLAN[week()-1].k;q=null;all();$("sync").textContent="Progression synchronisée."}
    else{loaded=true;if(!S.name)S.name=PROF.name;save();head()}
  }).catch(()=>{clearTimeout(tm);$("sync").textContent="Synchro impossible, progression gardée sur cet appareil."});
  refreshProfiles();
}
boot();

}
