var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const fetchCountry = () => __awaiter(void 0, void 0, void 0, function* () {
    const input = document.getElementById("countryInput");
    const countryName = input.value.trim();
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";
    try {
        const response = yield fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        const data = yield response.json();
        const country = data[0];
        resultDiv.innerHTML = `
            <h2>${country.name.common}</h2>
            <p>Capital: ${country.capital ? country.capital[0] : "N/A"}</p>
            <p>População: ${country.population}</p>
            <img src="${country.flags.png}" width="150"/>
        `;
    }
    catch (error) {
        resultDiv.innerHTML = "<p>País não encontrado</p>";
    }
});
window.fetchCountry = fetchCountry;
export {};
