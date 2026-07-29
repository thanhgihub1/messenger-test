import React from "react";
export default function MessengerButton(){
 const openMessenger=()=>window.open("https://m.me/61592293665775","_blank");
 return <button onClick={openMessenger}>💬 Gửi đơn qua Messenger</button>;
}
