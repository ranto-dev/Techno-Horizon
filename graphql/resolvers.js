import fs from "fs/promises";

const readFile = async (path) => JSON.parse(await fs.readFile(path, "utf-8"));

export default {
  // Récuperer tous les Techno
  async allTechno() {
    return await readFile("techno.json");
  },

  // Récupérer un Techno par son ID
  async oneTechno({ id }) {
    const technos = await readFile("techno.json");
    const techno = technos.find((tech) => tech.id === id);
    return techno;
  },

  // Filtrer les technos par leur Type
  async filteredTechno({ type }) {
    const technos = await readFile("techno.json");
    const filteredTechnos = technos.filter((tech) => tech.type === type);
    return filteredTechnos;
  },

  // Créer une nouvelle techno
  async createTechno({
    techno,
    description,
    communaute,
    type,
    categorie,
    popularite,
    utilisationPrincipale,
  }) {
    const todos = await readFile("techno.json");
    const newTechno = {
      id: todos.length + 1,
      techno,
      description,
      communaute,
      type,
      categorie,
      popularite,
      utilisationPrincipale,
    };
    todos.push(newTechno);
    await fs.writeFile("techno.json", JSON.stringify(todos));
    return "Techno ajouté!";
  },

  // Modifier un techno par son ID
  // async updateTechno({
  //   id,
  //   techno,
  //   description,
  //   communaute,
  //   type,
  //   categorie,
  //   popularite,
  //   utilisationPrincipale,
  // }) {
  //   if (!id || isNaN(id)) {
  //     return;
  //   }
  // },
  async deleteTecno({ id }) {
    const technos = await readFile("techno.json");
    const newTechnos = technos.filter((tech) => tech.id !== id);
    await fs.writeFile("techno.json", JSON.stringify(newTechnos));
    return "Techno supprimé!";
  },
};
