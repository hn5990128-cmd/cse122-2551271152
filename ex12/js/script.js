document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form-lich");
    const nhapNgay = document.getElementById("nhap-ngay");
    const nhapThang = document.getElementById("nhap-thang");
    const nhapNam = document.getElementById("nhap-nam");

    const hienThiNgay = function (ngay, thang, nam) {
        const date = new Date(0);
        date.setFullYear(nam, thang - 1, ngay);
        const weekday = new Intl.DateTimeFormat("vi-VN", {
            weekday: "long"
        }).format(date).replace(/^./, function (chuCai) {
            return chuCai.toLocaleUpperCase("vi-VN");
        });

        document.getElementById("nam").textContent = nam;
        document.getElementById("thang").textContent =
            "Tháng " + thang;
        document.getElementById("ngay").textContent = ngay;
        document.getElementById("thu").textContent = weekday;
    };

    const hienThiLoiChao = function () {
        const gio = new Date().getHours();
        let loiChao = "Chào buổi tối!";

        if (gio < 12) {
            loiChao = "Chào buổi sáng!";
        } else if (gio < 18) {
            loiChao = "Chào buổi chiều!";
        }

        document.getElementById("loi-chao").textContent = loiChao;
    };

    hienThiLoiChao();
    hienThiNgay(
        Number(nhapNgay.value),
        Number(nhapThang.value),
        Number(nhapNam.value)
    );

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const ngay = Number(nhapNgay.value);
        const thang = Number(nhapThang.value);
        const nam = Number(nhapNam.value);
        const date = new Date(0);
        date.setFullYear(nam, thang - 1, ngay);

        if (
            !Number.isInteger(ngay) ||
            !Number.isInteger(thang) ||
            !Number.isInteger(nam) ||
            date.getFullYear() !== nam ||
            date.getMonth() !== thang - 1 ||
            date.getDate() !== ngay
        ) {
            alert("Ngày tháng năm không hợp lệ!");
            return;
        }

        hienThiNgay(ngay, thang, nam);
    });
});