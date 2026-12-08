// Загружаем данные о программе и её участниках из файла program.json.
fetch("./data/program.json")
  .then(response => response.json())
  .then(data => {
    // Описание программы: записываем текст из JSON в пустые элементы страницы по их id.
    document.querySelector("#program-title").textContent = data.program.title;
    document.querySelector("#program-level").textContent = data.program.level;
    document.querySelector("#program-description").textContent = data.program.description;
    document.querySelector("#program-details").textContent = data.program.details;
    document.querySelector("#programUrl").href = data.program.programUrl;
    document.querySelector("#programUrl").textContent = data.program.programUrl;

    // Карточки людей: студент, академический руководитель, менеджер.
    document.querySelector("#people-list").innerHTML = data.people
      .map(person => `
        <div class="col">
          <div class="card h-100">
            <img class="card-img-top person-photo" src="${person.photo}" alt="${person.alt}">
            <div class="card-body">
              <p class="card-subtitle text-secondary small">${person.role}</p>
              <h6 class="card-title">${person.name}</h6>
              <p class="card-text">${person.note}</p>
              <p class="card-text mb-1"><a href="mailto:${person.email}">${person.email}</a></p>
              ${person.links.map(link => `<a class="d-block" href="${link.url}" target="_blank">${link.text}</a>`).join("")}
            </div>
          </div>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные о программе:", error));
