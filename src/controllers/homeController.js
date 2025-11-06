import db from "../models/index.js";
import CRUDService from "../services/CRUDService.js";

//hàm getHomePage
let getHomePage = async (req, res) => {
  try {
    let data = await db.User.find({});
    return res.render("homepage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (e) {
    console.log(e);
  }
};

//hàm getAbout
let getAboutPage = (req, res) => {
  return res.render("test/about.ejs");
};

//hàm CRUD
let getCRUD = (req, res) => {
  return res.render("crud.ejs");
};

//hàm findAll CRUD
let getFindAllUsers = async (req, res) => {
  let data = await CRUDService.getAllUser();
  return res.render("users/findAllUser.ejs", {
    datalist: data,
  }); //goi view và truyền dữ liệu ra view
};

//hàm post CRUD
let postCRUD = async (req, res) => {
  //dùng async để xử lý bất động bộ
  try {
    let message = await CRUDService.createNewUser(req.body); //goi service
    return res.json({ success: true, message: message });
  } catch (err) {
    return res.json({
      success: false,
      message: "Lỗi tạo user: " + err.message,
    });
  }
};

//hàm lấy dữ liệu để edit
let getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  if (userId) {
    let userData = await CRUDService.getUserInfoById(userId);
    return res.render("users/editUser.ejs", {
      data: userData,
    });
  } else {
    return res.send("không lấy được id");
  }
};

let putCRUD = async (req, res) => {
  try {
    let data = req.body;
    let data1 = await CRUDService.updateUser(data);
    return res.json({
      success: true,
      message: "Cập nhật thành công",
      data: data1,
    });
  } catch (err) {
    console.log(err);
    return res.json({
      success: false,
      message: "Lỗi cập nhật: " + err.message,
    });
  }
};

let deleteCRUD = async (req, res) => {
  let id = req.query.id;
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send("Deleted!!!!!!!!!!!!");
  } else {
    return res.send("Not find user");
  }
};

export default {
  getHomePage: getHomePage,
  getAboutPage: getAboutPage,
  getCRUD: getCRUD,
  postCRUD: postCRUD,
  getFindAllUsers: getFindAllUsers,
  getEditCRUD: getEditCRUD,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD,
};
