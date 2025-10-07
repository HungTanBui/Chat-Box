import { Col, Modal, Row } from "antd";
import React, { useEffect, useState } from "react";
import MessageBox from "../components/MessageBox";
import Input from "../components/input";
import Button from "../components/Button";
import PlusButton from "../components/PlusButton";
import { supabase } from "../config/supabase";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { MdDeleteForever } from "react-icons/md";

function ChatPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [roomValue, setRoomValue] = useState("");
  const [rooms, setRooms] = useState([]);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [chatValue, setChatValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [searchDebounce, setSearchDebounce] = useState("");
  const [filterRoom, setFilterRoom] = useState([]);

  const fetchRoom = async () => {
    const { data } = await supabase.from("rooms").select("*");
    setRooms(data);
    setFilterRoom(data);
    setCurrentRoom(data[0]);
  };

  const fetchMessage = async () => {
    const { data } = await supabase
      .from("messages")
      .select("id, content, created_at, user: users(id, username)")
      .eq("room_id", currentRoom?.id)
      .order("created_at", { ascending: true });
    setMessages(data);
  };

  useEffect(() => {
    fetchRoom();
  }, []);

  useEffect(() => {
    fetchMessage();

    const channel = supabase
      .channel("realtime-messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `room_id=eq.${currentRoom?.id}`,
        },
        async (payload) => {
          const { data: userData } = await supabase
            .from("users")
            .select("id,username")
            .eq("id", payload.new.user_id)
            .single();

          setMessages((prev) => [
            ...prev,
            { ...payload.new, user: userData || null },
          ]);
        }
      )
      .subscribe((status) => console.log("channel status: ", status));
    //clean up useEffect
    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentRoom]);

  useEffect(() => {
    const debounce = setTimeout(() => {
      setSearchDebounce(searchValue);
    }, 1000);
    console.log("search debounce: ", searchDebounce);

    return () => clearTimeout(debounce);
  }, [searchValue]);

  useEffect(() => {
    handleSearch();
  }, [searchDebounce]);

  const handleCreateRoom = async () => {
    try {
      const { error, data } = await supabase
        .from("rooms")
        .insert([{ name: roomValue }])
        .select();
      if (error) {
        toast.error("Cannot create");
      }
      if (data) {
        toast.success("Successfully");
        setRoomValue((preve) => [...preve, data]);
        fetchRoom();
      }
      setIsOpen(false);
      setRoomValue("");
    } catch (error) {
      toast.error("Cannot create" + error);
    }
  };

  const handleSendMessage = async () => {
    const value = chatValue.trim();
    if (!value) return;
    const { data } = await supabase.from("messages").insert([
      {
        room_id: currentRoom.id,
        user_id: localStorage.id,
        content: value,
      },
    ]);

    setChatValue("");
  };

  const handleSearch = async () => {
    const filterData = rooms.filter((room) =>
      room.name
        .toLowerCase()
        .trim()
        .includes(searchDebounce.trim().toLowerCase())
    );
    console.log("filter data: ", filterData);
    setFilterRoom(filterData);
  };

  const handleDelete = async (id) => {
    const {error, data} = await supabase.from("rooms").delete().eq("id", id).select();
    if(error){
      toast.error("Cannot delete");
    }
    if(data){
      toast.success("Delete successfully");
      fetchRoom();
    }
    
  };

  return (
    <section className="w-full min-h-screen bg-amber-400">
      <Row className="w-full h-full">
        <Col
          span={6}
          className="bg-[var(--secondary-color)] h-screen px-2 py-5 flex flex-col"
        >
          <div className="flex items-center justify-center gap-3 mb-10">
            <Input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeHolder="search..."
            />
            <PlusButton onClick={() => setIsOpen(true)} />
            <Modal
              open={isOpen}
              onCancel={() => setIsOpen(false)}
              footer={
                <>
                  <Button onClick={handleCreateRoom}>create</Button>
                </>
              }
            >
              <div className="mt-6">
                <Input
                  value={roomValue}
                  onChange={(e) => setRoomValue(e.target.value)}
                  placeholder="Name Room"
                />
              </div>
            </Modal>
          </div>

          <div className="flex-1">
            {/* Room chứa các phòng */}
            {filterRoom?.map((room) => (
              <div
                onClick={() => setCurrentRoom(room)}
                key={room.id}
                className={`mb-3 px-4 py-3 rounded-lg 
                cursor-pointer ${
                  room.id === currentRoom.id
                    ? "bg-[var(--primary-color)]"
                    : "bg-[var(--natural-color)]"
                } hover:bg-[#7fcec3] hover:scale-[1.02] text-black font-bold
                shadow-[0_4px_8px_rgba(255,255,255,0.05)] hover:shadow-[0_6px_12px_rgba(255,255,255,0.15)] transition-all 
                duration-300 ease-in-out`}
              >
                <div className="flex justify-between items-center">
                  {room.name}
                  <MdDeleteForever
                    size={30}
                    onClick={() => handleDelete(room.id)}
                    className="hover:text-red-600"
                  />
                </div>
              </div>
            ))}
          </div>
        </Col>

        <Col span={18} className="h-screen">
          <div className="w-full h-5/6 bg-[var(--natural-color)] p-5 overflow-y-auto">
            {messages?.map((message) => (
              <MessageBox
                key={message.id}
                message={message.content}
                name={message?.user?.username}
                time={dayjs(message.created_at).format(
                  "dddd, MMMM D, YYYY h:mm A"
                )}
                sentByCurrentUser={
                  message?.user?.id === localStorage.getItem("id")
                }
              />
            ))}
          </div>
          <div className="h-1/6 w-full flex justify-center items-center gap-2 px-3 bg-[var(--default-color)]">
            <Input
              value={chatValue}
              onChange={(e) => setChatValue(e.target.value)}
            />
            <Button onClick={handleSendMessage}>SEND</Button>
          </div>
        </Col>
      </Row>
    </section>
  );
}

export default ChatPage;
