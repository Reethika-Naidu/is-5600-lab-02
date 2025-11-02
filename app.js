window.addEventListener("DOMContentLoaded", () => {
  const users = JSON.parse(userContent);

  const userList = document.querySelector(".user-list");
  const form = document.querySelector(".userEntry");
  const portfolioList = document.querySelector(".portfolio-list");
  const btnSave = document.querySelector("#btnSave");
  const btnDelete = document.querySelector("#btnDelete");

  function renderUsers() {
    userList.innerHTML = "";
    users.forEach(u => {
      const li = document.createElement("li");
      li.textContent = `${u.user.firstname} ${u.user.lastname}`;
      li.addEventListener("click", () => selectUser(u.id));
      userList.appendChild(li);
    });
  }

  function selectUser(userId) {
    const selected = users.find(u => u.id === userId);
    if (!selected) return;

    document.querySelector("#userID").value = selected.id;
    document.querySelector("#firstname").value = selected.user.firstname;
    document.querySelector("#lastname").value = selected.user.lastname;
    document.querySelector("#address").value = selected.user.address;
    document.querySelector("#city").value = selected.user.city;
    document.querySelector("#email").value = selected.user.email;

    renderPortfolio(selected.portfolio);
  }

  function renderPortfolio(portfolio) {
    portfolioList.innerHTML = `
      <h3>Symbol</h3>
      <h3># Shares</h3>
      <h3>Actions</h3>
    `;
    if (!portfolio) return;
    portfolio.forEach(stock => {
      const row = document.createElement("div");
      row.classList.add("row");
      row.innerHTML = `
        <p>${stock.symbol}</p>
        <p>${stock.owned}</p>
        <button class="view-stock" data-symbol="${stock.symbol}">View</button>
      `;
      portfolioList.appendChild(row);
    });

    document.querySelectorAll(".view-stock").forEach(btn => {
      btn.addEventListener("click", e => {
        const sym = e.target.dataset.symbol;
        showStockDetails(sym);
      });
    });
  }

  function showStockDetails(symbol) {
    const stock = stocks.find(s => s.symbol === symbol);
    if (!stock) return;
    document.querySelector("#logo").src = `logos/${stock.symbol}.svg`;
    document.querySelector("#stockName").textContent = stock.name;
    document.querySelector("#stockSector").textContent = stock.sector;
    document.querySelector("#stockIndustry").textContent = stock.subIndustry;
    document.querySelector("#stockAddress").textContent = stock.address;
  }

  btnSave.addEventListener("click", e => {
    e.preventDefault();
    const id = parseInt(document.querySelector("#userID").value);
    const user = users.find(u => u.id === id);
    if (user) {
      user.user.firstname = document.querySelector("#firstname").value;
      user.user.lastname = document.querySelector("#lastname").value;
      user.user.address = document.querySelector("#address").value;
      user.user.city = document.querySelector("#city").value;
      user.user.email = document.querySelector("#email").value;
      renderUsers();
    }
  });

  btnDelete.addEventListener("click", e => {
    e.preventDefault();
    const id = parseInt(document.querySelector("#userID").value);
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users.splice(index, 1);
      form.reset();
      portfolioList.innerHTML = "";
      renderUsers();
    }
  });

  renderUsers();
});

