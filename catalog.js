const games = [
 {id:'nine', slug:'nine-below', title:'Nine Below', focus:'Include the build number and what happened just before the issue.'},
 {id:'pip', slug:'ball-game', title:'Ball Game', focus:'Include the level and build number so the team can retrace your steps.'}
]
const awards = ['Genesis Tester','Founding Alpha','Alpha Tester','Closed Beta Tester','Open Beta Tester','Bug Hunter','Exterminator','Game Changer','Day One']

// Also consumed by the private Node preview.
if(typeof module!=="undefined")module.exports={games,awards}
