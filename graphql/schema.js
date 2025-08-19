import { buildSchema } from "graphql";

export default buildSchema(`
    type Techno {
        id: ID!
        techno: String!
        description: String!
        communaute: Int!
        type: String!
        categorie: String!
        popularite: String!
        utilisationPrincipale: String!
    }

    type RootQuery {
        allTechno: [Techno]!
        oneTechno(id: String!): Techno!
        filteredTechno(type: String!): [Techno]!
    }

    type MutationQuery {
        createTechno(techno: String!, description: String!, communaute: Int!, type: String!, categorie: String!, popularite: String!, utilisationPrincipale: String!): String!
        deleteTecno(id: Int!): String!
    }

    schema {
        query: RootQuery
        mutation: MutationQuery
    }
`);
