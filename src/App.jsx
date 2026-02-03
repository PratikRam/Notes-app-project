import React, { useState } from "react";

const App = () => {
  const [Title, setTitle] = useState("");
  const [Detail, setDetail] = useState("");

  const [task, setTask] = useState([]);

  function submitHandler(e) {
    e.preventDefault();

    if (Title.trim() === "" || Detail.trim() === "") {
      return;
    }

    // const copyTask = [...task];
    // copyTask.push({ Title, Detail });
    // setTask(copyTask);

    setTask([...task, { Title, Detail }]);
    console.log(task);

    setTitle("");
    setDetail("");
  }

  return (
    <div className="bg-black text-white h-screen lg:flex">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="text-2xl lg:w-1/2 p-10 flex flex-col gap-5 item-start "
      >
        <h1 className="font-medium text-3xl">Add notes</h1>
        <input
          type="text"
          placeholder="Enter notes heading"
          className="border-2 px-5 py-2 outline-none font-medium rounded"
          value={Title}
          onChange={(e) => {
            setTitle(e.target.value);
            // console.log(Title);
          }}
        />

        <textarea
          placeholder="Write details"
          className="border-2 px-5 py-2 outline-none h-32 font-medium rounded"
          value={Detail}
          onChange={(e) => {
            setDetail(e.target.value);
          }}
        />

        <button className="active:bg-gray-600 rounded border-2 px-5 py-2 text-black bg-white font-weight: 600;">
          Add note
        </button>
      </form>

      <div className="m-10 lg:w-1/2 bg-gray-00 p-10">
        <h1 className="font-medium pb-5 text-3xl">Recent tasks</h1>
        <div className="flex gap-10 flex-wrap h-full overflow-auto">
          {task.map(function (e, idx) {
            return (
              <div
                key={idx}
                className="bg-white h-50 w-35 rounded-2xl text-black"
              >
                <h3 className="leading-tight text-xl font-bold p-5">
                  {e.Title}
                </h3>
                <p className="leading-tight text-xl font-bold p-5">
                  {e.Detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
