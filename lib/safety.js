// First, fast check. The AI check in sanktye.js catches what a word list misses.
const RISK = /suicid|suisid|kill(ing)? myself|end(ing)? my life|take my (own )?life|want(ed)? to die|wanna die|better off dead|don'?t want to (live|be alive|wake up)|hurt(ing)? myself|cut(ting)? myself|touye t[eè]t|vle mouri|anvi mouri|pa vle viv|fini ak lavi m|me tuer|me suicider|envie de mourir|veux mourir|plus envie de vivre|en finir avec (la|ma) vie|matarme|quiero morir|quitarme la vida|no quiero vivir|hacerme daño/i;
export const wordRisk = s => RISK.test(s.normalize('NFC').replace(/[’‘]/g, "'"));
