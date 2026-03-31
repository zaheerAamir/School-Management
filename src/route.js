import express from "express"
import { addSchoolController, healthCheck, listSchoolController } from "../controller/school.controller.js";

/**
  * @param {express.Express} app 
  * **/
function routes(app) {
  app.get("/healthCheck", healthCheck);
  app.post("/addSchool", addSchoolController);
  app.get("/listSchools", listSchoolController)
}

export default routes;
