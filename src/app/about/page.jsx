import { useState } from "react";
function EmployeeForm(){
    const [employees, setEmployees] = useState([]);
}
<div>Assignment</div>

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [position, setPosition] = useState("");

const handleSubmit = (e) => {
    e.preventDefault();


const newEmployee = {name, email, position};

setEmployees([...employees, newEmployee]);
setName("");
setEmail("");
setPosition("");
};

return (
    <form onSubmit={handleSubmit}>
        <input 
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        />
        <br />

        <input 
        type="text"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)} 
        />
        <br />

        <input 
        type="text"
        placeholder="Enter your position"
        value={position}
        onChange={(e) => setPosition(e.target.value)} 
        />
        <input type="submit" />
    </form>

    
)