const ThuongHieu = require("../models/ThuongHieu");
const SanPham = require("../models/SanPham");

// 1. Lấy danh sách thương hiệu
async function getAllThuongHieu(req, res) {
    try {
        const danhSach = await ThuongHieu.find();
        res.json(danhSach);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message: "Không thể lấy danh sách thương hiệu"
        });
    }
}

// 2. Lấy chi tiết thương hiệu
async function getThuongHieu(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ message: "ID không hợp lệ" });
        }

        const thuongHieu = await ThuongHieu.findById(id);
        if (!thuongHieu) {
            return res.status(404).json({ message: "Không tìm thấy thương hiệu" });
        }
        res.json(thuongHieu);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Không thể lấy thông tin thương hiệu"});
    }
}

// 3. Thêm thương hiệu
async function createThuongHieu(req, res) {
    try {
        const thuongHieuCuoi = await ThuongHieu.findOne().sort({ _id: -1 });

        let idMoi = 1;
        if (thuongHieuCuoi)  idMoi = thuongHieuCuoi._id + 1;

        const thuongHieuMoi = await ThuongHieu.create({
            _id: idMoi,
            ten: req.body.ten,
            thu_tu_hien_thi: req.body.thu_tu_hien_thi,
            mo_ta: req.body.mo_ta,
            logo_url: req.body.logo_url,
            trang_thai: req.body.trang_thai
        });

        res.status(201).json(thuongHieuMoi);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Không thể thêm thương hiệu" });
    }
}

// 4. Cập nhật thương hiệu
async function updateThuongHieu(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ message: "ID không hợp lệ" });
        }

        const duLieuCapNhat = {};
        if (req.body.ten !== undefined) duLieuCapNhat.ten = req.body.ten;
        if (req.body.thu_tu_hien_thi !== undefined) 
            duLieuCapNhat.thu_tu_hien_thi = req.body.thu_tu_hien_thi;
        if (req.body.mo_ta !== undefined)  duLieuCapNhat.mo_ta = req.body.mo_ta;
        if (req.body.logo_url !== undefined)  
            duLieuCapNhat.logo_url = req.body.logo_url;
        if (req.body.trang_thai !== undefined) 
            duLieuCapNhat.trang_thai = req.body.trang_thai;

        const thuongHieu = await ThuongHieu.findByIdAndUpdate(
                id,
                duLieuCapNhat,
                { new: true, runValidators: true }
        );
        if (!thuongHieu) {
            return res.status(404).json({ message: "Không tìm thấy thương hiệu" });
        }
        res.json(thuongHieu);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Không thể cập nhật thương hiệu" });
    }
}

// 5. Xóa thương hiệu
async function deleteThuongHieu(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({ message: "ID không hợp lệ" });
        }

        // Kiểm tra thương hiệu có sản phẩm hay không
        const sanPham = await SanPham.findOne({ id_thuong_hieu: id });
        if (sanPham) {
            return res.status(400).json({
                message: "Không thể xóa thương hiệu đang có sản phẩm"
            });
        }

        const thuongHieu = await ThuongHieu.findByIdAndDelete(id);

        if (!thuongHieu) {
            return res.status(404).json({ message: "Không tìm thấy thương hiệu" });
        }

        res.json({ message: "Xóa thương hiệu thành công" });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Không thể xóa thương hiệu" });
    }
}

module.exports = {
    getAllThuongHieu,
    getThuongHieu,
    createThuongHieu,
    updateThuongHieu,
    deleteThuongHieu
};
