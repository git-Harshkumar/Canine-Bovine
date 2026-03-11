import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const [pets, setPets] = useState([]);
    const [name, setName] = useState("");
    const [breed, setBreed] = useState("");
    const [age, setAge] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }
        fetchPets();
    }, []);

    const fetchPets = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:5000/api/pets", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPets(res.data);
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) navigate("/login");
        }
    };

    const handleAddPet = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:5000/api/pets",
                { name, breed, age },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setName("");
            setBreed("");
            setAge("");
            fetchPets();
        } catch (err) {
            setError("Failed to add pet");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <section className="dashboard-section">
            <div className="dashboard-header">
                <h1>My Pets</h1>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>

            <div className="dashboard-content">
                <div className="add-pet-card">
                    <h3>Add New Pet</h3>
                    <form onSubmit={handleAddPet}>
                        <input type="text" placeholder="Pet Name" value={name} onChange={(e) => setName(e.target.value)} required />
                        <input type="text" placeholder="Breed" value={breed} onChange={(e) => setBreed(e.target.value)} required />
                        <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} required />
                        <button type="submit">Add Pet</button>
                    </form>
                    {error && <p className="error">{error}</p>}
                </div>

                <div className="pets-list">
                    {pets.length === 0 ? (
                        <p className="no-pets">No pets added yet. Start by adding one!</p>
                    ) : (
                        pets.map(pet => (
                            <div key={pet._id} className="pet-card">
                                <h4>{pet.name}</h4>
                                <p><strong>Breed:</strong> {pet.breed}</p>
                                <p><strong>Age:</strong> {pet.age} years</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
            <button onClick={() => navigate("/")} className="back-home-btn">← Back to Site</button>
        </section>
    );
};

export default Dashboard;
