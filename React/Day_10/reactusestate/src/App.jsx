
import { useState } from 'react'

const App = () => {

  const [userdatas, setUserDatas] = useState({
    username: "",
    usermail: "",
    usercourse: ""
  });

  const [arr, setArr] = useState([]);

  const handleChange = (e) => {

    const copy = { ...userdatas, [e.target.name]: e.target.value };

    setUserDatas(copy);

  };

  const handleClick = (e) => {

    e.preventDefault();

    const obj = {
      id: Date.now(),
      username: userdatas.username,
      usermail: userdatas.usermail,
      usercourse: userdatas.usercourse
    };

    setArr((prev) => [...prev, obj]);

    alert("Successfully Task Added");

    setUserDatas({
      username: "",
      usermail: "",
      usercourse: ""
    });

  };

  return (
    <>
      <form>

        <input type="text" name="username" placeholder="Enter the Name" onChange={handleChange} value={userdatas.username} />

        <input type="email" name="usermail" placeholder="Enter the Email" onChange={handleChange} value={userdatas.usermail} />

        <input type="text" name="usercourse" placeholder="Enter the Course" onChange={handleChange} value={userdatas.usercourse} />

        <button onClick={handleClick}>Add Task</button>

      </form>

      {arr.length == 0
        ? <p>No datas Found</p>
        : arr.map((e) => (

          <div key={e.id}>
            <p>{e.username}</p>
            <p>{e.usermail}</p>
            <p>{e.usercourse}</p>
          </div>

        ))
      }

    </>
  );

};

export default App;
