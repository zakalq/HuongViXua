require("dotenv").config();
const connectDB = require("./config/connectDB");

const express = require("express");

const danhMucRoutes = require("./routes/danhMucRoutes.js");
const thuongHieuRoutes = require("./routes/thuongHieuRoutes");
const sanPhamRoutes = require("./routes/sanPhamRoutes");
const hvxRoutes = require("./routes/hvxRoutes");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", function(req, res) {
    res.send("Backend Hương Vị Xưa - tiệm bánh truyền thống");
});

app.get("/gioi-thieu", (req, res) => {
    res.json({
        ten_website: "Hương Vị Xưa",
        mo_ta: "Tiệm bánh truyền thống thủ công"
    });
});

app.get("/lien-he", (req, res) => {
    res.send("Thông tin liên hệ của cửa hàng");
});

app.get("/api/thong-tin", function(req, res) {
    res.json({
        ten_website: "Hương Vị Xưa",
        mo_ta: "Tiệm bánh truyền thống thủ công",
        trang_thai: true
    });
});

// Khai báo các nhóm API
app.use("/api/danh-muc", danhMucRoutes);
app.use("/api/thuong-hieu", thuongHieuRoutes);
app.use("/api/san-pham", sanPhamRoutes);
app.use("/api", hvxRoutes);


async function start() {
    try {
        await connectDB();
        app.listen(PORT, function() {
            console.log("Server đang chạy tại cổng " + PORT);
        });
    } catch (error) {
        console.log("Lỗi khởi động Server:", error.message);
        process.exit(1);
    }
}

start();

