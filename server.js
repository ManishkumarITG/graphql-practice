const express = require("express");
const {ApolloServer} = require('apollo-server-express');
const {typeDefs  , resolvers } = require("./src/Schema");

async function serverStarter() {
    const app = express();
    const server = new ApolloServer({typeDefs  ,resolvers });

    await server.start();

    server.applyMiddleware({app , path:"/graphql"});

    app.listen(4000, ()=>{
        console.log("GraphQL server running at http://localhost:4000/graphql");
    });
    
};

serverStarter();