const games = [
 {id:'nine', slug:'nine-below', cover:['71','Nine Below Trial Grounds against a sunset skyline'], summary:'A fast-paced, skill-based time trials game built around momentum, precision and roping mechanics. Swing through challenging courses, master aerial maneuvers, chase personal bests and unlock achievements. Or ditch the clock entirely and explore in Free Roam.', title:'Nine Below', shots:[
  ['sky-swing','Swinging above the Open Sky rooftops under a crescent moon','Open Sky'],
  ['sky-aim','Aiming the rope from a platform beside a cat in Open Sky','Open Sky'],
  ['sky-speed','Racing past gate 01 at 27.6 m/s in Open Sky','Open Sky'],
  ['rope-lab','Swinging between platforms toward gate 03 in Rope Lab','Rope Lab'],
  ['sky-hang','Hanging above the first gate in Open Sky with touch controls visible','Open Sky'],
  ['needle','Runner and blue cat on a platform near gate 01','The Needle'],
  ['terminal','Swinging toward the first gate above the skyline','Terminal Velocity'],
  ['riot','Riot with a green mohawk in the runner preview','Locker'],
  ['charlotte','Charlotte in Midnight Blue on the rooftop','Locker'],
  ['cj','CJ in black and gold in the runner preview','Locker'],
  ['cat','Natural coat selected for the cat familiar','Familiars'],
  ['blue-cat','Blue cat with Following selected','Familiars'],
  ['sky-above','Suspended above the first gate','Open Sky'],
  ['sky-trail','A curved trail marks the swing toward gate 02','Open Sky'],
  ['sky-flip','Upside down below gate 02','Open Sky'],
  ['sky-ground','Aiming up from the long lower platform','Open Sky'],
  ['sky-run','Moving along the platform with the rope guide raised','Open Sky'],
  ['lab-approach','Approaching gate 03 under the crescent moon','Rope Lab'],
  ['lab-hang','Hanging to the right of gate 03','Rope Lab'],
  ['lab-kick','Kicking out on the left side of the swing','Rope Lab'],
  ['lab-return','Leaning back above the landing platform','Rope Lab'],
  ['lab-streak','Leaving a short trail just above gate 03','Rope Lab'],
  ['lab-arc','Swinging wide across the gap at 8.1 m/s','Rope Lab'],
  ['lab-line','A near-vertical rope over the third gate','Rope Lab']
 ], focus:'Include the build number and what happened just before the issue.'},
 {id:'pip', slug:'ball-game', summary:'Currently in early development.', title:'Ball Game (working title)', shots:[
  ['82','An eight ball and a hockey puck on a basketball court with a hoop'],
  ['86','Pip and Puck face off in the arena with touch controls'],
  ['84','Playtest menu with local and solo practice options']
 ], focus:'Include the level and build number so the team can retrace your steps.'}
]
const awards = ['Genesis Tester','Founding Alpha','Alpha Tester','Closed Beta Tester','Open Beta Tester','Bug Hunter','Exterminator','Game Changer','Day One']

// Also consumed by the private Node preview.
if(typeof module!=="undefined")module.exports={games,awards}
