import "./App.css";
import { useState } from "react";

function App() {
  const [inputValue, setInputValue] = useState(""); // ინახავს input-ში შეყვანილ ტექსტს

  const [list, setList] = useState([
    // ინახავს ყველა task-ს მასივის სახით
    {
      text: "learn react",
      completed: true,
    },
    {
      text: "Prototyping To-Do List",
      completed: false,
    },
  ]);

  const [filter, setFilter] = useState("all"); // ინახავს რომელი ფილტრია არჩეული (all, active, completed)

  const [theme, setTheme] = useState(true); // ინახავს მიმდინარე თემას (true = light, false = dark)

  function update() {
    // ამატებს ახალ task-ს სიაში
    if (!inputValue.trim()) return;

    setList([
      // ცვლის list-ის მნიშვნელობას
      ...list,
      {
        text: inputValue,
        completed: false,
      },
    ]);

    setInputValue(""); // task-ის დამატების შემდეგ input ცარიელდება
  }

  function changeTheme() {
    // თუ input ცარიელია ან მხოლოდ space-ებია, ფუნქცია შეწყდება
    setTheme(!theme);
  }

  function target(event) {
    // იღებს input-ში შეყვანილ ტექსტს
    setInputValue(event.target.value);
  }

  const filteredList = list.filter((item) => {
    // ფილტრავს task-ებს არჩეული რეჟიმის მიხედვით
    if (filter === "active") return !item.completed; // აჩვენებს მხოლოდ შეუსრულებელ task-ებს
    if (filter === "completed") return item.completed; // აჩვენებს მხოლოდ შესრულებულ task-ებს
    return true; // აჩვენებს ყველა task-ს
  });
  const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  console.log(array.length);
  return (
    <div
      className="container"
      style={{
        backgroundColor: theme ? "white" : "rgba(54, 65, 83, 1)",
      }}
    >
      <div className="App">
        <img
          className="menu"
          src={theme ? "/menu 1.png" : "/menu 1 (1).png"}
          alt=""
        />

        <img className="line" src="/Line 3.png" alt="" />

        <button className="list">
          <img src="/list-todo 1.png" alt="" />
        </button>

        <img
          className="settings"
          src={theme ? "/Vector (1).png" : "/menu settings (1).png"}
          alt=""
        />
      </div>

      <h1 style={{ color: theme ? "black" : "white" }}>My Tasks</h1>

      <div className="middle">
        <input
          className="input"
          type="text"
          placeholder="Type your task here.."
          value={inputValue} // input-ის მნიშვნელობა მოდის state-დან
          onChange={target} // ყოველ აკრეფილ სიმბოლოზე იძახებს target ფუნქციას
          style={{
            backgroundColor: theme ? "white" : "rgba(54, 65, 83, 1)",
            color: theme ? "black" : "white",
          }}
        />

        <button
          onClick={update} // ღილაკზე დაჭერისას ამატებს ახალ task-ს
          className="button"
          style={{
            backgroundColor: theme ? "black" : "rgba(54, 65, 83, 1)",
          }}
        >
          +add
        </button>
      </div>

      <div className="middle2">
        <button onClick={() => setFilter("all")} className="all">
          All |
        </button>

        <button onClick={() => setFilter("active")} className="active">
          Active |
        </button>

        <button onClick={() => setFilter("completed")} className="completed">
          Completed |
        </button>

        <h3>{list.filter((item) => !item.completed).length} tasks left</h3>
      </div>

      {filteredList.map(
        (
          item,
          index, // თითოეული task-დან ქმნის JSX ელემენტს
        ) => (
          <button
            key={index} //React-ს ეხმარება თითოეული ელემენტის გარჩევაში
            className="learn"
            style={{
              backgroundColor: item.completed ? "white" : "",
            }}
          >
            <span
              className="learn-start"
              style={{
                textDecoration: item.completed ? "line-through" : "none",
              }}
            >
              <input
                type="checkbox"
                checked={item.completed} // თუ task შესრულებულია checkbox მონიშნულია
                onChange={() =>
                  setList(
                    // განაახლებს task-ების სიას
                    list.map((listItem, i) =>
                      i === index // ამოწმებს რომელ task-ზე დააჭირეს
                        ? {
                            ...listItem, // აკოპირებს ძველი task-ის მონაცემებს
                            completed: !listItem.completed, // ცვლის true-ს false-ზე და false-ს true-ზე
                          }
                        : listItem,
                    ),
                  )
                }
              />

              {item.text}
            </span>

            <span className="learn-end">
              <img src="/pencil 1.png" alt="" />

              <button
                onClick={
                  () =>
                    // ღილაკზე დაჭერისას წაშლის task-ს
                    setList(list.filter((_, i) => i !== index)) // ტოვებს ყველას გარდა იმ task-ისა, რომელზეც დააჭირეს
                }
              >
                <img src="/trash 1.png" alt="" />
              </button>
            </span>
          </button>
        ),
      )}

      {list.length === 0 && ( // თუ list ცარიელია, აჩვენებს Empty შეტყობინებას
        <div className="dude">
          <img src="/selfie 1.png" alt="" />

          <h2 style={{ color: theme ? "black" : "white" }}>
            Empty as my motivation on Monday 😅. Let’s start adding stuff!
          </h2>
        </div>
      )}

      <img
        onClick={changeTheme} //ცვლის light/dark theme-ს
        className="moon"
        src={theme ? "/moon1.png" : "/sun1.png"}
        alt=""
      />
    </div>
  );
}

export default App;
