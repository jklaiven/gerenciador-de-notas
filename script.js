const input = document.getElementById("notaInput");
    const addBtn = document.getElementById("addBtn");
    const listaNotas = document.getElementById("listaNotas");

    function getNotas() {
      return JSON.parse(localStorage.getItem("notas")) || [];
    }

    function salvarNotas(notas) {
      localStorage.setItem("notas", JSON.stringify(notas));
    }

    function renderizarNotas() {
      listaNotas.innerHTML = "";
      const notas = getNotas();

      notas.forEach(nota => {
        const li = document.createElement("li");
        li.textContent = nota.titulo;

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.classList.add("remover");

        btnRemover.addEventListener("click", () => {
          removerNota(nota.titulo);
        });

        li.appendChild(btnRemover);
        listaNotas.appendChild(li);
      });
    }

    function adicionarNota() {
      const titulo = input.value.trim();
      if (titulo === "") {
        alert("Digite um título válido!");
        return;
      }

      let notas = getNotas();

      if (notas.some(n => n.titulo === titulo)) {
        alert("Já existe uma nota com esse título!");
        return;
      }

      notas.push({ titulo });
      salvarNotas(notas);
      renderizarNotas();
      input.value = "";
    }

    function removerNota(titulo) {
      let notas = getNotas();
      notas = notas.filter(n => n.titulo !== titulo);
      salvarNotas(notas);
      renderizarNotas();
    }

    addBtn.addEventListener("click", adicionarNota);

    input.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        adicionarNota();
      }
    });

    renderizarNotas();