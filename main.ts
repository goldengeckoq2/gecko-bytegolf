const f=require("fs"),n=f.readdirSync("/input")[0],b=f.readFileSync("/input/"+n);
f.writeFileSync("/output/"+n.slice(0,-3)+".out",b.map(c=>(c-65)>>>0<26||(c-97)>>>0<26?c^32:c))