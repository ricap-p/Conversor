const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")

async function convertValues() {

    const inputCurrencyValue = document.querySelector(".input-currency").value;
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert"); //valor em real//
    const currencyValueConverted = document.querySelector(".currency-value"); //valor convertido//



    const data = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL")
        .then(response => response.json())

    const dolarToday = data.USDBRL.high
    const euroToday = data.EURBRL.high
    const poundToday = data.GBPBRL.high
    const bitcoinToday = data.BTCBRL.high
    const valorBTC = Number(inputCurrencyValue) / bitcoinToday

    if (currencySelect.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)


    }

    if (currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)

    }

    if (currencySelect.value == "libra") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue / poundToday)

    }



    if (currencySelect.value == "bitcoin") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC",
            minimumIntegerDigits: 6,
            maximumSignificantDigits: 6

        }).format(valorBTC)

    }


    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"

    }).format(inputCurrencyValue)






}



function changeCurrency() {

    const currencyName = document.getElementById("currency-name")
    const moedaAmericana = document.querySelector(".moeda-americana")



    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dolar americano"
        moedaAmericana.src = "./assets/logo-EUA.png"
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        moedaAmericana.src = "./assets/logo-euro.png"

    }

    if (currencySelect.value == "libra") {
        currencyName.innerHTML = "Libra Esterlina"
        moedaAmericana.src = "./assets/libra.png"

    }

    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Btc"
        moedaAmericana.src = "./assets/btc.png"

    }

    convertValues()

}




currencySelect.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValues)