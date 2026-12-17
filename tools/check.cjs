const {spawnSync}=require('node:child_process')
const unit=['tests/upgrades.cjs','tests/tempo.cjs','tests/doom-summon.cjs','tests/pose-continuity.cjs','tests/cast-details.cjs','tests/icons.cjs']
const browser=['tests/sanctum-clock.cjs','tests/tempo-ui.cjs','tests/audio-levels.cjs','tests/power-audio.cjs','tests/power-skills.cjs','tests/roster-rework.cjs','tests/upgrades-ui.cjs','tests/interface-effects.cjs','tests/offline.cjs','tests/runner-03.cjs','tests/verify.cjs','tests/cycle-test.cjs','tests/visual-regression.cjs']
const files=process.argv.includes('--unit')?unit:[...unit,...browser]
for(const file of files){
 console.log('Checking:',file)
 const result=spawnSync(process.execPath,[file],{stdio:'inherit',env:{...process.env,SKIP_SHOTS:'1'},timeout:600000})
 if(result.error){console.error(result.error);process.exit(1)}
 if(result.status!==0)process.exit(result.status||1)
}
console.log('PASS:',files.length,'required release checks')
