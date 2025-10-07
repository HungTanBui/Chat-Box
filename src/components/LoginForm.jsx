import { Button, Form, Input } from "antd";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { supabase } from "../config/supabase";

function LoginForm() {
  const navigate = useNavigate();
  const handleSubmit = async (value) => {
    console.log(value);
    try {
      const { data, error } = await supabase
        .from("users")
        .select("id, username")
        .eq("username", value.username)
        .eq("password", value.password)
        .single();
      if (error) {
        if (error.code == "PGRST116") {
          toast.error("Invalid username or password");
        }
      } else if (data) {
        console.log(data);
        toast.success("Login successfully");
        localStorage.setItem("id", data.id);
        localStorage.setItem("username", data.username);
        navigate("/");
      }
    } catch (error) {
      toast.error("Login failue " + error);
    }
  };

  return (
    <div className="w-[350px] bg-[white] rounded-2xl p-[20px]">
      <h3 className="text-[24px] font-bold mb-[15px] text-black">Login</h3>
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
        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full"
            color="default"
            variant="solid"
          >
            Login
          </Button>
        </Form.Item>
      </Form>
      <p className="text-black text-center">
        You don't have account?
        <Link to={"/register"} className="font-[600] text-black ml-0.5">
          Register
        </Link>
      </p>
    </div>
  );
}

export default LoginForm;
