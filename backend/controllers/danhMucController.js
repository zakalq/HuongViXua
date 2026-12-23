const SanPham = require("../models/SanPham");
const DanhMuc = require("../models/DanhMuc");

// Lấy danh sách danh mục
async function getAllDanhMuc(req, res) {
    try {
        const danhSach = await DanhMuc.find();
        res.json(danhSach);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Không thể lấy danh sách danh mục" });
    }
}

// Lấy danh mục theo ID
async function getDanhMuc(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ message: "ID không hợp lệ"});
        }
        const danhMuc = await DanhMuc.findById(id);
        if (!danhMuc) {
            return res.status(404).json({ message: "Không tìm thấy danh mục" });
        }
        res.json(danhMuc);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Không thể lấy thông tin danh mục" });
    }
}

// Thêm danh mục
async function createDanhMuc(req, res) {
    try {
        // Tìm ID lớn nhất
        const danhMucCuoi = await DanhMuc.findOne().sort({ _id: -1 });
        let idMoi = 1;
        if (danhMucCuoi)  idMoi = danhMucCuoi._id + 1;

        // Thêm danh mục mới
        const danhMucMoi = await DanhMuc.create({
            _id: idMoi,
            ten: req.body.ten,
            slug: req.body.slug,
            trang_thai: req.body.trang_thai,
            thu_tu_hien_thi: req.body.thu_tu_hien_thi,
            image_url: req.body.image_url
        });
        res.status(201).json(danhMucMoi);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Không thể thêm danh mục"});
    }
}

// Cập nhật một phần danh mục
async function updateDanhMuc(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ message: "ID không hợp lệ" });
        }

        const duLieuCapNhat = {};

        if (req.body.ten !== undefined)  duLieuCapNhat.ten = req.body.ten;
        if (req.body.slug !== undefined)  duLieuCapNhat.slug = req.body.slug;
        if (req.body.trang_thai!== undefined) 
               duLieuCapNhat.trang_thai = req.body.trang_thai;
        if (req.body.thu_tu_hien_thi !== undefined) 
               duLieuCapNhat.thu_tu_hien_thi = req.body.thu_tu_hien_thi;
        if (req.body.image_url !== undefined) 
            duLieuCapNhat.image_url = req.body.image_url;

        const danhMuc = await DanhMuc.findByIdAndUpdate(
            id,
            duLieuCapNhat, { new: true, runValidators: true }
        );
        if (!danhMuc) {
            return res.status(404).json({ message: "Không tìm thấy danh mục" });
        }
        res.json(danhMuc);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message: "Không thể cập nhật danh mục"
        });
    }
}

// Cập nhật toàn bộ thông tin danh mục
async function replaceDanhMuc(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ message: "ID không hợp lệ" });
        }

        if (!req.body.ten || !req.body.slug ||
            typeof req.body.trang_thai !== "boolean" ||
            typeof req.body.thu_tu_hien_thi !== "number" ||
            typeof req.body.image_url !== "string") {
            return res.status(400).json({message: "Vui lòng nhập đầy đủ thông tin"});
        }
        const danhMuc = await DanhMuc.findByIdAndUpdate(
            id,
            {   ten: req.body.ten,
                slug: req.body.slug,
                trang_thai: req.body.trang_thai,
                thu_tu_hien_thi: req.body.thu_tu_hien_thi,
                image_url: req.body.image_url
            },
            {  new: true, runValidators: true }
        );

        if (!danhMuc) {
            return res.status(404).json({ message: "Không tìm thấy danh mục" });
        }
        res.json(danhMuc);
    } catch (error) {        
        console.log(error.message);
        res.status(500).json({message: "Không thể cập nhật danh mục"});
    }
}

// Xóa danh mục
async function deleteDanhMuc(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ message: "ID không hợp lệ" });
        }

        // Kiểm tra danh mục có sản phẩm hay không
        const sanPham = await SanPham.findOne({ id_danh_muc: id });
        if (sanPham) {
            return res.status(400).json({
                message: "Không thể xóa danh mục đang có sản phẩm"
            });
        }

        const danhMuc = await DanhMuc.findByIdAndDelete(id);
        if (!danhMuc) {
            return res.status(404).json({ message: "Không tìm thấy danh mục" });
        }
        res.json({ message: "Xóa danh mục thành công" });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Không thể xóa danh mục" });
    }
}

module.exports = { 
    getAllDanhMuc , 
    getDanhMuc , 
    createDanhMuc , 
    updateDanhMuc ,
    replaceDanhMuc,
    deleteDanhMuc
};
