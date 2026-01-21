const nameInput = document.getElementById("nameInput");
const addBtn = document.getElementById("addBtn");
const viewBtn = document.getElementById("viewBtn");
const nameList = document.getElementById("nameList");

let names = [];

addBtn.addEventListener("click", function() {
  const name = nameInput.value.trim();

  if (name !== "") {
    names.push(name);
    nameInput.value = "";
    alert("Name added successfully😀");
  } else {
    alert("Please enter a name!");
  }
});

viewBtn.addEventListener("click", function(){
  nameList.innerHTML = "";

  for (let i = 0; i < names.length; i++) {
    const li = document.createElement("li");
    li.textContent = names[i];
    nameList.appendChild(li);
  }
});