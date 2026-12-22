document.addEventListener("DOMContentLoaded", function () {
    const capNhatHangSo = function (tenHang, giaTri) {
        const hangChuc = Math.floor(giaTri / 10);
        const hangDonVi = giaTri % 10;

        document.getElementById(tenHang + "-chuc").src =
            "images/" + String(hangChuc).padStart(2, "0") + ".gif";
        document.getElementById(tenHang + "-don-vi").src =
            "images/" + String(hangDonVi).padStart(2, "0") + ".gif";
    };

    const capNhatDongHo = function () {
        const hienTai = new Date();

        capNhatHangSo("gio", hienTai.getHours());
        capNhatHangSo("phut", hienTai.getMinutes());
        capNhatHangSo("giay", hienTai.getSeconds());

        const gio = hienTai.getHours();
        let loiChao = "Chào buổi tối";

        if (gio < 12) {
            loiChao = "Chào buổi sáng";
        } else if (gio < 18) {
            loiChao = "Chào buổi chiều";
        }

        document.getElementById("loi-chao").textContent = loiChao;
    };

    capNhatDongHo();
    window.setInterval(capNhatDongHo, 1000);
});
