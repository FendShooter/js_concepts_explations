'use strict';

let searchInput = document.getElementById('searchInput');
let searchBtn = document.getElementById('searchBtn');
const errorDiv = document.getElementById('error');

searchBtn.addEventListener('click', async () => {
  let searchValue = searchInput.value.trim();
  try {
    if (!searchValue || typeof searchValue !== 'string') {
      searchInput.classList.add('border', 'border-red-500');
      errorDiv.classList.remove('hidden');
      throw new Error('Enter a correct name');
    } else {
      await submitFunction(searchValue);
    }
  } catch (error) {
    errorDiv.textContent = error.message || 'Something went wrong';
  }
});

async function submitFunction(searchValue) {
  searchInput.classList.remove('invalid-input');
  console.log(searchValue);
  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/names/${searchValue}?fullText=true`,
    );
    if (!response.ok) {
      throw new Error('no api response');
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error instanceof Error);
    console.error(error.message);
    errorDiv.classList.remove('hidden');
    // errorDiv.textContent = error.message || 'Something went wrong';
    throw error;
  } finally {
    searchInput.value = '';
  }
}
// const errorDiv = document.getElementById('error');
// const loader = document.getElementById('loader');
// let searchInput = document.getElementById('searchInput');
// let searchBtn = document.getElementById('searchBtn');
// let countryDetails = document.getElementById('countryDetails');
// async function fetchingCountry(userSearch) {
//   loader.classList.remove('hidden');
//   errorDiv.classList.add('hidden');
//   countryDetails.innerHTML = '';

//   try {
//     const response = await fetch(
//       `https://restcountries.com/v3.1/name/${userSearch}?fullText=true`,
//     );
//     const data = await response.json();
//     const country = data[0];
//     if (!country) {
//       throw new Error('Invalid Country name : ' + searchInput.value);
//     }
//     const {flags, name, capital, population, languages} = country;
//     const allLang = languages ? Object.values(languages).join(',') : 'N/A';
//     console.log('country :>> ', country);
//     countryDetails.innerHTML = `
//     <div class="p-4 border rounded shadow">
//     <div class="w-[150px] mb-4">
//     <img src="${flags.svg}" alt="" />
//     </div>
//     <div>
//       <h2 class="text-xl font-bold">${name.common}</h2>
//       <p><strong>Capital:</strong> ${capital}</p>
//       <p class="text-xl font-bold"><strong>Population :</strong>${population}</p>
//       <p class="text-xl font-bold"><strong>Languages :</strong>${allLang}</p>
//     </div>
//     </div>

// `;
//   } catch (error) {
//     errorDiv.classList.remove('hidden');
//     errorDiv.textContent = error.message || 'Something went wrong';
//   } finally {
//     loader.classList.add('hidden');
//     searchInput.value = '';
//   }
// }

// searchBtn.addEventListener('click', async () => {
//   let country = searchInput.value.trim();
//   if (!country) return;
//   await fetchingCountry(country);
// });
