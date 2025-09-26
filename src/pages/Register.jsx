import React from "react";
import { Form, Input, Button, message } from "antd";
import { useNavigate, Link } from "react-router-dom";

function Register({ users, setUsers }) {
  const navigate = useNavigate();

  const onFinish = (values) => {
    const { email, password } = values;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^.{6,}$/;

    if (!emailRegex.test(email)) {
      message.error("Email không hợp lệ!");
      return;
    }
    if (!passwordRegex.test(password)) {
      message.error("Mật khẩu phải từ 6 ký tự!");
      return;
    }
    if (users[email]) {
      message.error("Email đã tồn tại!");
      return;
    }

    setUsers({ ...users, [email]: { password, todos: [] } });
    message.success("Đăng ký thành công, mời đăng nhập!");
    navigate("/login"); // chuyển qua trang login
  };

  return (
    <div className="app-container">
      <h1>Đăng ký</h1>
      <Form onFinish={onFinish} layout="vertical" autoComplete="off">
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Nhập email!" },
            { type: "email", message: "Email không hợp lệ!" },
          ]}
        >
          <Input placeholder="Email" />
        </Form.Item>

        <Form.Item
          name="password"
          label="Mật khẩu"
          rules={[
            { required: true, message: "Nhập mật khẩu!" },
            {
              pattern: /^.{6,}$/,
              message: "Mật khẩu phải từ 6 ký tự trở lên!",
            },
          ]}
        >
          <Input.Password placeholder="Mật khẩu" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Đăng ký
          </Button>
        </Form.Item>
      </Form>
      <p>
        Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
      </p>
    </div>
  );
}

export default Register;
