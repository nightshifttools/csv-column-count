import{readFileSync}from'fs';
let s=readFileSync(process.argv[2],'utf8'),lines=s.split('\n');
if(lines.at(-1)==='')lines.pop();
let out=lines.map(line=>{let n=1,q=false;for(let i=0;i<line.length;i++){let c=line[i];if(c=='"'){if(q&&line[i+1]=='"')i++;else q=!q}else if(c==','&&!q)n++}return n});
if(out.length)process.stdout.write(out.join('\n')+'\n');
