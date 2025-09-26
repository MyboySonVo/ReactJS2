import React from "react";
import { Button, Input, List, Checkbox, Form } from "antd";

function Home({ user, users, setUsers, setCurrentUser }) {
  const [form] = Form.useForm();

  const addTodo = (values) => {
    const newTodos = [...users[user].todos, { text: values.todo, done: false }];
    setUsers({ ...users, [user]: { ...users[user], todos: newTodos } });
    form.resetFields();
  };

  const toggleTodo = (index) => {
    const newTodos = users[user].todos.map((t, i) =>
      i === index ? { ...t, done: !t.done } : t
    );
    setUsers({ ...users, [user]: { ...users[user], todos: newTodos } });
  };

  return (
    <div className="app-container">
      <h1>Xin chào {user}</h1>
      <Form form={form} onFinish={addTodo} layout="inline">
        <Form.Item name="todo" rules={[{ required: true, message: "Nhập công việc!" }]}>
          <Input placeholder="Thêm công việc" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Thêm
          </Button>
        </Form.Item>
      </Form>
      <List
        bordered
        dataSource={users[user].todos}
        renderItem={(item, index) => (
          <List.Item>
            <Checkbox checked={item.done} onChange={() => toggleTodo(index)}>
              {item.text}
            </Checkbox>
          </List.Item>
        )}
      />
      <Button danger type="primary" onClick={() => setCurrentUser(null)}>
        Đăng xuất
      </Button>
    </div>
  );
}

export default Home;
