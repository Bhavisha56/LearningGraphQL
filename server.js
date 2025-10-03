
import {ApolloServer,gql} from "apollo-server";
import {ApolloServerPluginLandingPageGraphQLPlayground} from "apollo-server-core"
import {quotes,users} from "./fakedb.js"
const typeDefs=gql`
type Query{
   users:[User]
   user(id:ID!):User
   quotes:[Quote]
}
   type User{
   id:ID,
   firstName:String,
   lastName:String,
   email:String,
   quotes:[Quote]
   }
   type Quote{
   by:ID,
   text:String
   }
`

const resolvers={
    Query:{
        users:()=>users,
        user:(_,{id})=>users.find(user=>user.id==id),
        quotes:()=>quotes
    },
    User:{
        quotes:(ur)=>quotes.filter(quotes=>quotes.by==ur.id)
    }
}

const server=new ApolloServer({
    typeDefs,
    resolvers,
    plugins:[
        ApolloServerPluginLandingPageGraphQLPlayground
    ]
})

server.listen().then(({url})=>{
    console.log(`server start at ${url}`);
})
