
let groceries = [
  { name: "Rice", price: 1500 },
  { name: "Bread", price: 800 },
  { name: "Milk", price: 1200 }
];


const addForm = document.getElementById("addForm");
const inputItem = document.getElementById("inputItem");
const priceInput = document.getElementById("priceInput");
const addBtn = document.getElementById("addBtn");
const groceryList = document.getElementById("groceryList");
const totalBtn = document.getElementById("totalBtn");
const reSult = document.getElementById("reSult");

function renderInitialList() {
   groceryList.innerHTML = ""; 

   if (groceries.length === 0) {
    const noMsg = document.createElement("li");
    noMsg.textContent = "No items selected yet";
    noMsg.style.color = "black";
    noMsg.style.textAlign = "center";
    groceryList.appendChild(noMsg);
    return;
   }

   groceries.forEach((item, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = `${item.name} = $${item.price.toFixed(2)}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        removeItem(index);
    });

    li.appendChild(text);
    li.appendChild(deleteBtn);
    groceryList.appendChild(li);

   });
}

function addItem(e) {
   // Prevent form submission if event is passed
   if (e && e.preventDefault) {
       e.preventDefault();
   }
   
   const name = inputItem.value.trim();
   const priceValue = priceInput.value.trim();
   
   if (name === "") {
    alert("please enter an item name ");
    return;
   }

   if (priceValue === "") {
    alert("Please enter price");
    return;
   }

   const newItem = {
    name: name,
    price: Number(priceValue),
   };

   groceries.push(newItem);

   renderInitialList();


   inputItem.value = "";
   priceInput.value = "";

   inputItem.focus();

}

function removeItem(index) {
    groceries.splice(index, 1);
    renderInitialList();
}

function calcTotal() {
    const total = groceries.reduce((sum, item) => sum + item.price, 0);
    reSult.textContent = `Total Amount: $${total.toFixed(2)}`;
}

// Handle form submission
addForm.addEventListener("submit", addItem);
totalBtn.addEventListener("click", calcTotal);

// Add Enter key event listeners to input fields
[inputItem, priceInput].forEach((input) => {
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            addItem();
        }
    });
});

// Initial render
renderInitialList();
        