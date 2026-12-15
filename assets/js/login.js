
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const loginButton = document.getElementById("loginButton");
    const loginMessage = document.getElementById("loginMessage");
    const forgotPassword = document.getElementById("forgotPassword");

    // Hiển thị năm hiện tại
    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    // Hiện / Ẩn mật khẩu
    togglePassword.addEventListener("click", function () {

        const isPassword = password.type === "password";

        password.type = isPassword ? "text" : "password";

        togglePassword.setAttribute(
            "aria-label",
            isPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"
        );

    });

    // Hiển thị thông báo
    function showMessage(message, type) {

        loginMessage.textContent = message;
        loginMessage.className = "login-message " + type;

    }

    // Xử lý đăng nhập demo
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const user = username.value.trim();
        const pass = password.value;

        loginMessage.className = "login-message";
        loginMessage.textContent = "";

        if (!user || !pass) {
            showMessage("Vui lòng nhập đầy đủ tài khoản và mật khẩu.", "error");
            return;
        }

        if (user.length < 3) {
            showMessage("Tên đăng nhập phải có ít nhất 3 ký tự.", "error");
            username.focus();
            return;
        }

        if (pass.length < 6) {
            showMessage("Mật khẩu phải có ít nhất 6 ký tự.", "error");
            password.focus();
            return;
        }

        loginButton.disabled = true;

        const buttonText = loginButton.querySelector(".button-text");
        const oldText = buttonText.textContent;

        buttonText.textContent = "ĐANG XỬ LÝ...";

        // Demo giao diện, chưa kết nối hệ thống xác thực
        setTimeout(function () {

            loginButton.disabled = false;
            buttonText.textContent = oldText;

            showMessage(
                "Giao diện đã hoạt động. Hệ thống xác thực chưa được kết nối.",
                "success"
            );

        }, 1000);

    });

    // Chức năng quên mật khẩu
    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        showMessage(
            "Vui lòng liên hệ quản trị viên để được hỗ trợ cấp lại mật khẩu.",
            "error"
        );

    });

});
