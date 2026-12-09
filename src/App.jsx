import { useRef, useState } from "react";
import "./App.css";
import Profile from "./components/Profile";

function App() {
	const [count, setCount] = useState(1);
	const increaseCount = function () {
		setCount((num) => num + 1);
	};

	const decreaseCount = function () {
		setCount((num) => num - 1);
	};

	const [click, setClick] = useState("Fact");
	const updateClick = function () {
		setClick("Messi > Ronaldo");
	};

	const [name, setName] = useState("");
	const [message, setMessage] = useState("Enter your name!");

	const updateMessage = function () {
		setMessage(`Wazzup, ${message}`);
	};

	const inputRef = useRef(null);

	function focusInput() {
		inputRef.current.focus();
	}

	const alex = {
		userName: "Alex Johnson",
		occupation: "Frontend Developer",
		email: "alex.johnson@example.com",
		location: "San Francisco, CA",
		skills: "JavaScript, React, HTML",
	};

	return (
		<>
			<div id="center">
				<h2>Increase or Decrease</h2>
				<h3>{count}</h3>
				<button onClick={increaseCount}>Increase</button>
				<button onClick={decreaseCount}>Decrease</button>
			</div>

			{/* <div id="center">
				<h2>{click}</h2>
				<button onClick={updateClick}>Click to see fact</button>
			</div>

			<div id="center">
				<h2>{message}</h2>

				<input
					type="text"
					value={name}
					onChange={(e) => setName(e.target.value)}
					placeholder="Enter your name"
				/>

				<button onClick={updateMessage}>Enter</button>
			</div> */}

			{/* <div id="center">
				<input ref={inputRef} placeholder="Type something..." />

				<button onClick={focusInput}>Focus Input</button>
			</div> */}

			<Profile {...alex} />
		</>
	);
}

export default App;
