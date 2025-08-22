import React, { useState } from "react";
import "./App.css";
import { v4 as uuid } from "uuid";

function App() {
  const [users, setUser] = useState([]);

  const [userInfo, setUserInfo] = useState({
    id: uuid(),
    name: "",
    age: "",
    email: "",
    phone: "",
  });
  
  const [buttonState, setButtonState] = useState("add");

  const handlechange = (e) => {
    const { name, value } = e.target;
    setUserInfo((currInfo) => {
      return {
        ...currInfo,
        [name]: value,
      };
    });
  };

  const addData = () => {
    setUser((currUser) => [...currUser, userInfo]);
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: "",
    });
  };

  // console.log(user)
  const deleteDate = (id) => {
    setUser((currUser) => {
      return currUser.filter((user) => {
        return user.id !== id;
      });
    });
  };

  const startEditing = (user) => {
    setUserInfo(user);
    setButtonState("edit");
  };

  const cancelState = () => {
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: "",
    });
    setButtonState("add");
  };

  const updateData = () => {
    setUser((currUser) => {
      return currUser.map((user) => {
        if (user.id === userInfo.id) {
          return userInfo;
        }
        return user;
      });
    });
    cancelState();
  };

  return (
    <div className="container">
      <div className="form">
        <input
          type="text"
          placeholder="Enter the name"
          value={userInfo.name}
          name="name"
          onChange={handlechange}
        />
        <br />
        <input
          type="number"
          placeholder="Enter the age"
          name="age"
          value={userInfo.age}
          onChange={handlechange}
        />
        <br />
        <input
          type="mail"
          placeholder="Enter the email"
          name="email"
          value={userInfo.email}
          onChange={handlechange}
        />
        <br />
        <input
          type="number"
          placeholder="Enter the phone"
          name="phone"
          value={userInfo.phone}
          onChange={handlechange}
        />
        <br />
      </div>
      {buttonState === "add" ? (
        <button onClick={addData}>Add</button>
      ) : (
        <div className="update">
          <button onClick={updateData}>Update</button>
          <button onClick={cancelState}>Cancel</button>
        </div>
      )}

      <div className="tabledata">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((data, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{data.name}</td>
                  <td>{data.age}</td>
                  <td>{data.email}</td>
                  <td>{data.phone}</td>
                  <td>
                    <button onClick={() => startEditing(data)}>edit</button>
                    <button onClick={() => deleteDate(data.id)}>delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
