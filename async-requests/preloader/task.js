const loader = document.getElementById('loader');
const itemsContainer = document.getElementById('items');

function createCurrencyElement(charCode, value) {
  const item = document.createElement('div');
  item.className = 'item';

  const codeElement = document.createElement('div');
  codeElement.className = 'item__code';
  codeElement.textContent = charCode;

  const valueElement = document.createElement('div');
  valueElement.className = 'item__value';
  valueElement.textContent = value;

  const currencyElement = document.createElement('div');
  currencyElement.className = 'item__currency';
  currencyElement.textContent = 'руб.';

  item.append(codeElement, valueElement, currencyElement);

  return item;
}

function renderCurrencies(valutes) {
  itemsContainer.innerHTML = '';

  const currenciesList = Object.values(valutes);

  currenciesList.forEach((currency) => {
    const currencyElement = createCurrencyElement(currency.CharCode, currency.Value);
    itemsContainer.append(currencyElement);
  });
}

fetch('http://localhost:3333/slow-get-courses')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    return response.json();
  })
  .then((data) => {
    loader.classList.remove('loader_active');
    renderCurrencies(data.response.Valute);
  })
  .catch((error) => {
    console.error('Ошибка при загрузке курса валют:', error);
    loader.classList.remove('loader_active');
  });
