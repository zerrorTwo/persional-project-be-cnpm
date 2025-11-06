import express from "express"; //goi Express
import homeController from "../controllers/homeController.js"; //goi controller

let router = express.Router(); //khoi tao Route

let initWebRoutes = (app) => {
  router.get("/", homeController.getHomePage); //url cho trang chủ
  router.get("/about", homeController.getAboutPage); //url cho trang about
  router.get("/crud", homeController.getCRUD); //url get crud
  router.post("/post-crud", homeController.postCRUD); //url post crud
  router.get("/get-crud", homeController.getFindAllUsers); //url lấy findAll
  router.get("/edit-crud", homeController.getEditCRUD); //url get editcrud
  router.post("/put-crud", homeController.putCRUD); //url put crud
  router.get("/delete-crud", homeController.deleteCRUD); //url get delete crud

  return app.use("/", router); //url mặc định
};

export default initWebRoutes;
