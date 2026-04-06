type Country = {
    name: { common: string };
    capital: string[];
    population: number;
    flags: { png: string };
};

const fetchCountry = async () => {
    const input = document.getElementById("countryInput") as HTMLInputElement;
    const countryName = input.value.trim();

    const resultDiv = document.getElementById("result") as HTMLDivElement;
    resultDiv.innerHTML = "";

    try {
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        const data: Country[] = await response.json();

        const country = data[0] as Country;

        resultDiv.innerHTML = `
            <h2>${country.name.common}</h2>
            <p>Capital: ${country.capital ? country.capital[0] : "N/A"}</p>
            <p>População: ${country.population}</p>
            <img src="${country.flags.png}" width="150"/>
        `;
    } catch (error) {
        resultDiv.innerHTML = "<p>País não encontrado</p>";
    }
};

(window as any).fetchCountry = fetchCountry;