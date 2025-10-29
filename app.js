import express from "express";
const app= express();
const PORT = 3000;
import mascotas from "./route/mascotas.js";
import empleados from "./route/empleados.js";
import clientes from "./route/clientes.js";

app.use("/mascotas", mascotas);
app.use("/empleados", empleados);
app.use("/clientes", clientes);

app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}`);
    console.log(`http://127.0.0.1:${PORT}`);
    console.log(`htpp://[::]:${PORT}`);
})