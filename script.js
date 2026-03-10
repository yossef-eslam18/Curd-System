let phones = [
    {
        id: 1,
        name: "iPhone 13",
        price: 999,
        quantity: 10
    },
    {
        id: 2,
        name: "Samsung Galaxy S21",
        price: 899,
        quantity: 15
    },
    {
        id: 3,
        name: "Google Pixel 6",
        price: 799,
        quantity: 20
    },
    {
        id: 4,
        name: "OnePlus 9",
        price: 729,
        quantity: 12
    },
]
 

let table = document.querySelector("#phones tbody");
let nameInput = document.querySelector("#item-name");
let priceInput = document.querySelector("#item-price");
let quantityInput = document.querySelector("#item-quantity");

let nameInputEdit = document.querySelector("#item-name-edit");
let priceInputEdit = document.querySelector("#item-price-edit");
let quantityInputEdit = document.querySelector("#item-quantity-edit");

let currentEditIndex = false;


let showPhones = () => {
    table.innerHTML = "";
    phones.forEach((el, index) => {
        table.innerHTML += `
    <tr>
      <td>${index + 1}</td>
        <td>${el.name}</td>
        <td>${el.price}</td>
        <td>${el.quantity}</td>
        <td>
        <button onclick ="openToEdit(${index})"  data-bs-toggle="modal" data-bs-target="#editModal"  class="btn btn-warning") ">Edit</button>
        <button class="btn btn-danger")" onclick = " deletePhone(${index})">Delete</button>
        </td>
`
    })
}

let addNewPhone = () => {

    let newPhone = {
        name: nameInput.value,
        price: +priceInput.value,
        quantity: +quantityInput.value,
    }

    nameInput.value = "";
    priceInput.value = "";
    quantityInput.value = "";

    phones.push(newPhone)
    showPhones();

}

let deletePhone = (indexToDelet) => {
    let confirmDelete = confirm("Are you sure you want to delete this phone?");
    if (confirmDelete = true) {
        phones.splice(indexToDelet, 1);
        showPhones();
    }
}

let openToEdit = (index)=>{
    let phoneToEdit = phones[index];
    nameInputEdit.value = phoneToEdit.name;
    priceInputEdit.value = phoneToEdit.price;
    quantityInputEdit.value = phoneToEdit.quantity;
    currentEditIndex = index;
}

let editPhone = () => {
    let editedPhone = {
        name: nameInputEdit.value,
        price: +priceInputEdit.value,
        quantity: +quantityInputEdit.value,
    }
    phones[currentEditIndex] = editedPhone;
    showPhones();

}



