const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  try {
    console.log("server funcionando ok");
    res.json({
      req: "GET",
      route: "http://127.0.0.1:3350/",
    });
  } catch (error) {
    throw new Error("server error!!! Verify");
  }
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

module.exports = router;
