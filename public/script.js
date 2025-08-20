const queryGetAllTechnos = `
      {
        allTechno {
          id
          techno
          description
          communaute
          type
          categorie
          popularite
          utilisationPrincipale
        }
      }
    `;

async function displayTechnos() {
  try {
    const response = await fetch("/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: queryGetAllTechnos }),
    });

    const data = await response.json();

    if (data.errors) {
      console.error("GraphQL error:", data.errors);
      return;
    }

    const technos = document.querySelector("#technos");

    if (!technos) {
      console.error("#technos element not found");
      return;
    }

    technos.innerHTML = "";

    data.data.allTechno.forEach((tech) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
            <span class="badge">${tech.popularite}</span>
            <h3>${tech.techno}</h3>
            <p><strong>Description:</strong>${tech.description}</p>
            <p><strong>Type:</strong>${tech.type}</p>
            <p><strong>Catégorie:</strong>${tech.categorie}</p>
            <p><strong>Utilisation:</strong>${tech.utilisationPrincipale}</p>
            <p><strong>Communauté:</strong>${tech.communaute}</p>
          `;
      technos.appendChild(card);
    });
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

document.addEventListener("DOMContentLoaded", displayTechnos);
