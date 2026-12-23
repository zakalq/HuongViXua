const express = require("express");
const router = express.Router();

const {  
    getAllDanhMuc, 
    getDanhMuc, 
    createDanhMuc, 
    updateDanhMuc ,
    replaceDanhMuc,
    deleteDanhMuc
} = require("../controllers/danhMucController");

router.get("/", getAllDanhMuc);
router.get("/:id", getDanhMuc);
router.post("/", createDanhMuc);
router.patch("/:id", updateDanhMuc);
router.put("/:id", replaceDanhMuc);
router.delete("/:id", deleteDanhMuc);
module.exports = router;
