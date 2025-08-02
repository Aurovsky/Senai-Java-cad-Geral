document.addEventListener('DOMContentLoaded', () => {
  fetch('http://localhost:8080/escola')
    .then(response => response.json())
    .then(data => {
      const tbody = document.getElementById('escola-tbody');
      data.forEach(escola => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
          <td>${escola.nome}</td>
          <td>${escola.email}</td>
          <td>${escola.telefone}</td>
        `;

        tbody.appendChild(tr);
      });
    })
    .catch(error => {
      console.error('Erro ao buscar escola:', error);
      alert('Erro ao carregar a lista de escolas.');
    });
});