'use strict';

// let searchInput = document.getElementById('searchInput');
// let searchBtn = document.getElementById('searchBtn');

// searchBtn.addEventListener('click', submitFunction);

// async function submitFunction(event) {
//   let searchValue = searchInput.value;
//   try {
//     if (searchValue.trim() === '') {
//       searchInput.classList.add('invalid-input');
//       throw new Error('Enter a correct name');
//     } else {
//       searchInput.classList.remove('invalid-input');

//       const response = await fetch(
//         `https://restcountries.com/v3.1/name/${searchValue}`,
//       );
//       if (!response.ok || response.message.status === 404) {
//         const data = await response.json();
//         console.log(data);
//       } else {
//         throw new Error('Something went wrong');
//       }
//     }
//   } catch (error) {
//     console.error(error.message);
//   } finally {
//     searchInput.value = '';
//   }
// }
const errorDiv = document.getElementById('error');
const loader = document.getElementById('loader');
let searchInput = document.getElementById('searchInput');
let searchBtn = document.getElementById('searchBtn');
let countryDetails = document.getElementById('countryDetails');
async function fetchingCountry(userSearch) {
  loader.classList.remove('hidden');
  errorDiv.classList.add('hidden');
  countryDetails.innerHTML = '';

  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${userSearch}?fullText=true`,
    );
    const data = await response.json();
    const country = data[0];
    if (!country) {
      throw new Error('Invalid Country name : ' + searchInput.value);
    }
    const {flags, name, capital, population, languages} = country;
    const allLang = languages ? Object.values(languages).join(',') : 'N/A';
    console.log('country :>> ', country);
    countryDetails.innerHTML = `
    <div class="p-4 border rounded shadow">
    <div class="w-[150px] mb-4">
    <img src="${flags.svg}" alt="" />
    </div>
    <div>
      <h2 class="text-xl font-bold">${name.common}</h2>
      <p><strong>Capital:</strong> ${capital}</p>
      <p class="text-xl font-bold"><strong>Population :</strong>${population}</p>
      <p class="text-xl font-bold"><strong>Languages :</strong>${allLang}</p>
    </div>
    </div>
    
`;
  } catch (error) {
    errorDiv.classList.remove('hidden');
    errorDiv.textContent = error.message || 'Something went wrong';
  } finally {
    loader.classList.add('hidden');
    searchInput.value = '';
  }
}

searchBtn.addEventListener('click', async () => {
  let country = searchInput.value.trim();
  if (!country) return;
  await fetchingCountry(country);
});
