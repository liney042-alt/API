import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.send({
        message: "lista de clientes",
        status: 200,
        type: "get"
    });
})
router.delete("/", (req, res) => {
    res.send({
        message: "eliminar clientes",
        status: 200,
        type: "delete"
    });
})
router.put("/", (req, res) => {
    res.send({
        message: "agregar clientes",
        status: 200,
        type: "put"
    });
})
router.patch("/", (req, res) => {
    res.send({
        message: "agregar un cliente",
        status: 200,
        type: " patch"
    });
})


export default router;
