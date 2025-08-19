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

    const response_json = await response.json();

    if (response_json.errors) {
      console.error("GraphQL Errors:", response_json.errors);
      return;
    }

    const technos = document.querySelector("#technos");

    for (const techno of response_json.data.allTechno) {
      // Container d'un techno
      const div_techno = document.createElement("div");
      div_techno.className = "card";

      div_techno.innerHTML = `
        <h3>${techno.techno}</h3>
        <p><strong>Type :</strong> ${techno.type}</p>
        <p><strong>Description :</strong> ${techno.description}</p>
        <p><strong>Popularité :</strong> ${techno.popularite}</p>
    `;
      technos.appendChild(div_techno);
    }
  } catch (error) {
    console.error("Fetch Error:", error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  displayTechnos();
});
