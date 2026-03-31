import { useState } from "react";

function SimpleForm() {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Name: ${name}`);
    };

    return (
        <div>
            <h2>Simple Form</h2>

            <form onSubmit={handleSubmit}>
                <label>Name: </label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default SimpleForm;