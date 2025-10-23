const { gql } = require("apollo-server-express");
const { products } = require("../db/data")

const typeDefs = gql`
    type Product {
        id: ID!
        title: String!
        price: Float!
    } 
    type Query{
        products:[Product]
        product(id:ID!): Product
    }

`;

//resolever
const resolvers  = {
    Query: {
        products: () => {
            console.log("resolve")
            return products},
    product: (_, { id }) => products.find(p => String(p.id) === String(id))
  }
}

module.exports = { typeDefs, resolvers  }
