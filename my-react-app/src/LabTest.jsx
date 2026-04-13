import React, { useState, useEffect } from "react";
import "./LabTest.css";
import AddLabTest from "./AddLabTest";

const LabTest = () => {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");


  useEffect(() => {
    fetch("http://localhost:8000/tests")
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.log(err));
  }, []);

  
  const AddData = async (newItem) => {
    try {
      const response = await fetch("http://localhost:8000/tests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newItem)
      });

      const saved = await response.json();

      if (editItem) {
        setData((prev) =>
          prev.map((item) =>
            item.id === editItem.id ? saved : item
          )
        );
      } else {
        setData((prev) => [...prev, saved]);
      }

    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  const goToAddPage = () => {
    setEditItem(null);
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setShowModal(true);
  };

  const filteredData = data.filter((item) =>
    item.testName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <div className="header">
        <h2>Lab Test</h2>
        <button className="add-btn" onClick={goToAddPage}>
          Add +
        </button>
      </div>

      <input
        type="text"
        placeholder="Search record..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Test Name</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.testName}</td>
              <td>{item.description}</td>
              <td>{item.status}</td>
              <td>
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button>Delete</button>
              </td>
               
            </tr>
          ))}
        </tbody>
      </table>
       

      {showModal && (
        <AddLabTest
          closeModal={() => {
            setShowModal(false);
            setEditItem(null);
          }}
          AddData={AddData}
          editItem={editItem}
        />
      )}
    </div>
  );
};

export default LabTest;