import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUser, updateUser, deleteUser } from "../features/userSlice";

function UserCrud() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [editId, setEditId] = useState(null);
  const { users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleAddUser = () => {
  if (!name || !age || !city) {
    alert("Please fill all fields");
    return;
  }

  const userData = {
    name,
    age,
    city,
  };

  if (editId) {
    dispatch(
      updateUser({
        id: editId,
        ...userData,
      })
    );

    setEditId(null);
  } else {
    dispatch(addUser(userData));
  }
  setName("");
  setAge("");
  setCity("");
  };
  
  const handleEdit = (user) => {
  setName(user.name);
  setAge(user.age);
  setCity(user.city);
  setEditId(user.id);
  };
  
  const handleDelete = (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );
  if (confirmDelete) {
    dispatch(deleteUser(id));
   }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <h2 className="text-2xl font-bold text-blue-600">Loading...</h2>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <h2 className="text-2xl font-bold text-red-600">
          Error: {error}
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-xl p-8">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-black mb-8">
          User Management
        </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        <input type="number" placeholder="Enter Age" value={age} onChange={(e) => setAge(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        <input type="text" placeholder="Enter City" value={city} onChange={(e) => setCity(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
      </div>
      <div className="flex justify-center mb-8">
        <button
        onClick={handleAddUser}
        className={`px-8 py-3 rounded-lg text-white font-semibold transition ${
            editId ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-600 hover:bg-green-700"}`}>
                {editId ? "Update User" : "Add User"}
        </button>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 border-collapse">
            <thead className="bg-black text-white">
                <tr>
                <th className="border px-4 py-3">ID</th>
                <th className="border px-4 py-3">Name</th>
                <th className="border px-4 py-3">Age</th>
                <th className="border px-4 py-3">City</th>
                <th className="border px-4 py-3">Actions</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id} className="text-center hover:bg-gray-100">
                    <td className="border px-4 py-3">{user.id}</td>
                    <td className="border px-4 py-3">{user.name}</td>
                    <td className="border px-4 py-3">{user.age}</td>
                    <td className="border px-4 py-3">{user.city}</td>
                    <td className="border px-4 py-3">
                    <div className="flex justify-center gap-2">
                        <button
                        onClick={() => handleEdit(user)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg">
                            Edit
                        </button>
                        <button
                        onClick={() => handleDelete(user.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg">
                            Delete
                        </button>
                    </div>
                    </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
      </div>
    </div>
  );
}

export default UserCrud;