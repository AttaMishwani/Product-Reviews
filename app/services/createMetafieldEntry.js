

const createMetafieldEntry = async (admin , productId , review)=>{

    const globalId = productId.includes("gid://") ? productId : `gid://shopify/Product/${productId}`;

    try {
        const res = await admin.graphql(`
            #graphql
             mutation MetafieldsSet($metafields : [MetafieldsSetInput!]!){
             metafieldsSet(metafields:$metafields){
               metafields{
               id
               key
               value
               }
               userErrors{
               field
               message
               code
               }
             }
             }
            `, {
                variables:{
                    metafields:[
                      {  key:"reviews",
                        namespace:"$app",
                        ownerId:globalId,
                        type:"json",
                    value : JSON.stringify(review)}
                    ]
                }
            })
     
            if(res.userErrors){
                console.log("error creating metafield entry");
                return null
            }

            const json = await res.json();
            const metafields = json.data.metafieldsSet.metafields;
            console.log("metafield entry created successfully : ",metafields);
            return metafields
    } catch (error) {
        console.log(error)
    }
}

export default createMetafieldEntry