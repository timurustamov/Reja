// const name = "Timur";
// console.log(name);




/* 
Yangi bir Loyihani boshlaymiz Uning nomi "Reja" loyihasi bo'ladi. Biz shunday qilamizki 
Bu Loyihani hammayo'gi ya'ni xatto Frontend qismidan tortib o'zining Backend qismigacha "Backendda"
qilamiz. Ya'ni Frontend ham, Backend ham => Backending o'zida yasaladi Va tayyor holatga Keltiriladi,
Bundan Kelip chiqyatgan narsa shuki Biror bir Foyadalanuvchi Bizning Loyihamizni Browserdan qidirganda Unga
Tayyor holatdagi Website kelib chiqadi, ya'ni Hamma dizayni mavjud, Va ma'lumotlar ishlaydi.

*/



console.log("Web serverni boshlash");







const expressPackage = require("express");
const app = expressPackage();
const httpPackage = require("http");
const fs = require("fs");


let user;
fs.readFile( "database/user-came-infos.json", "utf8", (err,data) =>{
  if(err){
    console.log("ERROR:", err);
  }else{
    user = JSON.parse(data)
  }
}  );



// 1: Kirish Codelari

app.use(expressPackage.static("public-folder"));
app.use(expressPackage.json() ); // Json formatning o'zida Key ham Value ham qo'shtirnoq ichida bo'ladi, Keyin expressPackage.json shu Formatni JavaScript Object ga aylantirib beradi ya'ni Key ni ham qo'shtirnoqsiz va Valueni ham Qo'shtirnoqsiz bo'ladi, ko'rinishi esa Xuddi o'zimizi Object Ko'diga o'xshaydi.
app.use(expressPackage.urlencoded({ extended: true }  )  );

/*  Url encoded Bu Html form orqali Yuborilgan So'zlar Xisoblandi, U ko'proq Classic 
Eskiroq Websitelarda Ma'lumot yozib uni serverga jo'natganimizda Uni saqlanganini Bilish uchun Refresh qilamiz. 
expressPackage.json Holatida esa Bu Zamonaviy Websitelarda Ilovalarda Ishlatiladigan Holat Xisoblanadi Ya'ni Ma'lumot yozamiz O'sha Ma'lumot O'zi serverga Jo'natiladi Va avtomatik Server buni saqlaydi 
Uni refresh qilish shart emas.   */



// 2: Session Codelari








// 3:  Views Codelari  (Frontend Qismini shu yerda ya'ni uchinchi Qismida yasaymiz Desak Bo'ladi)

app.set("views", "views-folder" );
app.set("view engine", "ejs" );


/* <h1>Salom, <%= userName %>! Coupang'ga xush kelibsiz!</h1>

Mana shu Tepadegi Narsa "Ejs" xisoblanadi, bu juda Muhim narsa Biz "Views" dagn folderga Tayyor foydalanish uchun ishlatiladiagn Sahifalar 
Qoliplarini Templatelarni Yozamiz endi shu Templatelar Aynan shu "Ejs" formtda Bo'ladi, Bu Ejs Format shunday Narsaki har bir 
yangi kiryatgan Foydalanuvchi Ma'lumotlari shu Ejs Format yordami tufayli Qoliplarda To'ldirib Foydalnuvchiga Ko'rsatiladi.




<h1>Salom, Timur! Coupang'ga xush kelibsiz!</h1>  

Endi shu Yerda "View engine" nima qiladi, View Engine aynan shu Ejs Formatdagi Ko'dlarni haqiqiy Html fayliga Aylantirib beradi
Ya'ni Tepada Ko'rgan Bo'lsak Ejs da "<%=Username%>" turibti Buni Browser tushunmaydi Uni o'qiy olamydi, Browser faqat Html faylni 
o'qiy oladi Xolos, va Yana U yerda Ejs 
Code da Foydalanuvchi ma'lumotlari ham bor U lar ham Mavjud Bo'lmay chiqadi Browserda, Endin shu yerda bizga 
"View Engine" yordam Beradi, U aynan shu Ejs Formatni Htmlga aylantirib beradi va har bir yangi Foydalanuvchi
 Ma'lumotlarini Html code Ga Qo'shib beradi, Va shunda keyin Server Bu Html ni Browserga Jo'natadi shunda Browser 
 Bu Html faylni o'qiy oladi. Mana shu Ish "View Engine" ning qiladigan ishi Xisoblanadi.

*/






// 4: Routing Codelari

/*

app.get( "/",   function(req, res ){   
  res.send(`<h1 style="color: green"> Hello Istanbul (Siz Localhost ning "/" shu qismidasz, ya'ni Bu yozilmaydi Linkka) </h1>`   );     }  );

app.get( "/hello",   function(req, res ){   
  res.send(`<h1 style="color: green"> Hello World by Timur (Siz hello world Pagedasiz) </h1>`   );     }  );


app.get( "/gift", function(req, res ){   
  res.send(`<h1 style="color: blue"> Siz sovg'alar Pagedasiz </h1>`   );  
} );


app.get( "/way", function(req, res ){   
  res.send(`<h1 style="color: orange">  Sea makes you feel the piece </h1>`   );  
} );

*/




/* Hozir Bu tepada Nima bo'lyapti Biz Local Host orqali   /hello yoki  /gift   ga Kirganimizda  shunda "Express (App)" bizga shu 
 "Get" (request berilganda ishlaydigan ko'd) dagi Funksiyani ishga Tushirib berishini aytadi, ya'ni aniqrog'i - Express bu Html Ko'dni Oladida qaytib 
 shu 3000 Port ga Jo'natadi Local Hostga Keyin Uni Browser O'qiydi Va Uni Run qiladi va Stylelarini (CSS) chiqarib beradi.
 
 
 
 shu Yerda endi Savol tug'iladi Nimaga Express shu Holatda Views Folderga qaramaydi, Html Templatega qaramaydi deb, Unga qarashi uchun Avval 
 Bu "get"  dagi  funksiya ichidagi "res.send" emas balki "res.render" bo'lishi kerak shunda "Views" folderga qaraydi. Bu shu re.render shu Html ejs ni Render 
 qilish uchun ya'ni Run qilish uchun ishlatiladi.
 Hozir shu "res.send" bo'lganligi uchun ya'ni undagi "Raw" bo'lgan Datani Ya'ni Qattiq, Xom Datani Olib keyin Uni shu Localhostga Jo'natadi, 
 Keyin Uni Browser Run qiladi va uni chiqaradi.
 
 */






// Shu "Res.render" bilan darsda qilgan Ko'dlarimizni
//  Yozamiz :


app.get("/", function(req,res){
  res.render("harid-ejs-qolipi");
}   );



app.post("/create-item",  (req,res)=>{
  console.log(req.body);  // Inputga yozilgan Ma'lumotni Terminalda chiqarib beradi.
  res.json( {Maxsulot: "Saqlanildi"} );
} );



app.get("/author", (req,res) => {
  res.render("author-profile.ejs", {user: user} );
}  );











const server = httpPackage.createServer(app);
let Port = 3000;
server.listen( Port, function() {
  console.log( `The server is running sucessfully on port: ${Port} `);
}  );


// Bu tepadegi ko'dlarni  "Gemini"  bergan Javoblar Asosida ko'ramiz 




