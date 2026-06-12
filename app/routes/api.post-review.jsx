import { authenticate } from "../shopify.server";
import createMetafieldEntry from "../services/createMetafieldEntry"
export async function action({ request }) {
 const {admin} =  await authenticate.public.appProxy(request)
  console.log("request received on api.post-review");
  
  const body = await request.json();
  const review = body
  console.log("body in action : " , body);
  const productId = review.ownerId;
  console.log("rcvd product id" , productId);

  // save to product metafield
const worker = await createMetafieldEntry(admin , productId , review);
console.log(worker)



  return new Response(JSON.stringify({ 
    success: true, 
    message: "review posted successfully",
  review:review
  }), {
    headers: {
      "Content-Type": "application/json"
    }
  });
}

export async function loader({ request }) {
  return null;
}