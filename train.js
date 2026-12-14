
/* TASK E: 

Shunday function tuzing, u bitta string argumentni qabul 
qilib osha stringni teskari qilib return qilsin.
MASALAN: getReverse("hello") return qilsin "olleh"

*/

 
// Yechim:
/*
function getReverse(Jumla){
  const soz =  Jumla.replaceAll(" ", "").toLowerCase().split("").reverse().join("")
  return soz
}


console.log( getReverse( "  H E L L O  " ) );

*/









/* TASK D : 

Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala 
string bir hil harflardan iborat bolsa true aks holda false qaytarsin

MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;

*/







// Yechim: 

/*
function checkContent(word1, word2){
  const soz1 = word1.replaceAll(" ", "").toUpperCase().split("").sort().join("");
  const soz2 = word2.replaceAll(" ", "").toUpperCase().split("").sort().join("");

  return soz1 === soz2;  // Bu usul ham ishlaydi

  
 
 if(soz1 === soz2){
    return true;
  } else{
    return false;
  }
 
 
}

*/



/*
console.log(  checkContent( "KITLAR", "KITARL   " )  );
*/












/*

TASK-C 

Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, 
hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method 
ishga tushgan vaqt ham log qilinsin.
MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! 
shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!





//Yechim :


const moment = require("moment");



class Shop{

  non;
  lagmon;
  cola;


  constructor(non,lagmon,cola){
    this.non = non;
    this.lagmon = lagmon;
    this.cola = cola;
  }



  qoldiq(){
    const time = moment().format("HH:mm");
    console.log(` Hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lag'mon va ${this.cola}ta cola mavjud! `  )

  }


  
  sotish(item, buyamount){
    if(item==="non" && this.non >= buyamount){
      this.non -= buyamount
    } else if(item==="lag'mon"){
      this.lagmon -= buyamount;

    } else{
      this.cola -= buyamount;
    }

  }


  
  qabul(addItem,enteredItem){
    if(addItem==="non" && enteredItem >= 0){
      this.non += enteredItem;
    } else if(addItem==="lag'mon"){
      this.lagmon += enteredItem;
    } else{
      this.cola += enteredItem;
    }

  }


}


const shop = new Shop(4,5,2);

//shop.qoldiq();   Keyingi Run qilishda Vaqt Farqini ko'ra olish uchun Commentga olib qo'yildi.

shop.sotish("non",3);

shop.qabul("cola",4);

shop.qoldiq();




*/















/*

TASK B: 

Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda o'sha stringda 
qatnashgan raqamlarni sonini bizga return qilsin.

MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

*/





// Yechim :

/*

function countDigits (Jumla){
  let natija = 0;

  for(let i = 0; i < Jumla.length; i++){
    if(Jumla[i] >= 0 && Jumla[i] <= 9){
      natija++
    }
  }

  return natija;


}


console.log(  countDigits("Timur28Rustamov173013")  );


*/












/*

TASK A

Harf sifatida kiritilgan birinchi parametr, 
kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
Funktsiya tuzing

Masalan: countLetter("e", "engineer")
'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
3 sonini qaytaradi







//  Masalani yechimi: 


function countLetter(letter, word) {

  let count = 0;
  
  
  for (let i = 0; i < word.length; i++) {
    if (word[i] === letter) {
      count++;
    }
  }


  return count;


}


console.log(countLetter("e", "engineer")); 


*/

















/*
Callback Funksiyalar o'zi nima ? Callback Funksiyalar bu shunday 
Funksiyaki - U boshqa Funksiya Ichiga Yoziladi Keyinchalik Run bo'lishi Uchun, Endi aynan shu Narsadan Kelib chiqqan Holda 
Biz ko'rgan Ko'plab Funksiyalar Misol uchun: Hozirgi Mashu ko'rganimiz "(err,data)=>{}"   Callback Function xisoblanadi chuki U ham Boshqa Funksiya Ichiga Yozilyapti va qachonki Ma'lum Bir harakatdan keyin ishga Tushyapti, Va yana   "Get (req,res)", "Post(req,res)", "fs.readFile(err, data) and fs.writeFile(err,data)", setTimeout( ..., ()=>{} )
  va Yana Boshqa Ko'plab Funksiyalar (aslida) "Callback" Funksiyalar Xisoblanadi. 
  Endi Asosiy Xulosa shu Bo'lyaptiki  Bu "Callback" funksiyalar Bu IT olamida, Platformlarda Deyarli Hamma Joyda ishlatilar Ekan, ya'ni Biz yatdik Ular 
  Boshqa Funkiya ichiga Yoziladi Keyinchalik Run bo'lishi uchun Endi shunda Nima Bo'lyapti, ya'niyki Platformda Bir Harakat Bo'lganda Keyin shu 
  Funksiyani Ishga tushir Degan Holat Bo'lyapti,ya'ni Callback qil deyapti,  Misol uchun Shu Linkka Kirilganda Bu funksiyani "Callback" qil deyapti, 
  shunda Tashqi Funksiya Bu aynan shu Page kirilishini Ta'minlasa, Ichki shu "Callback" funksiya aynan o'sha Page chiqarib berishni ta'minlaydi.
 Yoki yana mana Misol uchun shu Ko'dimizda Eng pasda yozdik "maslahatBering" Funksiyasini (Uni biz Call qilyapmiz), Unda Biz ko'rdik Uning Ichida shu callback funksiyamiz Mavjud (err,data)=>{} 
   Endi Hozir Bu yerda Nima bo'lyapti tashqi funksiya Yosh Kirishini Ta'minlayatgan Bo'lsa Endi shunda ichki Fnksiya aynan shu Yosh kirganda ishlayapti Ya'ni Bir harakat sodir bo'lganda Keyin shu Funksiya Ishga tushmoqda 
   Hop biz bildik Demak IT olamida Ko'p Ishlar shu Callback asoida ishlar Ekan, Endi Aynan qaysi ishlar mana shu Callback asosida ishlamaydi, Bularni oddiy Tassavur qilsak bo'ladi 
   ya'ni Ularning Bo'lishi ishlashi (callback qilinishi shart emas) uchun Boshqa bir harakat bo'lishi shart Bo'lmaydi, 
   Misol uchun oddiy Matematik Xisob kitoblar Ular oddiy Xisob kitoblar Xisoblanadi Ular boshqa Harakat bo'lganda keyin sodir Bo'lishi shart emas
   Ular shunday Bo'lib ketaveradi, Yoki Yana Foydalnuvchi Ismini o'gartirishi, Bu holatda Ham "Callback" bo'lmaydi chunki Mantiqan o'ylasak biror bir 
   harakatdan Keyin FoydaLanuvchi ismini o'zgartiradi Deya Olmaymiz. 
   
   Endi yana shunday Holatlar  bor Bir harakat bo'lganda bo'lganda Ko'plab Callbacklar ishlash Holati Bor, Misol uchun Foydalanuvchi Bir Tugmani bosganda Bir Nechta ishlar bo'lishi, Bu holatni Callback aslida qils Bo'ladi Lekin 
   Ko'd juda uzun va Mujmual Bo'lib qoladi, Uning O'rniga xuddi shu Callback ga o'xshash funksiya bor shu Bilan qilinadi.
   Demak shu holatda Ham "Callback" ishlamaydi 
   */





   /*
console.log("Jack Ma's Advices");

const Jack = [
"Be a good Student", // 0-20
"Choose a Good Boss, and do mistakes", // 20-30
"Work for yurself", //30-40
"Be good at what you are doing", //40-50
"Invest in Youth", //50-60
"You can have a rest" //60-X

]

*/





/*
const advice30th = Jack[1]
console.log(advice30th);
*/


/*

function maslahatBering (age,callback){
  if( typeof age !== "number" ) callback("insert a number", null);
  else if(age <= 20 ) callback(null, Jack[0] );
  else if (age>20 && age<=30) callback(null, Jack[1]);
  else if(age>30 && age<=40) callback(null, Jack[2]);
  else if(age>40 && age<=50) callback(null, Jack[3]);
  else if(age>50 && age<=60) callback(null, Jack[4]);
  else{
      callback(null, Jack[5]);
   
  }

}





console.log("Fuzayl");



maslahatBering(65, (err,data)=>{
  if (err){
    console.log("ERROR:", err);
  }  else{
    console.log("Javob:", data);
  }

}  );




console.log("Yusuf");



*/



















/*

Asynchronous Dasturlash 

Async va (then, catch) holati :

*/






/*

const SteveJobsWords = [
  "Keep searching for what you love", //0-20
  "Endure to problems and Rebuild", //20-30
  "Work to build Better Mindset", //30-40
  "Take Smart people along your side", //40-50
  "Care about youngers, invest in them", //50-60
  "Have a rest, spend your time to Family" //60-X
]


async function SteveJobsSayAdvice( age ) {
  if(typeof age !== "number") throw new Error ("Iltimos Raqam kiriting");
  else if(age <= 20 ) return SteveJobsWords[0];
  else if(age > 20 && age <= 30) return SteveJobsWords[1];
  else if(age > 30 && age <= 40) return SteveJobsWords[2];
  else if(age > 40 && age <= 50) return SteveJobsWords[3];
  else if(age > 50 && age <= 60) return SteveJobsWords[4];
  else{
    return new Promise(  (resolve, reject) =>{
      setTimeout( function(){
        resolve(SteveJobsWords[5])
      }, 5000 );
    } );

  }

}

  
 */




/* 

Demak Biz Ko'rdik Asynchronous Funksiyalar "SetTimeout" bilan
ishlamas ekan Ular bu "setTimeout" bilan Faqat "Promise" orqali ishlaydi
Hozirchali "Pormise" ularga shu "Set Timeout" ni chiqarib bera oladi.
Endi hozir shu Tepaga shu "SetTimeout" ni qo'yaylik Endi shunda 
Bu Asynch "Await" ko'dlari Toki o'sha Bir stepdagi SetTimeout Tugamagunigacha Boshqa
Stepga O'tmaydi. Hozir shuni Ko'raylik: Demak mana ko'rdik 1 chi stepning "SetTimeouti" tugamagunigacha boshqa Steplar ishga Tushmadi



"SetInterval" esa  Asnchronous (Await da) Ko'dlarda faqat Bir martta ishlaydi bo'ldi, U boshqa ishlamaydi
Bundan qandeydir O'zimiz qilgan Fikr shunday Bo'lyaptiki "Await" aytganmiz
U bir step tugagandan keyin Boshqa Stepga O'tishi kerak, Demak shunga Asosan 
U bir stepni qayta qayta chiqarmasligi kerak, U boshqa Stepga O'tihsi kerak Va shu Sabab
"SetInterval" bir marta ishlaydi bo'ldi, Bir marta chiqaradi Stepni bo'ldi, uni yana qayta qayta
chiqarmasligi kerak U boshqa Stepga O'tishi kerak.

*/
   
 









 // Then va Catch orqali Run qilish (Call qilish) :


// console.log("Passed here 1")


/*
setTimeout( function(){
  console.log("Yusuf Rustamov");
}, 2000  );
*/




/*

console.log("Passed here 1")


SteveJobsSayAdvice(35).then(data => {

  console.log("Men bu");

  SteveJobsSayAdvice(20).then(data => {
    console.log("Javob:", data);
  
} ).catch(err =>{
  console.log("Error:",err);
})


  SteveJobsSayAdvice(45).then(data => {
  console.log("Javob:", data);
} ).catch(err =>{
  console.log("Error:",err);
})

console.log("Men ham");
;


  console.log("Javob:", data);
} ).catch(err =>{
  console.log("Error:",err);
})





console.log("Passed hare 2");


*/















/*  "await" haqida, Uni Asynchrnonous bilan ishlashi haqida
tepadegi Misol bilan tushuntirilgan  

Endi biz ko'rdik Biz agar Bir necha Yosh guruhlarini birdaniga Kiritib yuborsak Ham Platforma
Dastur, Ko'dlar ishlayveradi, Lekin aynan shu Ko'dlar Juda Ko'payib Mujmual bo'lib Ketyapti 
shu Async (Then va Catch) holatida, Va yana shunisi Ma'lum Bo'ldiki 
Bu  Async (Catch va Then)  ular O'zi aslida shu "Await" ni boshqa Bir 
Synonym Versiyasi ekan, Biz buni bilmasdik Ahamiyat Bermagan ekanmiz. Ya'ni biz Bilardik
Bu  "Await" Foydalanuvchi Platformga Kirganda Bitta Tugmani Bosganda Deylik shu Tugma 
3 ta Ishni amalga oshirsin, Ya'ni Misol uchun "Buy Now" deyilganda birdaniga 3 ta ishni 
amalga oshirsin Misol uchun Birinchi Foydalanuvchi Valid account mi shuni tekshirsin, 
Ikkinchi Maxsulot Bor yo'qligini Tekshirsin, uchinchi Keyin Bank ma'lumotlarini chiqarsin Deylik
Endi shu yerda "Await" Bu ishlarni hammasini Qat'iy Holatda 
Ketma-ket bo'lishini Ta'minlaydi, ya'ni Bir ishdan Hali Bo'lmasidan Oldin boshqa ishni chiqarib yubormaydi, Misol uchun
Maxsulot Bor yo'qligini Tekshirish Nisbatan vaqt olyapti Database Sekin ishlayapti Deylik
Endi shunda Javob Kelmayatgandan keyin 2chi Ishga Bank ma'lumotlarini chiqarish Holatiga o'tkazib yubormaydi
shu "Await", U qati'yan kutadi, Lekin shu Kutish Mobaynida 
Single Thread (Event Loop) kutib turmaydi Boshqa Foydalanuvchilardan kelgan "Requestlarni"
amalga oshirib Turaveradi

Endi shu Tepada Ko'rgan Asynch (Then va Catch) ham aslida shunday ekan U ham Xuddi shu 
"Await" kabi ishlar ekan, ya'ni Pasda Terminalda Ko'rdik 3 ta age berib ko'rdik
qayta yozib, to'liq Ko'dlarni, Ichma ich qilib shunda Ular ham Natijalarni ketma-ket chiqardi
Ikkinchisini Birinchisidan oldin chiqarmadi, qat'iy ketma-ketlik bo'ldi.

*/






// Await orqali Run (Call) qilish holatini 
// ko'raylik Misolini Ko'raylik :






/*
    console.log("Istanbul is good");
     
*/

  



  /*setTimeout( function(){
  console.log("Yusuf Rustamov");
 }, 2000  );*/

  /*const javob1 = await SteveJobsSayAdvice(20);
  setTimeout(function(){
  console.log(javob1) },  2000); */  //  "setTimoeut" ni "Await" ham kutmas Ekan, o'zini ichida ham Bir javobga Bog'lgan edik Kutmadi Va Tashqarga ham Alohida "Set Timeout" qo'ygan edik uni ham Kutmadi






/*
  
async function run() {
 

  const javob1 = await SteveJobsSayAdvice(82);
  console.log(javob1);

  const javob2 = await SteveJobsSayAdvice(41);
  console.log(javob2);

  const javob3 = await SteveJobsSayAdvice(31);
  console.log(javob3);

  console.log("Green");
  
}


run();






console.log("Italy is good");
console.log("Italy is good");
console.log("Italy is good");
console.log("Italy is good");



*/

