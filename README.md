# Roots & Routes – country explorer

Choose a country and submit the form to load its information from the countries.dev API. The page displays the country's name, capital, region, subregion, population, and languages. The response is also logged in the browser developer console.

## Test cases

Use the country selector to test these three cases. Confirm the country identity and geographic fields below, as well as a non-empty population and languages value. Population is formatted from the live API response, so it may differ as data is updated.

| Country | Code | Expected capital | Expected region | Expected subregion | Population outcome |
| --- | --- | --- | --- | --- | --- |
| Ghana | GH | Accra | Africa | Western Africa | Displays the API population with thousands separators |
| Jamaica | JM | Kingston | Americas | Caribbean | Displays the API population with thousands separators |
| Senegal | SN | Dakar | Africa | Western Africa | Displays the API population with thousands separators |

For each case, choose the country, click **Explore Country**, and verify the information card updates. These are expected results; confirm the live population and language values in the browser because they come directly from the API.

## Additional details

Languages is the additional API property displayed by the page. The JavaScript formats language values whether the API returns them as an array, an object, or a string.

## Source

The editable source for the page is available at: https://github.com/marshallkyle532-prog/practice-repository/edit/main/index.html
