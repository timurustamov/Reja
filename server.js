// const name = "Timur";
// console.log(name);




/* Yangi bir Loyihani boshlaymiz Uning nomi "Reja" loyihasi bo'ladi. Biz shunday qilamizki 
Bu Loyihani hammayo'gi ya'ni xatto Frontend qismidan tortib o'zining Backend qismigacha "Backendda"
qilamiz. Ya'ni Frontend ham, Backend ham => Backending o'zida yasaladi Va tayyor holatga Keltiriladi,
Bundan Kelip chiqyatgan narsa shuki Biror bir Foyadalanuvchi Bizning Loyihamizni Browserdan qidirganda Unga
Tayyor holatdagi Website kelib chiqadi, ya'ni Hamma dizayni mavjud, Va ma'lumotlar ishlaydi, ya'ni User ma'lumotlar kiritsa Ular saqlanadi,
Serverga jo'natiladi, va Server Kerakli Ma'lumotlarni chiqarib bera Oladi.

*/



console.log("Web serverni boshlash");







const expressPackage = require("express");
const app = expressPackage();
const httpPackage = require("http");


// 1: Kirish Codelari

app.use(expressPackage.static("public"));
app.use(expressPackage.json() );
app.use(expressPackage.urlencoded({ extended: true }  )  );





// 2: Session Codelari








// 3:  Views Codelari  (Frontend Qismini shu yerda ya'ni uchinchi Qismida yasaymiz Desak Bo'ladi)

app.set("views", "views" );
app.set("view engine", "ejs" );









// 4: Routing Codelari

/*
app.get( "/", function(req, res ){           // shu yerda "/" bu nimani bildiradi
  res.end(`<h1 style="color: green"> Hello World by Timur (Siz hello world Pagedasiz) </h1>`   );       Nimaga Soz'ni o'zi turganda qora Oynada bo'lib qolyatpti, va Nimaga keyin <h1> ga ya'ni Htmlga o'tganda Oq oynaga o'tib qolyapti.
} );

*/


app.get( "/hello", function(req, res ){    // shu yerda "/" bu nimani bildiradiyu va "hello" yozyatganimizda nima holat bo'lyapti
  res.end(`<h1 style="color: green"> Hello World by Timur (Siz hello world Pagedasiz) </h1>`   );   // Nimaga Soz'ni o'zi turganda qora Oynada bo'lib qolyatpti, va Nimaga keyin <h1> ga ya'ni Htmlga o'tganda Oq oynaga o'tib qolyapti.
} );


app.get( "/gift", function(req, res ){    // shu yerda "/" bu nimani bildiradiyu va "hello" yozyatganimizda nima holat bo'lyapti
  res.end(`<h1 style="color: blue"> Siz sovg'alar Pagedasiz </h1>`   );   // Nimaga Soz'ni o'zi turganda qora Oynada bo'lib qolyatpti, va Nimaga keyin <h1> ga ya'ni Htmlga o'tganda Oq oynaga o'tib qolyapti.
} );




const server = httpPackage.createServer(app);
let Port = 3000;
server.listen( Port, function() {
  console.log( `The server is running sucessfully on port: ${Port} `);
}  );







