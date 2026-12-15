// One stage of pressure per completed tour. Asymptotes keep every lane reachable.
export function pressure(round){
 const n=Math.max(0,round-1),growth=n/(n+6)
 return {
  round,pace:1+.46*growth,spacing:1-.19*growth,
  warning:2.45-1.06*growth,windup:.68-.28*growth,
  health:1+.78*growth,damage:1+1.1*growth
 }
}
