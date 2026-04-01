import express from "express";
import { db } from "../../db/index.ts";
import { endereco, user } from "../../db/schema.ts";
import { eq } from "drizzle-orm";
const router = express.Router();

router.get("/", async (req, res) => {
  const users = await db
    .select()
    .from(user)
    .innerJoin(endereco, eq(user.id_endereco, endereco.id_endereco));
  console.dir(users, { depth: null });

  res.json({
    req: "GET",
    route: "http://127.0.0.1:3350/",
    users,
  });
  //console.log("rodou!!!")

  /* try {
    const users = await db.select().from(user).leftJoin(endereco,eq(user.id_endereco, endereco.id_endereco));

    /*const users = await db.query.endereco.findMany({
      with:{
        user:true
      }
    })*/
  /* 
    
    } catch (error) {
    throw new Error("server error!!! Verify",error);
  
  }*/
});

router.post("/register-user", (req, res) => {
  try {
    console.log(req.body);
    res.json({
      req: "POST",
      route: "http://127.0.0.1:3350/register-user",
      date: req.body,
    });
  } catch (error) {
    throw new Error("server error!!! Verify");
  }
});

router.put("/edit-user-data/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    console.log(id);
    res.json({
      req: "PUT",
      route: "http://127.0.0.1:3350/edit-user-data/id",
      date: req.body,
    });
  } catch (error) {
    throw new Error("server error!!! Verify");
  }
});

router.delete("/delete-user/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    console.log(id);
    res.json({
      req: "DELETE",
      route: "http://127.0.0.1:3350/delete-user/id",
      date: req.body,
    });
  } catch (error) {
    throw new Error("server error!!! Verify");
  }
});

router.get("/list-all-users", (req, res) => {
  try {
    res.json({
      req: "GET",
      route: "http://127.0.0.1:3350/list-all-users",
    });
  } catch (error) {
    throw new Error("server error!!! Verify");
  }
});

export default router;
