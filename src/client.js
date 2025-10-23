async function client() {
    try {
        let res = await fetch("http://localhost:4000/graphql", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                query: `
          query {
            products {
              id
              title
              price
            }
          }
        `,
            }),

        })
        let data = res.json();
        console.log(data);        
    } catch (error) {
        console.log(error);

    }
}