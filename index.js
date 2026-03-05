let fromSelect = document.getElementById("fromCurrency");
let toSelect = document.getElementById("toCurrency");
let fromFlag = document.getElementById("fromFlag");
let toFlag = document.getElementById("toFlag");
let convertBtn = document.querySelector(".convertBtn");
let result = document.querySelector(".result");
let amountInput = document.querySelector(".amount");


// =====================
// Fetch exchange rates
// =====================
async function getRates(baseCurrency = "USD") {
  try {
    let response = await fetch(
      `https://v6.exchangerate-api.com/v6/afeae15570173f4e864a42eb/latest/${baseCurrency}`,
    );

    let data = await response.json();
    return data.conversion_rates;

  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

getRates();


// =====================
// Populate currency dropdowns
// =====================
for (let code in COUNTRY_NAMES) {

  let option1 = document.createElement("option");
  option1.value = code;
  option1.textContent = `${code} - ${COUNTRY_NAMES[code]}`;

  let option2 = document.createElement("option");
  option2.value = code;
  option2.textContent = `${code} - ${COUNTRY_NAMES[code]}`;

  fromSelect.appendChild(option1);
  toSelect.appendChild(option2);
}


// =====================
// Update flag image
// =====================
function updateFlag(selectElement, imgElement) {
  let countryCode = selectElement.value.slice(0, 2);
  imgElement.setAttribute(
    "src",
    `https://flagsapi.com/${countryCode}/shiny/64.png`
  );
}


// =====================
// Set default currencies
// =====================
fromSelect.value = "USD";
toSelect.value = "EGP";

updateFlag(fromSelect, fromFlag);
updateFlag(toSelect, toFlag);


// =====================
// Handle currency change
// =====================
fromSelect.addEventListener("change", () =>
  updateFlag(fromSelect, fromFlag)
);

toSelect.addEventListener("change", () =>
  updateFlag(toSelect, toFlag)
);


// =====================
// Swap currencies
// =====================
swapBtn.addEventListener("click", () => {

  let temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;

  updateFlag(fromSelect, fromFlag);
  updateFlag(toSelect, toFlag);

});


// =====================
// Convert currencies
// =====================
async function convert() {

  let from = fromSelect.value;
  let to = toSelect.value;

  let rates = await getRates(from);
  let amount = Number(amountInput.value);

  if (rates && rates[to]) {
    result.textContent =
      `${amount} ${from} = ${(amount * rates[to])} ${to}`;
  } else {
    result.textContent = "Conversion not available.";
  }
}

convertBtn.addEventListener("click", convert);