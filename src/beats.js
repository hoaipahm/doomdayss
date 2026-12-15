// Seconds to clear the pose and fractional contact time for Q, E, F, R.
// Simulation damage and cooldowns are independent of visual playback.
const beats=[
 [[.76,.28],[.67,.19],[.79,.37],[1.27,.43]], // Shield throw, brace, rush, rally
 [[.54,.23],[.81,.27],[.83,.46],[1.39,.49]], // Kinetic release
 [[.62,.24],[.92,.34],[.82,.24],[1.49,.42]], // Repulsor and reactor
 [[.82,.46],[1.12,.44],[1.39,.62],[1.58,.53]], // Gamma smash
 [[.75,.29],[.92,.36],[1.03,.31],[1.55,.49]], // Hammer and storm
 [[.78,.33],[.94,.32],[.95,.38],[1.61,.52]], // Portal caster
 [[.87,.38],[.92,.31],[1.06,.39],[1.62,.54]], // Stone convergence
 [[.65,.28],[1.07,.48],[.98,.33],[1.48,.46]], // Solar spear
 [[.73,.3],[.94,.29],[.87,.35],[1.52,.51]], // Astral veil
 [[.88,.47],[.8,.27],[.99,.46],[1.61,.55]], // Colossus
 [[.81,.36],[.96,.36],[.96,.36],[1.49,.36]], // Doom
 [[.83,.36],[.97,.37],[1.03,.26],[1.55,.46]], // Chain and hellfire
 [[.64,.23],[.87,.27],[.99,.34],[1.42,.42]], // Crescent
 [[.91,.44],[1.09,.38],[1.11,.42],[1.64,.53]], // Abyss
 [[.74,.33],[.89,.35],[.86,.44],[1.38,.5]], // Symbiote bite
 [[.57,.21],[.65,.17],[1.18,.39],[1.41,.34]], // Web and mechanical limbs
 [[.92,.43],[.91,.29],[1.08,.36],[1.54,.49]], // Polarity
 [[.59,.29],[1.07,.39],[.77,.33],[1.36,.27]], // Claw flurry
 [[.71,.32],[.91,.4],[.65,.24],[1.66,.52]], // Illusions
 [[.88,.4],[1.08,.43],[.94,.37],[1.59,.54]], // Drone convergence
 [[.78,.31],[1.06,.39],[.91,.28],[1.65,.53]], // Golden guardian
 [[.91,.46],[1.12,.31],[.84,.25],[1.62,.44]] // Void
]
export const castBeat=(id,i,voidForm=false)=>beats[id===20&&voidForm?21:id][i]
export function poseTime(t,contact){
 if(t<=0||t>=1||contact===.36)return t
 // A rational time warp hits the desired contact with no velocity jump.
 const a=.36*(1-contact)
 return a*t/(a*t+.64*contact*(1-t))
}
