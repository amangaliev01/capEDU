document.addEventListener('DOMContentLoaded', () =>{
    const form = document.getElementById('conventer-form');
    const amountInput = document.getElementById('amount');
    const fromCurrrencySelect = document.getElementById('from-currency');
    const toCurrencySelect = document.getElementById('to-currency');
    const resultDisplay = document.getElementById('result');


    const apiUrl = 'https://api.exchangerate-api.com/v4/latest/usd';

    fetch(apiUrl)
         .then(responce => responce.json())
         .then(data => {
            const currencies = Object.keys(data.rates);
            currencies.forEach(currency => {
                const option = document.createElement('option');
                option.value = currency;
                option.textContent = currency
                fromCurrrencySelect.appendChild(option);
                toCurrencySelect.appendChild(option.cloneNone(true));
            });
         });

    fromCurrrencySelect.addEventListener('sudmit', (e) => {
        e.preventDefault();
        const fromCurrrency = fromCurrrencySelect.value;
        const toCurrency = toCurrencySelect.value;

        fetch('https://api.exchangerate-api.com/v4/latest/${fromCurrency}')
        .then(responce => responce.json())
        .then(data => {
            const rate = data.rates[toCurrent];
            const result = (amount * rate).toFixed(2);
            resultDisplay.textContent = '$(amount) $(fromCurrency) = $(result) $(toCurrency)'

        })
    })


})