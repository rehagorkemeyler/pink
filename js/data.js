/* =========================================================
   Animal Plink-oh! — content
   Photos: Wikimedia Commons (hot-linked, see Credits screen)
   ========================================================= */
window.PLINK_DATA = (() => {
  const W = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
  const U = 'https://upload.wikimedia.org/wikipedia/commons/';
  const IMG = {
    elephant: W + '9/94/178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg/960px-178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg',
    mouse: U + '8/8f/Mouse_white_background.jpg',
    giraffe: W + '9/9e/Giraffe_Mikumi_National_Park.jpg/960px-Giraffe_Mikumi_National_Park.jpg',
    zebra: W + '4/45/Equus_quagga_burchellii_-_Etosha%2C_2014.jpg/960px-Equus_quagga_burchellii_-_Etosha%2C_2014.jpg',
    lion: W + 'a/a6/020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg/960px-020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg',
    tiger: W + 'b/b0/Bengal_tiger_%28Panthera_tigris_tigris%29_female_3_crop.jpg/960px-Bengal_tiger_%28Panthera_tigris_tigris%29_female_3_crop.jpg',
    cheetah: W + '9/92/Male_cheetah_facing_left_in_South_Africa.jpg/960px-Male_cheetah_facing_left_in_South_Africa.jpg',
    tortoise: W + '4/42/Galapagos_giant_tortoise_Geochelone_elephantopus.jpg/960px-Galapagos_giant_tortoise_Geochelone_elephantopus.jpg',
    snail: W + 'c/cc/Snail.jpg/960px-Snail.jpg',
    rabbit: W + '5/5f/Oryctolagus_cuniculus_-_euqirneto_-_419737670_%28cropped%29.jpeg/960px-Oryctolagus_cuniculus_-_euqirneto_-_419737670_%28cropped%29.jpeg',
    horse: U + 'd/de/Nokota_Horses_cropped.jpg',
    dog: W + '7/7a/Huskiesatrest.jpg/960px-Huskiesatrest.jpg',
    cat: W + '2/25/Siam_lilacpoint.jpg/960px-Siam_lilacpoint.jpg',
    hippo: W + 'f/f2/Portrait_Hippopotamus_in_the_water.jpg/960px-Portrait_Hippopotamus_in_the_water.jpg',
    crocodile: W + '8/81/NileCrocodile.jpg/960px-NileCrocodile.jpg',
    snake: W + '6/60/Trimeresurus_sabahi_fucatus%2C_Banded_pit_viper_-_Takua_Pa_District%2C_Phang-nga_Province_%2846710893582%29.jpg/960px-Trimeresurus_sabahi_fucatus%2C_Banded_pit_viper_-_Takua_Pa_District%2C_Phang-nga_Province_%2846710893582%29.jpg',
    shark: W + '5/56/White_shark.jpg/960px-White_shark.jpg',
    whale: W + '1/1c/Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg/960px-Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg',
    dolphin: W + 'b/bc/Tursiops_truncatus_01-cropped.jpg/960px-Tursiops_truncatus_01-cropped.jpg',
    penguin: U + 'a/a3/Aptenodytes_forsteri_-Snow_Hill_Island%2C_Antarctica_-adults_and_juvenile-8.jpg',
    polarbear: U + '6/66/Polar_Bear_-_Alaska_%28cropped%29.jpg',
    bear: W + '7/71/2010-kodiak-bear-1.jpg/960px-2010-kodiak-bear-1.jpg',
    panda: W + '0/0f/Grosser_Panda.JPG/960px-Grosser_Panda.JPG',
    kangaroo: W + 'f/f1/Red_kangaroo_-_melbourne_zoo.jpg/960px-Red_kangaroo_-_melbourne_zoo.jpg',
    koala: W + '4/49/Koala_climbing_tree.jpg/960px-Koala_climbing_tree.jpg',
    monkey: W + '4/4e/Ubud_Monkey_Family.jpg/960px-Ubud_Monkey_Family.jpg',
    gorilla: W + '0/07/WesternLowlandGorilla03.jpg/960px-WesternLowlandGorilla03.jpg',
    owl: W + '9/9e/American_Barn_Owl_%28Tyto_furcata_guatemalae%29%2C_Orange_Walk.jpg/960px-American_Barn_Owl_%28Tyto_furcata_guatemalae%29%2C_Orange_Walk.jpg',
    parrot: W + '4/47/Scarlet_macaw_%28Ara_macao_cyanopterus%29_Copan.jpg/960px-Scarlet_macaw_%28Ara_macao_cyanopterus%29_Copan.jpg',
    eagle: W + 'd/db/Bald_eagle_about_to_fly_in_Alaska_%282016%29.jpg/960px-Bald_eagle_about_to_fly_in_Alaska_%282016%29.jpg',
    ostrich: W + '9/9d/Struthio_camelus_-_Etosha_2014_%283%29.jpg/960px-Struthio_camelus_-_Etosha_2014_%283%29.jpg',
    chicken: U + '8/84/Male_and_female_chicken_sitting_together.jpg',
    cow: W + '8/8c/Cow_%28Fleckvieh_breed%29_Oeschinensee_Slaunger_2009-07-07.jpg/960px-Cow_%28Fleckvieh_breed%29_Oeschinensee_Slaunger_2009-07-07.jpg',
    sheep: W + '2/2c/Flock_of_sheep.jpg/960px-Flock_of_sheep.jpg',
    ant: W + 'd/db/Red_Ant_-_March_2025.jpg/960px-Red_Ant_-_March_2025.jpg',
    bee: W + '4/4d/Apis_mellifera_Western_honey_bee.jpg/960px-Apis_mellifera_Western_honey_bee.jpg',
    butterfly: U + '3/3d/Fesoj_-_Papilio_machaon_%28by%29.jpg',
    camel: W + 'c/c4/Camelus_dromedarius_in_Nuweiba.jpg/960px-Camelus_dromedarius_in_Nuweiba.jpg',
    fox: W + 'c/ce/Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog_%284%C3%973%29.jpg/960px-Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog_%284%C3%973%29.jpg',
    sloth: W + 'b/be/Bicho-pregui%C3%A7a_3.jpg/960px-Bicho-pregui%C3%A7a_3.jpg',
    peacock: W + 'c/c5/Peacock_Plumage.jpg/960px-Peacock_Plumage.jpg',
    frog: W + 'f/f5/Red-eyed_Leaf_Frog_%2849661076226%29.jpg/960px-Red-eyed_Leaf_Frog_%2849661076226%29.jpg',
    hamster: W + '6/6b/Golden_hamster_front_1.jpg/960px-Golden_hamster_front_1.jpg',
    goldfish: W + '6/65/Gold_fish1.jpg/960px-Gold_fish1.jpg',
    hedgehog: W + 'e/e1/Erinaceus_europaeus_LC0119.jpg/960px-Erinaceus_europaeus_LC0119.jpg',
    flamingo: W + '2/21/American_Flamingo_JG.jpg/960px-American_Flamingo_JG.jpg',
    rhino: W + '2/28/109_Male_White_rhinoceros_walking_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg/960px-109_Male_White_rhinoceros_walking_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg',
    squirrel: W + '1/1c/Squirrel_posing.jpg/960px-Squirrel_posing.jpg',
    duck: W + 'b/bf/Anas_platyrhynchos_male_female_quadrat.jpg/960px-Anas_platyrhynchos_male_female_quadrat.jpg',
    wolf: W + '6/68/Eurasian_wolf_2.jpg/960px-Eurasian_wolf_2.jpg',
    chameleon: W + '8/8a/Panther_Chameleon_738367_%28cropped%29.jpg/960px-Panther_Chameleon_738367_%28cropped%29.jpg',
    donkey: U + '1/1a/Donkey_in_Clovelly%2C_North_Devon%2C_England.jpg',
    goat: W + 'b/b2/Hausziege_04.jpg/960px-Hausziege_04.jpg',
    pig: W + '3/3e/Pig_farm_Vampula_1.jpg/960px-Pig_farm_Vampula_1.jpg'
  };

  // Shown if a photo cannot load (offline classroom)
  const EMOJI = {
    elephant:'🐘',mouse:'🐭',giraffe:'🦒',zebra:'🦓',lion:'🦁',tiger:'🐯',cheetah:'🐆',tortoise:'🐢',snail:'🐌',rabbit:'🐰',
    horse:'🐴',dog:'🐶',cat:'🐱',hippo:'🦛',crocodile:'🐊',snake:'🐍',shark:'🦈',whale:'🐋',dolphin:'🐬',penguin:'🐧',
    polarbear:'🐻‍❄️',bear:'🐻',panda:'🐼',kangaroo:'🦘',koala:'🐨',monkey:'🐒',gorilla:'🦍',owl:'🦉',parrot:'🦜',eagle:'🦅',
    ostrich:'🐦',chicken:'🐔',cow:'🐮',sheep:'🐑',ant:'🐜',bee:'🐝',butterfly:'🦋',camel:'🐪',fox:'🦊',sloth:'🦥',
    peacock:'🦚',frog:'🐸',hamster:'🐹',goldfish:'🐟',hedgehog:'🦔',flamingo:'🦩',rhino:'🦏',squirrel:'🐿️',duck:'🦆',
    wolf:'🐺',chameleon:'🦎',donkey:'🫏',goat:'🐐',pig:'🐷'
  };

  const NAME = { polarbear:'polar bear', whale:'blue whale', hippo:'hippo', rhino:'rhino' };
  const nameOf = k => NAME[k] || k;

  /* ---------- KEY WORDS (word bank) ----------
     rule: er | r | double | ier | more | irregular */
  const WORDS = [
    { rule:'er', base:'tall', comp:'taller', a:'giraffe', ex:'A giraffe is taller than a horse.' },
    { rule:'er', base:'fast', comp:'faster', a:'cheetah', ex:'A cheetah is faster than a dog.' },
    { rule:'er', base:'small', comp:'smaller', a:'mouse', ex:'A mouse is smaller than a cat.' },
    { rule:'er', base:'long', comp:'longer', a:'snake', ex:'A snake is longer than a frog.' },
    { rule:'er', base:'slow', comp:'slower', a:'snail', ex:'A snail is slower than a rabbit.' },
    { rule:'er', base:'strong', comp:'stronger', a:'gorilla', ex:'A gorilla is stronger than a monkey.' },
    { rule:'er', base:'short', comp:'shorter', a:'dog', ex:'A dog is shorter than a horse.' },
    { rule:'er', base:'weak', comp:'weaker', a:'duck', ex:'A duck is weaker than a bear.' },
    { rule:'er', base:'cold', comp:'colder', a:'polarbear', ex:"A polar bear's home is colder than a camel's home." },
    { rule:'er', base:'loud', comp:'louder', a:'lion', ex:'A lion is louder than a cat.' },
    { rule:'er', base:'light', comp:'lighter', a:'butterfly', ex:'A butterfly is lighter than an eagle.' },
    { rule:'r', base:'large', comp:'larger', a:'whale', ex:'A blue whale is larger than a shark.' },
    { rule:'r', base:'wide', comp:'wider', a:'hippo', ex:"A hippo's mouth is wider than a dog's mouth." },
    { rule:'double', base:'big', comp:'bigger', a:'elephant', ex:'An elephant is bigger than a mouse.' },
    { rule:'double', base:'thin', comp:'thinner', a:'snake', ex:'A snake is thinner than a hippo.' },
    { rule:'double', base:'hot', comp:'hotter', a:'camel', ex:"A camel's home is hotter than a penguin's home." },
    { rule:'ier', base:'heavy', comp:'heavier', a:'rhino', ex:'A rhino is heavier than a pig.' },
    { rule:'ier', base:'tiny', comp:'tinier', a:'ant', ex:'An ant is tinier than a mouse.' },
    { rule:'ier', base:'hairy', comp:'hairier', a:'gorilla', ex:'A gorilla is hairier than a hippo.' },
    { rule:'more', base:'dangerous', comp:'more dangerous', a:'shark', ex:'A shark is more dangerous than a goldfish.' },
    { rule:'more', base:'colorful', comp:'more colorful', a:'peacock', ex:'A peacock is more colorful than a chicken.' },
    { rule:'more', base:'powerful', comp:'more powerful', a:'tiger', ex:'A tiger is more powerful than a cat.' },
    { rule:'irregular', base:'good', comp:'better', a:'penguin', ex:'A penguin is a better swimmer than a chicken.' },
    { rule:'irregular', base:'bad', comp:'worse', a:'chicken', ex:'A chicken is a worse flyer than an eagle.' },
    { rule:'irregular', base:'far', comp:'farther', a:'kangaroo', ex:'A kangaroo jumps farther than a rabbit.' }
  ];
  const RULES = {
    er:        { label:'+ er',        color:'#1E88E5' },
    r:         { label:'+ r',         color:'#00ACC1' },
    double:    { label:'double + er', color:'#8E24AA' },
    ier:       { label:'y → ier',     color:'#F4511E' },
    more:      { label:'more + adj',  color:'#43A047' },
    irregular: { label:'irregular',   color:'#E53935' }
  };

  /* ---------- QUESTIONS ----------
     t: compare | fill | fix | tf | choose | scramble | which | riddle | speak | act
     a, b: animal keys for photos                                        */
  const Q = [
    // --- Choose the right form (checks itself) ---
    { t:'choose', a:'whale', b:'dolphin', q:'A blue whale is ____ than a dolphin.', opts:['big','bigger','more big'], ans:1 },
    { t:'choose', a:'shark', b:'goldfish', q:'A shark is ____ than a goldfish.', opts:['dangerouser','more dangerous','dangerous'], ans:1 },
    { t:'choose', a:'rhino', b:'goat', q:'A rhino is ____ than a goat.', opts:['heavyer','heavier','more heavy'], ans:1 },
    { t:'choose', a:'cheetah', b:'lion', q:'A cheetah is ____ a lion.', opts:['faster than','faster then','more fast than'], ans:0 },
    { t:'choose', a:'hippo', b:'pig', q:'A hippo is ____ than a pig.', opts:['biger','more big','bigger'], ans:2 },
    { t:'choose', a:'peacock', b:'chicken', q:'A peacock is ____ than a chicken.', opts:['more colorful','colorfuller','colorful'], ans:0 },
    { t:'choose', a:'tiger', b:'cat', q:'A tiger is ____ than a cat.', opts:['strong','stronger','strongger'], ans:1 },
    { t:'choose', a:'tortoise', b:'horse', q:'A tortoise is ____ than a horse.', opts:['slowier','slower','more slow'], ans:1 },
    { t:'choose', a:'polarbear', b:'camel', q:"A polar bear's home is ____ than a camel's home.", opts:['colder','more cold','coldier'], ans:0 },
    { t:'choose', a:'giraffe', b:'zebra', q:'A giraffe is ____ than a zebra.', opts:['more tall','taller','tallier'], ans:1 },
    { t:'choose', a:'mouse', b:'elephant', q:'A mouse is ____ than an elephant.', opts:['smaller','more small','smallest'], ans:0 },
    { t:'choose', a:'snake', b:'frog', q:'A snake is ____ than a frog.', opts:['longger','longer','more long'], ans:1 },
    { t:'choose', a:'camel', b:'penguin', q:"A camel's home is ____ than a penguin's home.", opts:['hoter','hotter','more hot'], ans:1 },
    { t:'choose', a:'kangaroo', b:'rabbit', q:'A kangaroo jumps ____ than a rabbit.', opts:['farer','more far','farther'], ans:2 },
    { t:'choose', a:'ant', b:'mouse', q:'An ant is ____ than a mouse.', opts:['tinyer','tinier','more tiny'], ans:1 },
    { t:'choose', a:'whale', b:'shark', q:'A blue whale is ____ than a shark.', opts:['larger','largeer','more large'], ans:0 },
    { t:'choose', a:'lion', b:'cat', q:'A lion is ____ than a cat.', opts:['louder','more loud','loudder'], ans:0 },
    { t:'choose', a:'gorilla', b:'monkey', q:'A gorilla is ____ a monkey.', opts:['heavier than','heavier that','more heavy than'], ans:0 },
    { t:'choose', a:'eagle', b:'chicken', q:'An eagle is a ____ flyer than a chicken.', opts:['better','more good','gooder'], ans:0 },
    { t:'choose', a:'penguin', b:'duck', q:'A penguin is a ____ flyer than a duck. It cannot fly!', opts:['badder','worse','more bad'], ans:1 },
    { t:'choose', a:'hippo', b:'dog', q:"A hippo's mouth is ____ than a dog's mouth.", opts:['wider','wideer','more wide'], ans:0 },
    { t:'choose', a:'snake', b:'hippo', q:'A snake is ____ than a hippo.', opts:['thiner','more thin','thinner'], ans:2 },
    { t:'choose', a:'gorilla', b:'hippo', q:'A gorilla is ____ than a hippo.', opts:['hairier','hairyer','more hairy'], ans:0 },
    { t:'choose', a:'tiger', b:'cat', q:'A tiger is ____ than a cat.', opts:['powerfuler','more powerful','powerful'], ans:1 },
    { t:'choose', a:'penguin', b:'chicken', q:'A penguin is a ____ swimmer than a chicken.', opts:['gooder','better','more good'], ans:1 },
    { t:'choose', a:'butterfly', b:'eagle', q:'A butterfly is ____ than an eagle.', opts:['lighter','more light','lightter'], ans:0 },
    { t:'choose', a:'duck', b:'bear', q:'A duck is ____ than a bear.', opts:['more weak','weaker','weakker'], ans:1 },
    { t:'choose', a:'dog', b:'horse', q:'A dog is ____ than a horse.', opts:['shorter','more short','shortter'], ans:0 },

    // --- Fill the gap (the adjective is given) ---
    { t:'fill', a:'cheetah', b:'horse', q:'A cheetah is ____ than a horse.', adj:'fast', ans:'faster' },
    { t:'fill', a:'elephant', b:'hippo', q:'An elephant is ____ than a hippo.', adj:'heavy', ans:'heavier' },
    { t:'fill', a:'mouse', b:'hamster', q:'A mouse is ____ than a hamster.', adj:'small', ans:'smaller' },
    { t:'fill', a:'polarbear', b:'lion', q:"A polar bear's home is ____ than a lion's home.", adj:'cold', ans:'colder' },
    { t:'fill', a:'fox', b:'wolf', q:'A fox is ____ than a wolf.', adj:'small', ans:'smaller' },
    { t:'fill', a:'tiger', b:'cat', q:'A tiger is ____ than a cat.', adj:'dangerous', ans:'more dangerous' },
    { t:'fill', a:'bear', b:'fox', q:'A bear is ____ than a fox.', adj:'strong', ans:'stronger' },
    { t:'fill', a:'rhino', b:'goat', q:'A rhino is ____ than a goat.', adj:'big', ans:'bigger' },
    { t:'fill', a:'eagle', b:'penguin', q:'An eagle is a ____ flyer than a penguin.', adj:'good', ans:'better' },
    { t:'fill', a:'chicken', b:'eagle', q:'A chicken is a ____ flyer than an eagle.', adj:'bad', ans:'worse' },
    { t:'fill', a:'camel', b:'penguin', q:"A camel's home is ____ than a penguin's home.", adj:'hot', ans:'hotter' },
    { t:'fill', a:'whale', b:'elephant', q:'A blue whale is ____ than an elephant.', adj:'heavy', ans:'heavier' },
    { t:'fill', a:'rabbit', b:'tortoise', q:'A rabbit is ____ than a tortoise.', adj:'fast', ans:'faster' },
    { t:'fill', a:'giraffe', b:'horse', q:'A giraffe is ____ than a horse.', adj:'tall', ans:'taller' },
    { t:'fill', a:'snail', b:'cat', q:'A snail is ____ than a cat.', adj:'slow', ans:'slower' },
    { t:'fill', a:'parrot', b:'owl', q:'A parrot is ____ than an owl.', adj:'colorful', ans:'more colorful' },
    { t:'fill', a:'kangaroo', b:'dog', q:'A kangaroo jumps ____ than a dog.', adj:'far', ans:'farther' },
    { t:'fill', a:'gorilla', b:'monkey', q:'A gorilla is ____ than a monkey.', adj:'powerful', ans:'more powerful' },
    { t:'fill', a:'ant', b:'horse', q:'An ant is ____ than a horse.', adj:'tiny', ans:'tinier' },
    { t:'fill', a:'whale', b:'dolphin', q:'A blue whale is ____ than a dolphin.', adj:'long', ans:'longer' },
    { t:'fill', a:'snake', b:'elephant', q:'A snake is ____ than an elephant.', adj:'thin', ans:'thinner' },
    { t:'fill', a:'elephant', b:'cow', q:'An elephant is ____ than a cow.', adj:'large', ans:'larger' },
    { t:'fill', a:'gorilla', b:'pig', q:'A gorilla is ____ than a pig.', adj:'hairy', ans:'hairier' },

    // --- Spot the mistake ---
    { t:'fix', a:'giraffe', b:'zebra', q:'A giraffe is more tall than a zebra.', wrong:'more tall', ans:'taller' },
    { t:'fix', a:'elephant', b:'horse', q:'An elephant is biger than a horse.', wrong:'biger', ans:'bigger' },
    { t:'fix', a:'cheetah', b:'lion', q:'A cheetah is fastest than a lion.', wrong:'fastest', ans:'faster' },
    { t:'fix', a:'shark', b:'dolphin', q:'A shark is dangerouser than a dolphin.', wrong:'dangerouser', ans:'more dangerous' },
    { t:'fix', a:'penguin', b:'chicken', q:'A penguin is a gooder swimmer than a chicken.', wrong:'gooder', ans:'better' },
    { t:'fix', a:'tortoise', b:'rabbit', q:'A tortoise is slower then a rabbit.', wrong:'then', ans:'than' },
    { t:'fix', a:'mouse', b:'cat', q:'A mouse is more small than a cat.', wrong:'more small', ans:'smaller' },
    { t:'fix', a:'hippo', b:'pig', q:'A hippo is heavyer than a pig.', wrong:'heavyer', ans:'heavier' },
    { t:'fix', a:'lion', b:'fox', q:'A lion is stronger that a fox.', wrong:'that', ans:'than' },
    { t:'fix', a:'camel', b:'polarbear', q:"A camel's home is hoter than a polar bear's home.", wrong:'hoter', ans:'hotter' },
    { t:'fix', a:'rhino', b:'goat', q:'A rhino is more heavy than a goat.', wrong:'more heavy', ans:'heavier' },
    { t:'fix', a:'snake', b:'frog', q:'A snake is longger than a frog.', wrong:'longger', ans:'longer' },
    { t:'fix', a:'chicken', b:'eagle', q:'A chicken is a badder flyer than an eagle.', wrong:'badder', ans:'worse' },
    { t:'fix', a:'parrot', b:'owl', q:'A parrot is colorfuller than an owl.', wrong:'colorfuller', ans:'more colorful' },
    { t:'fix', a:'tiger', b:'cat', q:'A tiger is stronger then a cat.', wrong:'then', ans:'than' },
    { t:'fix', a:'peacock', b:'chicken', q:'A peacock is colorfuller than a chicken.', wrong:'colorfuller', ans:'more colorful' },
    { t:'fix', a:'ant', b:'mouse', q:'An ant is tinyer than a mouse.', wrong:'tinyer', ans:'tinier' },
    { t:'fix', a:'whale', b:'shark', q:'A blue whale is more large than a shark.', wrong:'more large', ans:'larger' },
    { t:'fix', a:'kangaroo', b:'rabbit', q:'A kangaroo jumps farer than a rabbit.', wrong:'farer', ans:'farther' },

    // --- Unscramble the sentence (checks itself) ---
    { t:'scramble', a:'hippo', b:'sheep', ans:'A hippo is heavier than a sheep.' },
    { t:'scramble', a:'giraffe', b:'elephant', ans:'A giraffe is taller than an elephant.' },
    { t:'scramble', a:'rabbit', b:'tortoise', ans:'A rabbit is faster than a tortoise.' },
    { t:'scramble', a:'shark', b:'goldfish', ans:'A shark is more dangerous than a goldfish.' },
    { t:'scramble', a:'lion', b:'zebra', ans:'A lion is more dangerous than a zebra.' },
    { t:'scramble', a:'mouse', b:'cat', ans:'A mouse is smaller than a cat.' },
    { t:'scramble', a:'parrot', b:'owl', ans:'A parrot is more colorful than an owl.' },
    { t:'scramble', a:'tiger', b:'cat', ans:'A tiger is stronger than a cat.' },
    { t:'scramble', a:'whale', b:'dolphin', ans:'A whale is bigger than a dolphin.' },
    { t:'scramble', a:'eagle', b:'chicken', ans:'An eagle is a better flyer than a chicken.' },
    { t:'scramble', a:'snail', b:'rabbit', ans:'A snail is slower than a rabbit.' },
    { t:'scramble', a:'cheetah', b:'horse', ans:'A cheetah is faster than a horse.' }
  ];

  const TYPES = {
    choose:   { label:'Choose the right word', color:'#F4511E', hint:'Tap the correct comparative.' },
    fill:     { label:'Fill the gap',          color:'#8E24AA', hint:'Say the comparative of the word.' },
    fix:      { label:'Spot the mistake',      color:'#E53935', hint:'Find the mistake and fix it.' },
    scramble: { label:'Unscramble it',         color:'#3949AB', hint:'Tap the words in the right order.' }
  };

  const MUSIC = [
    { id:'joyful-jungle', name:'Joyful Jungle', file:'assets/music/joyful-jungle.mp3', page:'https://opengameart.org/content/joyful-jungle' },
    { id:'back-in-the-80s', name:'Back In The 80s', file:'assets/music/back-in-the-80s.mp3', page:'https://opengameart.org/content/happy-pop-electronic-collection' },
    { id:'happy-beat', name:'Happy Beat', file:'assets/music/happy-beat.mp3', page:'https://opengameart.org/content/happy-beat-0' },
    { id:'jungle-thriller', name:'Jungle Thriller', file:'assets/music/jungle-thriller.mp3', page:'https://opengameart.org/content/jungle-thriller' }
  ];
  const WIN_MUSIC = 'assets/music/jungle-climax.mp3';

  return { IMG, EMOJI, nameOf, WORDS, RULES, Q, TYPES, MUSIC, WIN_MUSIC };
})();
