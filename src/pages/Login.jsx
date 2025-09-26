import React from "react";
import { Form, Input, Button, message } from "antd";
import { useNavigate, Link } from "react-router-dom";

function Login({ users, setCurrentUser }) {
  const navigate = useNavigate();

  const onFinish = (values) => {
    const { email, password } = values;

    if (!users[email] || users[email].password !== password) {
      message.error("Sai email hoặc mật khẩu!");
      return;
    }

    setCurrentUser(email);
    message.success("Đăng nhập thành công!");
    navigate("/"); // chuyển vào Home
  };

  return (
    <div className="app-container">
      <h1>Đăng nhập</h1>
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
            Đăng nhập
          </Button>
        </Form.Item>
      </Form>
      <p>
        Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
      </p>
    </div>
  );
}

export default Login;
