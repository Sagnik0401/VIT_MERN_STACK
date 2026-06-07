const url = 'https://dummyjson.com/users';
const tableBody = document.getElementById('user-rows');

fetch(url)
  .then(res => res.json()) 
  .then(data => {          
      let rows = '';
      
      data.users.forEach(user => {
          rows += `
              <tr>
                  <td>${user.id}</td>
                  <td><img src="${user.image}" width="40"></td>
                  <td>${user.firstName} ${user.lastName}</td>
                  <td>${user.email}</td>
                  <td>${user.age}</td>
                  <td>${user.company.name}</td>
              </tr>
          `;
      });
      
      tableBody.innerHTML = rows;
  })