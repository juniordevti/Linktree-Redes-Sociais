document.addEventListener("DOMContentLoaded", () => {
  const profileImage = document.querySelector(".profile-image");
  const username = document.querySelector(".username");
  const bio = document.querySelector(".bio");
  const buttons = document.querySelectorAll(".link-button");
  const container = document.querySelector(".container");

  // Entrada geral da página
  setTimeout(() => {
    container?.classList.add("show");
  }, 100);

  // Animação do nome
  if (username) {
    setTimeout(() => {
      username.classList.add("show");
    }, 300);
  }

  // Animação descrição
  if (bio) {
    setTimeout(() => {
      bio.classList.add("show");
    }, 500);
  }

  // Foto de perfil
  if (profileImage) {
    setTimeout(() => {
      profileImage.classList.add("show");
    }, 400);

    profileImage.addEventListener("click", () => {
      profileImage.classList.add("clicked");

      setTimeout(() => {
        profileImage.classList.remove("clicked");
      }, 400);
    });
  }

  // Botões com delay individual
  buttons.forEach((button, index) => {
    setTimeout(
      () => {
        button.classList.add("show");
      },
      700 + index * 120,
    );

    // efeito clique
    button.addEventListener("click", () => {
      button.classList.add("pressed");

      setTimeout(() => {
        button.classList.remove("pressed");
      }, 150);
    });
  });
});
