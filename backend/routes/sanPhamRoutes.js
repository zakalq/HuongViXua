const express = require("express");

const {
    getAllSanPham,
    getSanPham,
    getSanPhamNoiBat,
    getSanPhamTheoThuongHieu,
    createSanPham,
    updateSanPham,
    deleteSanPham
} = require("../controllers/sanPhamController");

const router = express.Router();

router.get("/", getAllSanPham);
router.get("/noi-bat", getSanPhamNoiBat);
router.get("/thuong-hieu/:id", getSanPhamTheoThuongHieu);
router.get("/:id", getSanPham);
router.post("/", createSanPham);
router.patch("/:id", updateSanPham);
router.delete("/:id", deleteSanPham);

module.exports = router;
