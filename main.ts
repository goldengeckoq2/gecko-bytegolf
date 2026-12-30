// xor 32 flips the case bit: A-Z 65-90, a-z 97-122; everything else passes through
// byte-golf: ascii case swap
const f=require('fs'),n=f.readdirSync('/input')[0],b=f.readFileSync('/input/'+n);f.writeFileSync('/output/'+n.slice(0,-3)+'.out',b.map(c=>(c-65)>>>0<26||(c-97)>>>0<26?c^32:c))