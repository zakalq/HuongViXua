const express = require("express");

const {
    getAllThuongHieu,
    getThuongHieu,
    createThuongHieu,
    updateThuongHieu,
    deleteThuongHieu
} = require("../controllers/thuongHieuController");

const router = express.Router();

router.get("/", getAllThuongHieu);
router.get("/:id", getThuongHieu);
router.post("/", createThuongHieu);
router.patch("/:id", updateThuongHieu);
router.delete("/:id", deleteThuongHieu);

module.exports = router;
