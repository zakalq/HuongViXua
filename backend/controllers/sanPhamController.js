const SanPham = require("../models/SanPham");
const DanhMuc = require("../models/DanhMuc");
const ThuongHieu = require("../models/ThuongHieu");

// 1. Lấy danh sách sản phẩm
async function getAllSanPham(req, res) {
  try {
    const dieuKien = {};

    // Lọc theo danh mục
    if (req.query.id_danh_muc !== undefined) {
      const idDanhMuc = Number(req.query.id_danh_muc);
      if (!Number.isInteger(idDanhMuc) || idDanhMuc < 1) {
        return res.status(400).json({ message: "ID danh mục không hợp lệ" });
      }
      dieuKien.id_danh_muc = idDanhMuc;
    }
    const danhSach = await SanPham.find(dieuKien);
    res.json(danhSach);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Không thể lấy danh sách sản phẩm" });
  }
}

// 2. Lấy chi tiết sản phẩm
async function getSanPham(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }
    const sanPham = await SanPham.findById(id);
    if (!sanPham) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    res.json(sanPham);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Không thể lấy thông tin sản phẩm" });
  }
}

// 3. Lấy sản phẩm nổi bật
async function getSanPhamNoiBat(req, res) {
  try {
    const danhSach = await SanPham.find({ noi_bat: true });
    res.json(danhSach);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Không thể lấy sản phẩm nổi bật" });
  }
}

// 4. Lấy sản phẩm theo thương hiệu
async function getSanPhamTheoThuongHieu(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }
    const danhSach = await SanPham.find({ id_thuong_hieu: id });
    res.json(danhSach);
  } catch (error) {
    console.log(error.message);
    res
      .status(500)
      .json({ message: "Không thể lấy sản phẩm theo thương hiệu" });
  }
}

// 5. Thêm sản phẩm
async function createSanPham(req, res) {
  try {
    // Kiểm tra danh mục
    const danhMuc = await DanhMuc.findById(req.body.id_danh_muc);
    if (!danhMuc) {
      return res.status(400).json({ message: "Danh mục không tồn tại" });
    }

    // Kiểm tra thương hiệu
    const thuongHieu = await ThuongHieu.findById(req.body.id_thuong_hieu);

    if (!thuongHieu) {
      return res.status(400).json({ message: "Thương hiệu không tồn tại" });
    }

    // Tạo ID mới
    const sanPhamCuoi = await SanPham.findOne().sort({ _id: -1 });
    let idMoi = 1;
    if (sanPhamCuoi) idMoi = sanPhamCuoi._id + 1;

    // Thêm sản phẩm
    const sanPhamMoi = await SanPham.create({
      _id: idMoi,
      ten_san_pham: req.body.ten_san_pham,
      slug: req.body.slug,
      gia: req.body.gia,
      sku: req.body.sku,
      so_luong_ton_kho: req.body.so_luong_ton_kho,
      noi_bat: req.body.noi_bat,
      trang_thai: req.body.trang_thai,
      hinh_chinh: req.body.hinh_chinh,
      id_danh_muc: req.body.id_danh_muc,
      id_thuong_hieu: req.body.id_thuong_hieu,
      mo_ta_ngan: req.body.mo_ta_ngan,
      mo_ta_dai: req.body.mo_ta_dai,
      mui_huong_chinh: req.body.mui_huong_chinh,
      huong_dan_su_dung: req.body.huong_dan_su_dung,
      canh_bao_an_toan: req.body.canh_bao_an_toan,
      thanh_phan_tong_quan: req.body.thanh_phan_tong_quan,
      ghi_chu_bao_quan: req.body.ghi_chu_bao_quan,
      do_toa_mui: req.body.do_toa_mui,
      tao_cam_xuc: req.body.tao_cam_xuc,
      dip_su_dung: req.body.dip_su_dung,
      mua_phu_hop: req.body.mua_phu_hop,
    });
    res.status(201).json(sanPhamMoi);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Không thể thêm sản phẩm" });
  }
}

// 6. Cập nhật sản phẩm
async function updateSanPham(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const sanPham = await SanPham.findById(id);
    if (!sanPham) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    // Kiểm tra danh mục nếu có thay đổi
    if (req.body.id_danh_muc !== undefined) {
      const danhMuc = await DanhMuc.findById(req.body.id_danh_muc);
      if (!danhMuc) {
        return res.status(400).json({ message: "Danh mục không tồn tại" });
      }
    }

    // Kiểm tra thương hiệu nếu có thay đổi
    if (req.body.id_thuong_hieu !== undefined) {
      const thuongHieu = await ThuongHieu.findById(req.body.id_thuong_hieu);
      if (!thuongHieu) {
        return res.status(400).json({ message: "Thương hiệu không tồn tại" });
      }
    }

    // Các Field được phép cập nhật
    const cacField = [
      "ten_san_pham",
      "slug",
      "gia",
      "sku",
      "so_luong_ton_kho",
      "noi_bat",
      "trang_thai",
      "hinh_chinh",
      "id_danh_muc",
      "id_thuong_hieu",
      "mo_ta_ngan",
      "mo_ta_dai",
      "mui_huong_chinh",
      "huong_dan_su_dung",
      "canh_bao_an_toan",
      "thanh_phan_tong_quan",
      "ghi_chu_bao_quan",
      "do_toa_mui",
      "tao_cam_xuc",
      "dip_su_dung",
      "mua_phu_hop",
    ];
    const duLieuCapNhat = {};

    // Lấy những Field được Client gửi đến
    for (const field of cacField) {
      if (req.body[field] !== undefined) {
        duLieuCapNhat[field] = req.body[field];
      }
    }

    const ketQua = await SanPham.findByIdAndUpdate(id, duLieuCapNhat, {
      new: true,
      runValidators: true,
    });
    if (!ketQua) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
    res.json(ketQua);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Không thể cập nhật sản phẩm" });
  }
}

// 7. Xóa sản phẩm
async function deleteSanPham(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }
    const sanPham = await SanPham.findByIdAndDelete(id);
    if (!sanPham) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
    res.json({ message: "Xóa sản phẩm thành công" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Không thể xóa sản phẩm" });
  }
}

module.exports = {
  getAllSanPham,
  getSanPham,
  getSanPhamNoiBat,
  getSanPhamTheoThuongHieu,
  createSanPham,
  updateSanPham,
  deleteSanPham,
};
