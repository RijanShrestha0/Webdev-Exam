// Use fetch() to retrieve albums data from a mock ALBUMS API. Requirements: 
// ● Create HTML file. 
// ● Display album titles in <ul> list. 
// ● Show first 15 records only. 
// ● Show "Loading albums..." before fetch completes. 
// ● Add basic CSS styling to list. 

const albumsList = document.getElementById('album-list');
const loadingMSG = document.getElementById('loading-msg');

fetch('https://jsonplaceholder.typicode.com/albums')
    .then (Response => Response.json())
    .then (data => {
        loadingMSG.style.display = 'none';
        const first15 = data.slice(0, 15);
        console.log(first15);
        
        first15.forEach (album => {
            const listItem = document.createElement ('li');
            listItem.textContent = album.title;
            albumsList.appendChild (listItem);
        })
    })
    .catch (error => {
        loadingMSG.textContent = "Error Loading Albums";
    })

    // console.log(console.error()
    // );

