import client from "./client.js";
import { createProduct } from "./products.js";
import { createUser } from "./users.js";
import { fetchOrders, updateOrder } from "./orders.js";
import { createOrderProduct, updateOrderProduct } from "./order_products.js";

export const seed = async () => {
  try {
    await client.connect();

    // Product Lists for Market /
    const [
      soccerBall,
      soccerNets,
      airPump,
      barcelonaJersey,
      argentinaJersey,
      shinPads,
      soccerCleats,
      sweatBand,
      coneBundle,
      goalkeeperGloves,
    ] = await Promise.all([
      createProduct({
        name: "Soccer Ball",
        description: "Size 5 UCL soccer ball",
        price: 15,
      }),
      createProduct({
        name: "Soccer Nets",
        description: "Big soccer nets for 11v11 fields",
        price: 150,
      }),
      createProduct({
        name: "Air Pump",
        description: "Air pump for your soccer balls",
        price: 10,
      }),
      createProduct({
        name: "Barcelona Jersey",
        description: "2025/26 Barcelona Home kit",
        price: 90,
      }),
      createProduct({
        name: "Argentina Jersey",
        description: "2026 World Cup Argentina Home kit",
        price: 90,
      }),
      createProduct({
        name: "Shin Pads",
        description: "Shin pads to protect you",
        price: 10,
      }),
      createProduct({
        name: "Soccer cleats",
        description: "Latest Adidas soccer cleats",
        price: 70,
      }),
      createProduct({
        name: "Sweat Band",
        description: "Keep the sweat off your face with this sweat band",
        price: 10,
      }),
      createProduct({
        name: "Cone Bundle",
        description: "Cones for soccer drills",
        price: 30,
      }),
      createProduct({
        name: "Goalkeeper Gloves",
        description: "Best gloves for better handling on soccer balls",
        price: 15,
      }),
    ]);

    // My user and password /
    const [orlando] = await Promise.all([
      createUser({ username: "orlando", password: "123" }),
    ]);

    let orders = await fetchOrders(orlando.id);
    let cart = orders.find((order) => {
      return order.is_cart;
    });

    let orderProduct = await createOrderProduct({
      order_id: cart.id,
      product_id: soccerBall.id,
      quantity: 1,
    });
    orderProduct.quantity++;
    await updateOrderProduct(orderProduct);

    orderProduct = await createOrderProduct({
      order_id: cart.id,
      product_id: airPump.id,
      quantity: 1,
    });
    orderProduct.quantity++;
    await updateOrderProduct(orderProduct);

    orderProduct = await createOrderProduct({
      order_id: cart.id,
      product_id: soccerNets.id,
      quantity: 1,
    });
    orderProduct.quantity++;
    await updateOrderProduct(orderProduct);

    orderProduct = await createOrderProduct({
      order_id: cart.id,
      product_id: barcelonaJersey.id,
      quantity: 1,
    });
    orderProduct.quantity++;
    await updateOrderProduct(orderProduct);

    orderProduct = await createOrderProduct({
      order_id: cart.id,
      product_id: argentinaJersey.id,
      quantity: 1,
    });
    orderProduct.quantity++;
    await updateOrderProduct(orderProduct);

    cart.is_cart = false;
    await updateOrder(cart);

    console.log("Tables created and Data seeded");
  } catch (error) {
    console.error(error);
  } finally {
    await client.end(); //To disconnect /
    console.log("Database seeded");
  }
};

await seed();
