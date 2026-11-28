# Roots & Routes — country explorer

Choose a country and submit the form to load its information from the countries.dev API. The page displays the country's name, capital, region, subregion, population, and languages. Languages are the additional country detail displayed for Part 4.

## Test cases

Use the country selector to test these three cases. The country identity and geographic fields below are the expected API outcomes; population is read from the API response and formatted with thousands separators, so its exact value depends on the dataset snapshot.

| Country | Code | Capital | Region | Subregion | Population |
| --- | --- | --- | --- | --- | --- |
| Ghana | GH | Accra | Africa | Western Africa | API response |
| Jamaica | JM | Kingston | Americas | Caribbean | API response |
| Kenya | KE | Nairobi | Africa | Eastern Africa | API response |

For each case, confirm the country name and fields appear in the card, including a non-empty population and languages value. The response is also logged in the browser developer console. This repository change was not run in a browser, so these are test cases and expected outcomes rather than a claim of completed live API verification.
