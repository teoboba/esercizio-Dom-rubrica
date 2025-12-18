let contactsWrapper = document.querySelector("#contactsWrapper");
let showContactsBtn = document.querySelector("#showContactsBtn");
let addContactsBtn = document.querySelector("#addContactsBtn");
let nameInput = document.querySelector("#nameInput");
let numberInput = document.querySelector("#numberInput");
let remuveContactsBtn = document.querySelector("#remuveContactsBtn");
let btnEdit = document.querySelector("#btnEdit");
let nameInputEdit = document.querySelector("#nameInputEdit");
let numberInputEdit = document.querySelector("#numberInputEdit");


// variabile d'appoggio
let check = false;


const rubrica = {


    lista_contatti : [

{contact_name : "Marco" , phone_number : 2763293617},
{contact_name : "Tommaso" , phone_number : 56492871774},
{contact_name : "Anna" , phone_number : 42443242413},
    ],


showContacts : function (){
    contactsWrapper.innerHTML = "";
    this.lista_contatti.forEach((contatto) => {
        let div = document.createElement(`div`);
        div.classList.add(`card-custom`);
        div.innerHTML = `<p class="lead">${contatto.contact_name}</p>
   <p>${contatto.phone_number}</p>`;

   contactsWrapper.appendChild(div);

    });
},

addContacts : function(newName, newNumber){
    if(newName && newNumber){
        this.lista_contatti.push( {contact_name : newName, phone_number : newNumber} );
this.showContacts();
    }

},


remuveContact : function(remuvedName){
let names = this.lista_contatti.map( (contatto) => contatto.contact_name);
let index = names.indexOf(remuvedName);
if(index >= 0){
    this.lista_contatti.splice(index, 1);
this.showContacts();
if(newName && newNumber){
        this.lista_contatti.push( {contact_name : newName, phone_number : newNumber} );
this.showContacts();
    }
}
},

editContact : function(editName, editNumber){
    let contact = this.lista_contatti.find((contatto) => contatto.contact_name == editName);
if(contact){
    contact.phone_number = editNumber;
    console.log("Contatto aggiornato con successo!");
}else{
    console.log("Contatto non trovato");
    
}
},

};



showContactsBtn.addEventListener(`click` , ()=>{
   if(check == false){
     rubrica.showContacts();
     check = true;
     showContactsBtn.innerHTML = "Nascondi contatti";
   }else{
    contactsWrapper.innerHTML = "";
    check = false;
    showContactsBtn.innerHTML = "Mostra contatti";
   }
});

addContactsBtn.addEventListener(`click`, ()=>{
rubrica.addContacts(nameInput.value, numberInput.value);
nameInput.value = "";
numberInput.value = "";
if(check == false){
     check = true;
     showContactsBtn.innerHTML = "Nascondi contatti";
   }

} );

remuveContactsBtn.addEventListener(`click`, ()=>{
    rubrica.remuveContact(nameInput.value);
});

btnEdit.addEventListener(`click`, ()=> {
    rubrica.editContact(inputName.value, inputNumber.value);
    rubrica.showContacts();
    nameInput.value = "";
numberInput.value = "";
});
