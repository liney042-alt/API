import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.send({
        message: "lista de empleados",
        status: 200,
        type: "get"
    });
})
router.delete("/", (req, res) => {
    res.send({
        message: "eliminar empleados",
        status: 200,
        type: "delete"
    });
})
router.put("/", (req, res) => {
    res.send({
        message: "agregar empleados",
        status: 200,
        type: "put"
    });
})
router.patch("/", (req, res) => {
    res.send({
        message: "agregar un empleado",
        status: 200,
        type: "patch"
    });
})

export default router;