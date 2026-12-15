

console.log("Frontend JS ishga tushdi");

function itemTemplate(item){
  return `  <li style="background-color: black; color: rgb(6, 202, 202);" class="list-group-item list-group-item-info d-flex align-items-center justify-content-between">
       <span class="item-text">  ${item.reja}    </span>
       <div>
        <button data-id="${item._id}" style="background-color: rgb(18, 180, 180); border-radius: 6px; color: rgb(9, 11, 5);" class="edit-me btn-secondary btn-sm mr-1" >O'zgartirish</button>
        <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm">O'chirish</button>
       </div>
      </li>  `;
}

let createField = document.getElementById("create-field");

document.getElementById("create-form").addEventListener("submit", function (e){ 
  e.preventDefault();
  axios.post("/create-item", {reja: createField.value} ).then( (response)=>{
    document.getElementById("item-list").insertAdjacentHTML("beforeend", itemTemplate(response.data) );  // Demak qoidaga ko'ra mana shu "Response" ichida o'zi ko'plab Ma'lumotlar Bo'lar Ekan Xususan Status, Status Text, Headers va Boshqalar Lekin Biz Yozgan Reja Ya'ni "Inputga" yozilgan Reja Faqatgina (Doim) "Data" nomi ostida Turar ekan, Ya'ni Bizning Reja shu "Data" variablega (key) ga tenglashtirilgan Ekan. 
    createField.value = "";
    createField.focus();
  }).catch( (err)=>{
    console.log("Iltimos qaytadan harakat qiling!");
  })

});








document.addEventListener("click", function(e){
  console.log(e.target);
  
  // Delete Operations
  if(e.target.classList.contains("delete-me")){
    if(confirm("Aniq o'chirmoqchimisiz")) {
      axios.post("/delete-item", {id: e.target.getAttribute("data-id") }).then( (response)=>{
        console.log(response.data);
        e.target.parentElement.parentElement.remove();
      } ).catch( (err)=>{
        console.log("Iltimos qaytadan harakat qiling");
      });
    }
  }





  if(e.target.classList.contains("edit-me")){
    let userInput = prompt("O'zgartirish kiriting", e.target.parentElement.parentElement.querySelector(".item-text").innerHTML);
    if(userInput){
      axios.post("/edit-item",{id: e.target.getAttribute("data-id"), new_input: userInput}).then( (response)=>{
        e.target.parentElement.parentElement.querySelector(".item-text").innerHTML = userInput;
      }).catch( (err)=>{
        console.log("Qaytadan harakat qiling");
      });
    }
  }

});







document.getElementById("clean-all").addEventListener( "click", function(){
  axios.post("/delete-all", {delete_all: true}).then( (response)=>{
    alert( response.data.state  );
    document.location.reload();

  } ).catch( (err)=>{
    console.log("Qaytadan harakat qiling")
  }  )
}  )














