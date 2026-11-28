const form = document.querySelector("#country-form");
const country = document.querySelector("#country");
const countryName = document.querySelector("#country-name");
const capital = document.querySelector("#capital");
const region = document.querySelector("#region");
const subregion = document.querySelector("#subregion");
const population = document.querySelector("#population");
const languages = document.querySelector("#languages");

// Format API values that may be returned as strings, arrays, or objects.
function formatValue(value) {
    if (Array.isArray(value)) {
        return value
            .map(item => typeof item === "object" && item !== null
                ? item.name || item.common || ""
                : item)
            .filter(Boolean)
            .join(", ");
    }

    if (value && typeof value === "object") {
        return Object.values(value)
            .map(item => typeof item === "object" && item !== null
                ? item.name || item.common || ""
                : item)
            .filter(Boolean)
            .join(", ");
    }

    return value ?? "Not available";
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const selectedCountry = country.value;

    const url = "https://countries.dev/alpha/" + selectedCountry;
    countryName.textContent = "Loading...";

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Country request failed: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log(data);
            countryName.textContent = data.name;
            capital.textContent = formatValue(data.capital);
            region.textContent = data.region ?? "Not available";
            subregion.textContent = data.subregion ?? "Not available";
            population.textContent = typeof data.population === "number"
                ? data.population.toLocaleString()
                : formatValue(data.population);
            languages.textContent = formatValue(data.languages);
        })
        .catch(error => {
            console.error(error);
            countryName.textContent = "Unable to load country information.";
        });
});
