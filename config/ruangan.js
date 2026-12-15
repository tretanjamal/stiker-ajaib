(function(w){
const C=['#FFC93C','#3DDBB0','#FF5C8A','#4FB3FF','#8A63FF','#FF9A3C'],D=['#2B2A4C','#2B2A4C','#fff','#2B2A4C','#fff','#2B2A4C'],X={long:[1.5,42],short:[.7,44],small:[.9,26],big:[1,54],tall:[.7,48],heavy:[.85,46],light:[1,28]};
/* 23 kata sifat: kata:arti:lawan kata (arti hanya untuk peninjau, tidak tampil di gim) */
const L='big:besar:small|small:kecil:big|long:panjang:short|short:pendek:long|tall:tinggi:short|heavy:berat:light|light:ringan:heavy|soft:lembut:hard|hard:keras:soft|hot:panas:cold|cold:dingin:hot|wet:basah:dry|dry:kering:wet|full:penuh:empty|empty:kosong:full|open:terbuka:closed|closed:tertutup:open|bright:terang:dark|dark:gelap:bright|fast:cepat:slow|slow:lambat:fast|round:bulat:square|square:kotak:round'.split('|');
w.WORDS={};L.forEach((s,i)=>{const[k,id,o]=s.split(':'),x=X[k]||[1,38];w.WORDS[k]={k:k.toUpperCase(),id,opp:o,bg:C[i%6],tx:D[i%6],sx:x[0],fs:x[1]}});
/* a: area | n: nama benda | tt: masalah | ask: pertanyaan | pet: petunjuk kalimat (salah ke-2) | obj: gambar
   dims: keadaan awal | win: syarat selesai | fx: akibat tiap stiker (urutannya = letak di layar; jawaban sengaja berpindah-pindah) | sol: jawaban | desc: frasa/kalimat yang disusun */
const R=(a,n,tt,ask,pet,obj,dims,win,fx,sol,desc,o)=>Object.assign({a,n,tt,ask,pet,obj,dims,win,fx,sol,desc},o);
w.RUANGAN=[
R(0,'ladder','Kiko is stuck on the cabinet!','What kind of ladder does Kiko need?','The ladder is too short.','ladder',{len:150,w:116},{len:['>',220]},{short:{len:60},long:{len:300},big:{w:170}},['long'],'a long ladder',{k:[1005,256],slide:1}),
R(0,'car',"The toy car can't go into the tunnel!",'What kind of car can go in?','The car is too big.','car',{w:130,h:80},{w:['<=',100],h:['<=',60]},{big:{w:210,h:120},tall:{w:130,h:150},small:{w:60,h:40}},['small'],'a small red car'),
R(1,'boxes',"The boxes block Kiko's way!",'What kind of boxes can we lift?','The boxes are too heavy.','box',{y:0},{y:['<=',-100]},{light:{y:-150},heavy:{y:25},hard:{y:0,c:'#8E8E9A'}},['light'],'The boxes are light'),
R(1,'bridge',"Kiko can't walk on the jelly bridge!",'What kind of bridge does Kiko need?','The bridge is too soft.','bridge',{s:1,w:300},{s:['<=',.2]},{soft:{s:2},hard:{s:0},long:{w:380}},['hard'],'The bridge is hard'),
R(2,'river',"Kiko can't cross the river!",'What kind of river turns into ice?','The river is too warm.','river',{ice:0,wv:1},{ice:['>=',1]},{hot:{ice:-1},wet:{wv:1.8},cold:{ice:1}},['cold'],'The river is cold'),
R(2,'bucket',"The water wheel can't turn!",'What kind of bucket does it need?','The bucket is empty.','bucket',{f:0},{f:['>=',1]},{full:{f:1},empty:{f:0,e:1},dry:{f:0,dr:1}},['full'],'a full bucket'),
R(3,'lantern',"Kiko can't see in the cave!",'What kind of lantern does Kiko need?','The lantern is too dark.','lantern',{b:.1,y:-110},{b:['>=',1]},{dark:{b:0},light:{b:.1,y:-190},bright:{b:1}},['bright'],'The lantern is bright'),
R(3,'belt',"Kiko can't step on the moving belt!",'What kind of belt is safe for Kiko?','The belt is too fast.','belt',{v:9,sag:0},{v:['<=',2]},{fast:{v:14},slow:{v:1},heavy:{v:9,sag:1}},['slow'],'The belt is slow'),
R(3,'door',"Kiko can't go through the door!",'What kind of door does Kiko need?','The door is closed.','door',{o:0,s:1,lock:0},{o:['>=',1]},{open:{o:1},closed:{o:0,lock:1},big:{s:1.4}},['open'],'an open door')
];
/* 12 misi, 3 per area: r = nomor ruangan, l = nomor soal radio. Urutan ini juga urutan terbukanya misi. */
w.PER=3;
/* Benih 3 soal radio: bulat-hijau-besar, kotak-merah-kecil, kotak-biru-besar; letak jawaban berbeda-beda. */
w.SEED_RADIO=[12,9,14];
w.MISI=[{r:0},{r:1},{l:0},{r:2},{r:3},{l:1},{r:4},{r:5},{l:2},{r:6},{r:7},{r:8}];
})(typeof window!=='undefined'?window:global);
