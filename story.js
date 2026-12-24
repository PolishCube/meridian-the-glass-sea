// Each reading is [x coefficient, y coefficient, total]. All values are whole numbers.
export const rooms = [
  {
    id:'pier', title:'Moon Pier', device:'Lamps', needs:[],
    goal:'Light the way down', speaker:'Nia',
    line:'That little whale keeps circling the pier. She won’t dive into the dark. Can you turn on the lamps?',
    clue:['Tracks','Two trails of bubbles. The big ones go under the ice. The little ones stop here.'],
    part:'fuse',
    task:'Set the brightness of the blue lamp (x) and the gold lamp (y). Make both readings match.',
    rows:[[1,1,7],[2,1,10]], mode:'combine', action:'Light the pier',
    hints:[
      ['A   x + y = 7\nB   2x + y = 10','Both readings use one gold lamp. What does B have that A doesn’t?'],
      ['B − A\n(2x + y) − (x + y) = 10 − 7','Tap B − A. The two y terms cancel. The difference is one blue lamp.'],
      ['x = 3\n3 + y = 7','Set x to 3. How much more light do you need to reach 7?']
    ],
    result:'The little whale swims through the lights and nudges our dive bell. I think she wants us to follow.'
  },
  {
    id:'bell', title:'Dive Bell', device:'Tanks', needs:['pier'],
    goal:'Steady the dive bell', speaker:'Pip',
    line:'We’re leaning to port. I just slid all the way across the floor. Twice.',
    clue:['Gauge','The upper gauge measures total ballast. The lower one measures how much heavier the left side is.'],
    task:'Fill the left (x) and right (y) tanks. Together they need 9 litres. The left needs 3 more than the right.',
    rows:[[1,1,9],[1,-1,3]], mode:'combine', action:'Start the dive',
    hints:[
      ['A   x + y = 9\nB   x − y = 3','A has a positive y. B has a negative y. How could you make them disappear?'],
      ['A + B\n2x = 9 + 3','Add the readings. One y cancels the other, leaving two equal x amounts.'],
      ['2x = 12   →   x = 6\n6 + y = 9','Divide 12 by 2 for the left tank. What’s left of the 9 litres?']
    ],
    result:'We’re level! Something rolled out from under my seat. Is that Tess’s listening coil?'
  },
  {
    id:'post', title:'Listening Post', friend:'Tess', needs:['bell'], part:'coil',
    goal:'Help Tess listen', speaker:'Tess',
    line:'I’ve been trying to hear the calf’s call. I left my listening coil in the dive bell. Can you get it?',
    clue:['Log','Glass whales find their families by echo. Each calf learns a call from its mother.'],
    result:'There! One short call, then a long one. I hear the same pattern beyond the Frost Gate. We need to clear both channels.'
  },
  {
    id:'kelp', title:'Kelp Forest', device:'Fans', needs:['post'],
    goal:'Part the kelp', speaker:'Tess',
    line:'She’s tangled in the fronds. A slow swirl will part them without scaring her.',
    clue:['Fronds','Look at those glowing specks. They flash in pairs when the calf calls.'],
    task:'Set the small fan (x) and large fan (y). The large fan turns 2 ticks faster.',
    rows:[[2,1,11],[-1,1,2]], mode:'sub', replace:'y', action:'Part the kelp',
    hints:[
      ['B   y = x + 2','Substitution means swapping equal things. Which letter in A can you replace with x + 2?'],
      ['2x + (x + 2) = 11\n3x + 2 = 11','Replace y in A. Group the three x terms, then subtract 2 from both sides.'],
      ['3x = 9   →   x = 3\ny = 3 + 2','Divide 9 by 3, then put that value into B to find the large fan speed.']
    ],
    result:'She’s free! She’s carrying a ribbon of kelp on her nose. I think that’s for you.'
  },
  {
    id:'mill', title:'Current Mill', device:'Rotors', needs:['post'],
    goal:'Turn the current', speaker:'Pip',
    line:'The current is carrying us backwards. I’ve seen that same orange fish four times now.',
    clue:['Ribbon','This strip of cloth points with the current. Someone stitched a tiny whale on it.'],
    task:'Set the upper rotor (x) to 2 less than twice the lower rotor (y). Their combined drive must reach 10.',
    rows:[[1,2,10],[1,-2,-2]], mode:'sub', replace:'x', action:'Turn the current',
    hints:[
      ['B   x = 2y − 2','We know how to write x in terms of y. Which letter in A can we swap for 2y − 2?'],
      ['(2y − 2) + 2y = 10\n4y − 2 = 10','Replace x. Add 2 to both sides to get rid of the minus 2.'],
      ['4y = 12   →   y = 3\nx = 2 × 3 − 2','Divide by 4 to find y. Double it and subtract 2 for x.']
    ],
    result:'The current turns. That orange fish just shot past us, facing forwards this time.'
  },
  {
    id:'gate', title:'Frost Gate', device:'Heaters', needs:['kelp','mill'],
    goal:'Open the ice channel', speaker:'Pip',
    line:'The ice has sealed the gate. Heat it gently. A sudden crack could send our little friend racing away.',
    clue:['Seal','An old surveyor’s seal. The symbol shows a whale passing between two stars.'],
    task:'Balance the inner (x) and outer (y) heaters. Multiply a whole row to make matching terms.',
    rows:[[1,1,8],[2,3,19]], mode:'scale', action:'Thaw the gate',
    hints:[
      ['A   x + y = 8\nB   2x + 3y = 19','B has twice as much x as A. Can you double every part of A, including the total?'],
      ['2A   2x + 2y = 16\nB   2x + 3y = 19','Choose ×2 for A. Subtract 2A from B so the x terms cancel.'],
      ['B − 2A   →   y = 3\nx + 3 = 8','Put y back into the original A. How much of the 8 is left for x?']
    ],
    result:'The old gate slides apart. There’s a brass key in the ice. Nia’s been looking for one of those.'
  },
  {
    id:'chart', title:'Chart Room', friend:'Nia', needs:['gate'], part:'key',
    goal:'Open Grandad’s chart', speaker:'Nia',
    line:'Grandad mapped every winter crossing. His chart table has a brass lock. Did you see a key at the gate?',
    clue:['Sketch','A drawing of Grandad on Moon Pier. Beneath his boots, a family of whales floats among the stars.'],
    result:'Look! That second call is her mum, on the far side of the reef. Grandad marked a safe crossing where two paths meet.'
  },
  {
    id:'reef', title:'Mirror Reef', device:'Mirrors', needs:['chart'],
    goal:'Guide the calf', speaker:'Nia',
    line:'Every mirror makes another little whale. She’s following her own reflection. Let’s give her one clear path.',
    clue:['Glass','These crystals grow a layer every winter. The largest one has more rings than Grandad is years old.'],
    task:'Tilt the west (x) and east (y) mirrors. Scale one reading until opposite terms cancel when added.',
    rows:[[2,1,13],[3,-2,2]], mode:'scale', action:'Align the mirrors',
    hints:[
      ['A   2x + y = 13\nB   3x − 2y = 2','B has −2y. What multiplier on A would give you +2y?'],
      ['2A   4x + 2y = 26\nB   3x − 2y = 2','Double A and add B. The positive and negative 2y terms cancel.'],
      ['7x = 28   →   x = 4\n8 + y = 13','Divide both sides by 7. In the original A, two lots of 4 leave how much for y?']
    ],
    result:'One beam, one little whale. Her mum’s light is just visible in the distance.'
  },
  {
    id:'trench', title:'Echo Trench', device:'Sonar', needs:['reef'],
    goal:'Separate the calls', speaker:'Tess',
    line:'I hear both of them at once! If we separate the calls, Nia can draw their paths.',
    clue:['Shell','Hold the shell up to your ear. That ticking sound is Pip trying to be very, very quiet.'],
    task:'Find the calf’s signal (x) and her mum’s (y). Scale both rows to make a matching pair of terms.',
    rows:[[2,3,24],[3,2,26]], mode:'scale', action:'Split the signals',
    hints:[
      ['A   2x + 3y = 24\nB   3x + 2y = 26','What’s the smallest number that both 2 and 3 divide into evenly? Make that many x terms in each row.'],
      ['3A   6x + 9y = 72\n2B   6x + 4y = 52','Triple A and double B. Subtract 2B from 3A to leave only y.'],
      ['5y = 20   →   y = 4\n2x + 12 = 24','Divide by 5 to find y. Subtract 12 from 24, then divide by 2 to get x.']
    ],
    result:'Two clear calls! I’ve sent both tracks to Nia. The ice is thin enough for one opening.'
  },
  {
    id:'crossing', title:'Star Crossing', device:'Beacon', needs:['trench'],
    goal:'Bring them together', speaker:'Nia',
    line:'I can see them both! Put the beacon where their paths cross. That’s where they can surface together.',
    clue:['Stars','The stars below us aren’t reflections. A thousand tiny creatures have lit up under the ice.'],
    task:'Tap or drag the beacon to the crossing. Read x across and y up. Both paths must pass through your point.',
    rows:[[1,1,9],[-1,1,-5]], mode:'graph', action:'Send the beacon',
    hints:[
      ['A   x + y = 9\nB   y = x − 5','Every point on a line works for that equation. Look for the one point shared by both lines.'],
      ['x + (x − 5) = 9\n2x = 14','You can also substitute. Put x − 5 in place of y in A. Add 5 to each side.'],
      ['x = 7\ny = 7 − 5','Count 7 across from zero. Now go up by the value of y and send your beacon.']
    ],
    result:'The two tracks meet. Right beneath us, the ice begins to glow.'
  }
];

export const items = [
  {id:'fuse', name:'Lamp fuse', from:'pier', icon:'tool', detail:'A fresh fuse for the lamps on Moon Pier.'},
  {id:'coil', name:'Listening coil', from:'bell', icon:'coil', detail:'Tess can use this coil at the Listening Post.'},
  {id:'key', name:'Brass key', from:'gate', icon:'key', detail:'A tiny whale is stamped on it. It fits the lock on Nia’s chart table.'}
];
export const ending = 'Two noses break the surface, so close that the spray lands on my boots. The calf lays her ribbon of kelp across her mum’s back. Then they dive together. Grandad hands me his pencil. “Your turn to draw the way home.”';
