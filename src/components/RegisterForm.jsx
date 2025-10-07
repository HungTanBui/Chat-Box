import { Button, Form, Input } from "antd";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../config/supabase";
import { toast } from "react-toastify";

function RegisterForm() {
  const navigate = useNavigate();
  const handleSubmit = async (value) => {
    try {
      const response = await supabase
        .from("users")
        .insert({ username: value.username, password: value.password })
        .select();
      console.log(response);
      if (response.error) {
        if (response.error.code == "23505") {
          toast.error("Username does exist");
        }
      }

      if (response.data) {
        toast.success("Register successfully");
        navigate("/login");
      }
    } catch (error) {
      toast.error("Register failure " + error);
    }
  };

  return (
    // create field: username, password, comfirm password
    <div className="w-[350px] bg-[white] rounded-2xl p-[20px]">
      <h1 className="text-[24px] font-bold mb-[15px] text-black">Register</h1>
      <Form labelCol={{ span: 24 }} onFinish={handleSubmit}>
        <Form.Item
          label="Username"
          name="username"
          rules={[
            { required: true, message: "Please input username" },
            { min: 6, message: "Username must be at least 6 letter" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: "Please input password" },
            { min: 6, message: "Password must be at least 6 letter" },
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item
          label="Confirm Password"
          name="confirmPassword"
          rules={[
            { required: true, message: "Please input confirm password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                } else {
                  return Promise.reject(
                    new Error("Confirm password doesn't equal with password")
                  );
                }
              },
            }),
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full"
            color="default"
            variant="solid"
          >
            Register
          </Button>
        </Form.Item>
      </Form>
      <p className="text-black text-center">
        You already have account?
        <Link to={"/login"} className="font-[600] text-black ml-0.5">
          Login
        </Link>
      </p>
    </div>
  );
}

export default RegisterForm;
