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
    { rule:'er', base:'quiet', comp:'quieter', a:'owl', ex:'An owl is quieter than a parrot.' },
    { rule:'er', base:'light', comp:'lighter', a:'butterfly', ex:'A butterfly is lighter than an eagle.' },
    { rule:'er', base:'smart', comp:'smarter', a:'pig', ex:'A pig is smarter than a sheep.' },
    { rule:'r', base:'cute', comp:'cuter', a:'panda', ex:'A panda is cuter than a crocodile.' },
    { rule:'r', base:'large', comp:'larger', a:'whale', ex:'A blue whale is larger than a shark.' },
    { rule:'r', base:'nice', comp:'nicer', a:'rabbit', ex:'A rabbit is nicer than a snake.' },
    { rule:'double', base:'big', comp:'bigger', a:'elephant', ex:'An elephant is bigger than a mouse.' },
    { rule:'double', base:'fat', comp:'fatter', a:'hippo', ex:'A hippo is fatter than a giraffe.' },
    { rule:'double', base:'thin', comp:'thinner', a:'flamingo', ex:"A flamingo's legs are thinner than an elephant's legs." },
    { rule:'double', base:'hot', comp:'hotter', a:'camel', ex:"A camel's home is hotter than a penguin's home." },
    { rule:'ier', base:'heavy', comp:'heavier', a:'rhino', ex:'A rhino is heavier than a pig.' },
    { rule:'ier', base:'funny', comp:'funnier', a:'monkey', ex:'A monkey is funnier than a cow.' },
    { rule:'ier', base:'lazy', comp:'lazier', a:'sloth', ex:'A sloth is lazier than a squirrel.' },
    { rule:'ier', base:'noisy', comp:'noisier', a:'parrot', ex:'A parrot is noisier than an owl.' },
    { rule:'ier', base:'scary', comp:'scarier', a:'crocodile', ex:'A crocodile is scarier than a duck.' },
    { rule:'ier', base:'friendly', comp:'friendlier', a:'dog', ex:'A dog is friendlier than a wolf.' },
    { rule:'ier', base:'tiny', comp:'tinier', a:'ant', ex:'An ant is tinier than a mouse.' },
    { rule:'ier', base:'sleepy', comp:'sleepier', a:'koala', ex:'A koala is sleepier than a monkey.' },
    { rule:'more', base:'dangerous', comp:'more dangerous', a:'shark', ex:'A shark is more dangerous than a goldfish.' },
    { rule:'more', base:'beautiful', comp:'more beautiful', a:'peacock', ex:'A peacock is more beautiful than a chicken.' },
    { rule:'more', base:'colorful', comp:'more colorful', a:'chameleon', ex:'A chameleon is more colorful than a mouse.' },
    { rule:'more', base:'intelligent', comp:'more intelligent', a:'dolphin', ex:'A dolphin is more intelligent than a goldfish.' },
    { rule:'more', base:'popular', comp:'more popular', a:'cat', ex:'Cats are more popular than snakes.' },
    { rule:'more', base:'playful', comp:'more playful', a:'goat', ex:'A goat is more playful than a cow.' },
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
    { t:'choose', a:'sloth', b:'monkey', q:'A sloth is ____ than a monkey.', opts:['lazyer','more lazy','lazier'], ans:2 },
    { t:'choose', a:'dog', b:'snake', q:'A dog is a ____ pet than a snake.', opts:['better','gooder','more good'], ans:0 },
    { t:'choose', a:'rhino', b:'goat', q:'A rhino is ____ than a goat.', opts:['heavyer','heavier','more heavy'], ans:1 },
    { t:'choose', a:'cheetah', b:'lion', q:'A cheetah is ____ a lion.', opts:['faster than','faster then','more fast than'], ans:0 },
    { t:'choose', a:'hippo', b:'pig', q:'A hippo is ____ than a pig.', opts:['biger','more big','bigger'], ans:2 },
    { t:'choose', a:'peacock', b:'chicken', q:'A peacock is ____ than a chicken.', opts:['more beautiful','beautifuler','beautiful'], ans:0 },
    { t:'choose', a:'tiger', b:'cat', q:'A tiger is ____ than a cat.', opts:['strong','stronger','strongger'], ans:1 },
    { t:'choose', a:'tortoise', b:'horse', q:'A tortoise is ____ than a horse.', opts:['slowier','slower','more slow'], ans:1 },
    { t:'choose', a:'parrot', b:'owl', q:'A parrot is ____ than an owl.', opts:['noisier','noisyer','more noisy'], ans:0 },
    { t:'choose', a:'polarbear', b:'camel', q:"A polar bear's home is ____ than a camel's home.", opts:['colder','more cold','coldier'], ans:0 },
    { t:'choose', a:'giraffe', b:'zebra', q:'A giraffe is ____ than a zebra.', opts:['more tall','taller','tallier'], ans:1 },
    { t:'choose', a:'mouse', b:'elephant', q:'A mouse is ____ than an elephant.', opts:['smaller','more small','smallest'], ans:0 },
    { t:'choose', a:'snake', b:'frog', q:'A snake is ____ than a frog.', opts:['longger','longer','more long'], ans:1 },
    { t:'choose', a:'dolphin', b:'goldfish', q:'A dolphin is ____ than a goldfish.', opts:['intelligenter','more intelligent','intelligent'], ans:1 },
    { t:'choose', a:'crocodile', b:'duck', q:'A crocodile is ____ than a duck.', opts:['scaryer','more scary','scarier'], ans:2 },
    { t:'choose', a:'monkey', b:'cow', q:'A monkey is ____ than a cow.', opts:['funnyer','funnier','more funny'], ans:1 },
    { t:'choose', a:'camel', b:'penguin', q:"A camel's home is ____ than a penguin's home.", opts:['hoter','hotter','more hot'], ans:1 },
    { t:'choose', a:'shark', b:'cat', q:'A shark is a ____ pet than a cat!', opts:['badder','worse','more bad'], ans:1 },
    { t:'choose', a:'kangaroo', b:'rabbit', q:'A kangaroo jumps ____ than a rabbit.', opts:['farer','more far','farther'], ans:2 },
    { t:'choose', a:'panda', b:'crocodile', q:'A panda is ____ than a crocodile.', opts:['cuter','cuteer','more cute'], ans:0 },
    { t:'choose', a:'chameleon', b:'mouse', q:'A chameleon is ____ than a mouse.', opts:['colorfuller','more colorful','colorful'], ans:1 },
    { t:'choose', a:'hippo', b:'giraffe', q:'A hippo is ____ than a giraffe.', opts:['fater','fatter','more fat'], ans:1 },
    { t:'choose', a:'dog', b:'wolf', q:'A dog is ____ than a wolf.', opts:['friendlier','friendlyer','friendly'], ans:0 },
    { t:'choose', a:'ant', b:'mouse', q:'An ant is ____ than a mouse.', opts:['tinyer','tinier','more tiny'], ans:1 },
    { t:'choose', a:'koala', b:'monkey', q:'A koala is ____ than a monkey.', opts:['sleepier','sleepyer','sleepy'], ans:0 },
    { t:'choose', a:'whale', b:'shark', q:'A blue whale is ____ than a shark.', opts:['larger','largeer','more large'], ans:0 },
    { t:'choose', a:'pig', b:'sheep', q:'A pig is ____ than a sheep.', opts:['smartter','smarter','more smart'], ans:1 },
    { t:'choose', a:'flamingo', b:'elephant', q:"A flamingo's legs are ____ than an elephant's legs.", opts:['thiner','thinner','more thin'], ans:1 },
    { t:'choose', a:'lion', b:'cat', q:'A lion is ____ than a cat.', opts:['louder','more loud','loudder'], ans:0 },
    { t:'choose', a:'gorilla', b:'monkey', q:'A gorilla is ____ a monkey.', opts:['heavier than','heavier that','more heavy than'], ans:0 },
    { t:'choose', a:'eagle', b:'chicken', q:'An eagle is a ____ flyer than a chicken.', opts:['better','more good','gooder'], ans:0 },
    { t:'choose', a:'bee', b:'ant', q:'A bee is ____ than an ant.', opts:['busyer','busier','more busy'], ans:1 },
    { t:'choose', a:'goat', b:'cow', q:'A goat is ____ than a cow.', opts:['playfuler','more playful','playful'], ans:1 },

    // --- Fill the gap (the adjective is given) ---
    { t:'fill', a:'cheetah', b:'horse', q:'A cheetah is ____ than a horse.', adj:'fast', ans:'faster' },
    { t:'fill', a:'elephant', b:'hippo', q:'An elephant is ____ than a hippo.', adj:'heavy', ans:'heavier' },
    { t:'fill', a:'mouse', b:'hamster', q:'A mouse is ____ than a hamster.', adj:'small', ans:'smaller' },
    { t:'fill', a:'polarbear', b:'lion', q:"A polar bear's home is ____ than a lion's home.", adj:'cold', ans:'colder' },
    { t:'fill', a:'fox', b:'wolf', q:'A fox is ____ than a wolf.', adj:'small', ans:'smaller' },
    { t:'fill', a:'koala', b:'monkey', q:'A koala is ____ than a monkey.', adj:'sleepy', ans:'sleepier' },
    { t:'fill', a:'flamingo', b:'duck', q:"A flamingo's legs are ____ than a duck's legs.", adj:'long', ans:'longer' },
    { t:'fill', a:'dog', b:'goldfish', q:'A dog is ____ than a goldfish.', adj:'friendly', ans:'friendlier' },
    { t:'fill', a:'tiger', b:'cat', q:'A tiger is ____ than a cat.', adj:'dangerous', ans:'more dangerous' },
    { t:'fill', a:'parrot', b:'owl', q:'A parrot is ____ than an owl.', adj:'noisy', ans:'noisier' },
    { t:'fill', a:'bear', b:'fox', q:'A bear is ____ than a fox.', adj:'strong', ans:'stronger' },
    { t:'fill', a:'rhino', b:'goat', q:'A rhino is ____ than a goat.', adj:'big', ans:'bigger' },
    { t:'fill', a:'goldfish', b:'shark', q:'A goldfish is a ____ pet than a shark!', adj:'good', ans:'better' },
    { t:'fill', a:'shark', b:'cat', q:'A shark is a ____ pet than a cat!', adj:'bad', ans:'worse' },
    { t:'fill', a:'camel', b:'penguin', q:"A camel's home is ____ than a penguin's home.", adj:'hot', ans:'hotter' },
    { t:'fill', a:'whale', b:'elephant', q:'A blue whale is ____ than an elephant.', adj:'heavy', ans:'heavier' },
    { t:'fill', a:'chameleon', b:'mouse', q:'A chameleon is ____ than a mouse.', adj:'colorful', ans:'more colorful' },
    { t:'fill', a:'rabbit', b:'tortoise', q:'A rabbit is ____ than a tortoise.', adj:'fast', ans:'faster' },
    { t:'fill', a:'giraffe', b:'horse', q:'A giraffe is ____ than a horse.', adj:'tall', ans:'taller' },
    { t:'fill', a:'snail', b:'cat', q:'A snail is ____ than a cat.', adj:'slow', ans:'slower' },
    { t:'fill', a:'hippo', b:'pig', q:'A hippo is ____ than a pig.', adj:'fat', ans:'fatter' },
    { t:'fill', a:'crocodile', b:'frog', q:'A crocodile is ____ than a frog.', adj:'scary', ans:'scarier' },
    { t:'fill', a:'monkey', b:'sheep', q:'A monkey is ____ than a sheep.', adj:'funny', ans:'funnier' },
    { t:'fill', a:'parrot', b:'duck', q:'A parrot is ____ than a duck.', adj:'colorful', ans:'more colorful' },
    { t:'fill', a:'kangaroo', b:'dog', q:'A kangaroo jumps ____ than a dog.', adj:'far', ans:'farther' },
    { t:'fill', a:'dolphin', b:'goldfish', q:'A dolphin is ____ than a goldfish.', adj:'intelligent', ans:'more intelligent' },
    { t:'fill', a:'panda', b:'snake', q:'A panda is ____ than a snake.', adj:'cute', ans:'cuter' },

    // --- Spot the mistake ---
    { t:'fix', a:'giraffe', b:'zebra', q:'A giraffe is more tall than a zebra.', wrong:'more tall', ans:'taller' },
    { t:'fix', a:'elephant', b:'horse', q:'An elephant is biger than a horse.', wrong:'biger', ans:'bigger' },
    { t:'fix', a:'cheetah', b:'lion', q:'A cheetah is fastest than a lion.', wrong:'fastest', ans:'faster' },
    { t:'fix', a:'sloth', b:'dog', q:'A sloth is lazyer than a dog.', wrong:'lazyer', ans:'lazier' },
    { t:'fix', a:'shark', b:'dolphin', q:'A shark is dangerouser than a dolphin.', wrong:'dangerouser', ans:'more dangerous' },
    { t:'fix', a:'goldfish', b:'snake', q:'A goldfish is a gooder pet than a snake.', wrong:'gooder', ans:'better' },
    { t:'fix', a:'tortoise', b:'rabbit', q:'A tortoise is slower then a rabbit.', wrong:'then', ans:'than' },
    { t:'fix', a:'mouse', b:'cat', q:'A mouse is more small than a cat.', wrong:'more small', ans:'smaller' },
    { t:'fix', a:'hippo', b:'pig', q:'A hippo is heavyer than a pig.', wrong:'heavyer', ans:'heavier' },
    { t:'fix', a:'lion', b:'fox', q:'A lion is stronger that a fox.', wrong:'that', ans:'than' },
    { t:'fix', a:'camel', b:'polarbear', q:"A camel's home is hoter than a polar bear's home.", wrong:'hoter', ans:'hotter' },
    { t:'fix', a:'rhino', b:'goat', q:'A rhino is more heavy than a goat.', wrong:'more heavy', ans:'heavier' },
    { t:'fix', a:'snake', b:'frog', q:'A snake is longger than a frog.', wrong:'longger', ans:'longer' },
    { t:'fix', a:'panda', b:'crocodile', q:'A panda is cuteer than a crocodile.', wrong:'cuteer', ans:'cuter' },
    { t:'fix', a:'shark', b:'dog', q:'A shark is a badder pet than a dog.', wrong:'badder', ans:'worse' },
    { t:'fix', a:'parrot', b:'duck', q:'A parrot is colorfuller than a duck.', wrong:'colorfuller', ans:'more colorful' },
    { t:'fix', a:'monkey', b:'cow', q:'A monkey is funnyer than a cow.', wrong:'funnyer', ans:'funnier' },
    { t:'fix', a:'tiger', b:'cat', q:'A tiger is stronger then a cat.', wrong:'then', ans:'than' },
    { t:'fix', a:'peacock', b:'chicken', q:'A peacock is beautifuler than a chicken.', wrong:'beautifuler', ans:'more beautiful' },

    // --- Unscramble the sentence (checks itself) ---
    { t:'scramble', a:'hippo', b:'sheep', ans:'A hippo is heavier than a sheep.' },
    { t:'scramble', a:'giraffe', b:'elephant', ans:'A giraffe is taller than an elephant.' },
    { t:'scramble', a:'rabbit', b:'tortoise', ans:'A rabbit is faster than a tortoise.' },
    { t:'scramble', a:'dolphin', b:'goldfish', ans:'A dolphin is more intelligent than a goldfish.' },
    { t:'scramble', a:'lion', b:'zebra', ans:'A lion is more dangerous than a zebra.' },
    { t:'scramble', a:'mouse', b:'cat', ans:'A mouse is smaller than a cat.' },
    { t:'scramble', a:'parrot', b:'duck', ans:'A parrot is more colorful than a duck.' },
    { t:'scramble', a:'koala', b:'dog', ans:'A koala is sleepier than a dog.' },
    { t:'scramble', a:'tiger', b:'cat', ans:'A tiger is stronger than a cat.' },
    { t:'scramble', a:'whale', b:'dolphin', ans:'A whale is bigger than a dolphin.' },
    { t:'scramble', a:'goldfish', b:'shark', ans:'A goldfish is a better pet than a shark.' },
    { t:'scramble', a:'snail', b:'rabbit', ans:'A snail is slower than a rabbit.' }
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
