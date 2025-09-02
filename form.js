const form = document.getElementById('formulario');
    const resultado = document.getElementById('resultado');

    form.addEventListener('submit', function(event) {
      event.preventDefault();

      const formData = new FormData(form);
      const dados = {};

      // Pegando valores dos campos normais
      formData.forEach((value, key) => {
        // Se já existir a chave (checkbox com múltiplos valores), transforma em array
        if (dados[key]) {
          if (Array.isArray(dados[key])) {
            dados[key].push(value);
          } else {
            dados[key] = [dados[key], value];
          }
        } else {
          dados[key] = value;
        }
      });

      // Exibindo no console
      console.log(dados);

      // Exibindo na página (formato JSON bonito)
      resultado.textContent = JSON.stringify(dados, null, 2);
    });