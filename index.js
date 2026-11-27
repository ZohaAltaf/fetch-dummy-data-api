var searchBox = document.getElementById("searchBox");
var citySelect = document.getElementById("citySelect");
var resetBtn = document.getElementById("resetBtn");
var countText = document.getElementById("countText");
var listBox = document.getElementById("listBox");

var usersData = [];

fetch("https://jsonplaceholder.typicode.com/users")
  .then(function (res) {
    return res.json();
  })
  .then(function (data) {
    usersData = data;
    addCities(usersData);
    showUsers(usersData);
  })
  .catch(function () {
    countText.textContent = "Data load nahi ho saka.";
  });

function addCities(users) {
  var cities = [];

  for (var i = 0; i < users.length; i++) {
    var cityName = users[i].address.city;
    if (cities.indexOf(cityName) === -1) {
      cities.push(cityName);
    }
  }

  for (var j = 0; j < cities.length; j++) {
    var opt = document.createElement("option");
    opt.value = cities[j];
    opt.textContent = cities[j];
    citySelect.appendChild(opt);
  }
}

function showUsers(users) {
  listBox.innerHTML = "";

  if (users.length === 0) {
    countText.textContent = "0 results";
    listBox.innerHTML = '<div class="empty">Koi user nahi mila.</div>';
    return;
  }

  countText.textContent = users.length + " users shown";

  for (var i = 0; i < users.length; i++) {
    var u = users[i];
    var div = document.createElement("div");
    div.className = "card";

    div.innerHTML =
      "<h3>" + u.name + "</h3>" +
      "<p>Email: " + u.email + "</p>" +
      "<p>Phone: " + u.phone + "</p>" +
      "<p>City: " + u.address.city + "</p>" +
      "<p>Company: " + u.company.name + "</p>";

    listBox.appendChild(div);
  }
}

function filterUsers() {
  var searchText = searchBox.value.toLowerCase().trim();
  var selectedCity = citySelect.value;
  var result = [];

  for (var i = 0; i < usersData.length; i++) {
    var u = usersData[i];
    var matchText =
      u.name.toLowerCase().indexOf(searchText) !== -1 ||
      u.email.toLowerCase().indexOf(searchText) !== -1;

    var matchCity =
      selectedCity === "all" || u.address.city === selectedCity;

    if (matchText && matchCity) {
      result.push(u);
    }
  }

  showUsers(result);
}

searchBox.addEventListener("input", filterUsers);
citySelect.addEventListener("change", filterUsers);

resetBtn.addEventListener("click", function () {
  searchBox.value = "";
  citySelect.value = "all";
  showUsers(usersData);
});