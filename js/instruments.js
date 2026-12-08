// Загружаем данные об инструментах из файла instruments.json.
fetch("./data/instruments.json")
  // Преобразуем ответ сервера из JSON в массив JavaScript.
  .then(response => response.json())
  // Для каждого инструмента строим HTML-карточку и вставляем все карточки на страницу.
  .then(data => {
    document.querySelector("#node_for_insert").innerHTML = data
      // map() вызывает функцию для каждого элемента массива и возвращает массив строк
      .map(item => `
        <div class="col">
          <div class="card h-100">
            <img class="card-img-top" src="${item.img}" alt="${item.title}">
            <div class="card-body">
              <p class="card-subtitle text-secondary small">${item.group}</p>
              <h6 class="card-title">${item.title}</h6>
              <p class="card-text">${item.description}.</p>
              <p class="card-text mb-1"><span class="fw-bold">Риск:</span> ${item.risk}</p>
              <p class="card-text"><span class="fw-bold">Срок:</span> ${item.horizon}</p>
              <a class="card-link" href="${item.link}" target="_blank">Подробнее</a>
            </div>
          </div>
        </div>
      `)
      // Склеиваем строки карточек в одну без разделителей.
      .join("");
  })
  // Если файл не загрузился, выводим ошибку в консоль.
  .catch(error => console.error("Не удалось загрузить инструменты:", error));
