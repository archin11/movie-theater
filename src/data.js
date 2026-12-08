export const movies = [
 {id:1,title:'The Dark Knight',genre:'Action',year:2008,language:'English',rating:9.0,minutes:152,image:'film8',description:'A new criminal mastermind pushes Gotham and its protector to their limits.'},
 {id:2,title:'Shutter Island',genre:'Thriller',year:2010,language:'English',rating:8.2,minutes:138,image:'film2',description:'A detective investigates a disappearance at an isolated psychiatric institution.'},
 {id:3,title:'The Intouchables',genre:'Drama',year:2011,language:'French',rating:8.5,minutes:112,image:'film10',description:'An unlikely friendship changes two lives.'},
 {id:4,title:'The Godfather',genre:'Drama',year:1972,language:'English',rating:9.2,minutes:175,image:'film5',description:'A powerful family faces a changing world and an uncertain succession.'},
 {id:5,title:'Terminator 2',genre:'Action',year:1991,language:'English',rating:8.6,minutes:137,image:'film3',description:'A protector from the future races to prevent a catastrophe.'},
 {id:6,title:'Shrek',genre:'Animation',year:2001,language:'English',rating:7.9,minutes:90,image:'film9',description:'An unlikely hero embarks on a fairy-tale adventure.'},
 {id:7,title:'The Wolf of Wall Street',genre:'Drama',year:2013,language:'English',rating:8.2,minutes:180,image:'film4',description:'Ambition and excess collide in the world of high finance.'},
 {id:8,title:'Snatch',genre:'Crime',year:2000,language:'English',rating:8.2,minutes:102,image:'film6',description:'A stolen diamond brings a cast of unlikely characters together.'},
 {id:9,title:'Hachi: A Dog’s Tale',genre:'Drama',year:2009,language:'English',rating:8.1,minutes:93,image:'film7',description:'A story of loyalty and an extraordinary friendship.'}
];
export const snacks=[{id:'pop',name:'Classic popcorn',price:180,icon:'🍿'},{id:'drink',name:'Chilled cola',price:100,icon:'🥤'},{id:'combo',name:'Cinema combo',price:320,icon:'🍿'}];
export const shows=['11:30 AM','2:45 PM','6:15 PM','9:30 PM'];
export const seatPrice=s=> 'EF'.includes(s[0])?350:250;
export const total=(seats,food)=>seats.reduce((n,s)=>n+seatPrice(s),0)+snacks.reduce((n,f)=>n+f.price*(food[f.id]||0),0);
export const filterMovies=(q,g,l,r)=>movies.filter(m=>m.title.toLowerCase().includes(q.toLowerCase().trim())&&(g==='All'||m.genre===g)&&(l==='All'||m.language===l)&&m.rating>=r);
export const occupied=(movie,day,show)=>Array.from({length:48},(_,i)=>String.fromCharCode(65+Math.floor(i/8))+(i%8+1)).filter((s,i)=>(i*7+movie+day*3+shows.indexOf(show)*5)%13<2);
