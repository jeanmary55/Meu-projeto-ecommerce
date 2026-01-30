import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let orders = []; // memória (depois vira banco)

app.post("/orders", (req, res) => {
    const order = {
        id: Date.now(),
        date: new Date(),
        customer: req.body.customer,
        cart: req.body.cart,
        total: req.body.total
    };

    orders.push(order);
    res.json({ success: true });
});

app.get("/orders", (req, res) => {
    res.json(orders);
});

app.listen(3000, () =>
    console.log("Servidor rodando na porta 3000")
);
