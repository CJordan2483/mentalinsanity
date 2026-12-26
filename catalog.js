const games = [
 {id:'nine', slug:'nine-below', title:'Nine Below', shots:[
  ['71','Trial Grounds title screen with a hooded runner against the sunset'],
  ['75','Swinging above the rooftops in Original Dojo'],
  ['79','Landing on a platform beneath a crescent moon'],
  ['77','Rope practice beside the tower in Original Dojo'],
  ['73','Starting platform and mobile controls in Original Dojo']
 ], focus:'Include the build number and what happened just before the issue.'},
 {id:'pip', slug:'ball-game', title:'Ball Game (working title)', shots:[
  ['82','An eight ball and a hockey puck clash across a pool table'],
  ['86','Pip and Puck face off in the arena with touch controls'],
  ['84','Playtest menu with local and solo practice options']
 ], focus:'Include the level and build number so the team can retrace your steps.'}
]
const awards = ['Genesis Tester','Founding Alpha','Alpha Tester','Closed Beta Tester','Open Beta Tester','Bug Hunter','Exterminator','Game Changer','Day One']

// Also consumed by the private Node preview.
if(typeof module!=="undefined")module.exports={games,awards}
