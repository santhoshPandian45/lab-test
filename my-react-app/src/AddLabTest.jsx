import { useState, useEffect } from "react";
import "./AddLabTest.css";
import "./LabTest";

function AddLabTest({ closeModal, AddData, editItem }) {

  const [formData, setFormData] = useState({
    testName: "",
    testCode: "",
    description: "",
    specimenType: "",
    container: "",
    volume: "",
    method: "",
    instrument: "",
    orderOfDraw: "",
    additive: "",
    instruction: "",
    price: "",
    referenceRange: "",
    maxValue: ""
  });

  const [sections, setSections] = useState([
    {
      category: "",
      subCategories: [],
      options: []
    }
  ]);
  const [Specimenlist, setSpecimenlist] = useState([]);
  const [Containerlist, setContainerlist] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res1 = await fetch("https://jsonplaceholder.typicode.com/users");
        const data1 = await res1.json();

        const res2 = await fetch("https://dummyjson.com/products");
        const data2 = await res2.json();

        console.log("Specimen:", data1);
        console.log("Container:", data2);


        setSpecimenlist(
          Array.isArray(data1) ? data1 :
            Array.isArray(data1.data) ? data1.data : []
        );

        setContainerlist(
          Array.isArray(data2) ? data2 :
            Array.isArray(data2.data) ? data2.data : []
        );

      } catch (err) {
        console.error("API ERROR:", err);

      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (editItem) {
      setFormData(editItem);
      setSections(editItem.sections || [
        { category: "", subCategories: [], options: [] }
      ]);
    }
  }, [editItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newData = {
      ...formData,
      sections: sections,
      status: "Active"
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/tests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newData)
      });

      const data = await res.json();
      console.log("Saved:", data);

      alert("Added Successfully ");
      closeModal();

    } catch (error) {
      console.error("Error:", error);
      alert("Error saving data ");
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCategoryChange = (index, value) => {
    const updated = [...sections];
    updated[index].category = value;
    setSections(updated);
  };

  const addSection = () => {
    setSections([
      ...sections,
      { category: "", subCategories: [], options: [] }
    ]);
  };

  const removeSection = (index) => {
    if (sections.length === 1) return;
    const updated = sections.filter((_, i) => i !== index);
    setSections(updated);
  };

  const addSubCategory = (index) => {
    const updated = [...sections];
    updated[index].subCategories.push("");
    setSections(updated);
  };

  const handleSubChange = (secIndex, subIndex, value) => {
    const updated = [...sections];
    updated[secIndex].subCategories[subIndex] = value;
    setSections(updated);
  };

  const removeSub = (secIndex, subIndex) => {
    const updated = [...sections];
    updated[secIndex].subCategories.splice(subIndex, 1);
    setSections(updated);
  };

  const addOption = (index) => {
    const updated = [...sections];
    updated[index].options.push("");
    setSections(updated);
  };

  const handleOptionChange = (secIndex, optIndex, value) => {
    const updated = [...sections];
    updated[secIndex].options[optIndex] = value;
    setSections(updated);
  };

  const removeOption = (secIndex, optIndex) => {
    const updated = [...sections];
    updated[secIndex].options.splice(optIndex, 1);
    setSections(updated);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <div className="modal-header">
          <h2>Add Lab Test</h2>
          <span className="close" onClick={closeModal}>x</span>
        </div>

        <div className="modal-body">

          <label>Test Name:</label>
          <input
            type="text"
            name="testName"
            value={formData.testName}
            placeholder="e.g. Complete Blood Count"
            onChange={handleChange}
          />

          <label>Test Code:</label>
          <input
            type="text"
            name="testCode"
            value={formData.testCode}
            placeholder="e.g. Test Code"
            onChange={handleChange}
          />


          {sections.map((section, secIndex) => (
            <div key={secIndex} className="sub-category-section">

              {secIndex === 0 && <label>Category</label>}

              <div className="row">
                <input
                  type="text"
                  value={section.category}
                  placeholder="Enter Category"
                  onChange={(e) =>
                    handleCategoryChange(secIndex, e.target.value)
                  }
                />

                <button
                  type="button"
                  className="blue"
                  onClick={() => addSubCategory(secIndex)}
                >
                  + Sub Category
                </button>

                <button
                  type="button"
                  className="gray"
                  onClick={() => addOption(secIndex)}
                >
                  + Option
                </button>

                <button
                  type="button"
                  className="red"
                  onClick={() => removeSection(secIndex)}
                >
                  x
                </button>
              </div>

              {section.subCategories.map((item, subIndex) => (
                <div key={subIndex} className="row">
                  <input
                    type="text"
                    value={item}
                    placeholder="Enter Sub Category"
                    onChange={(e) =>
                      handleSubChange(secIndex, subIndex, e.target.value)
                    }
                  />
                  <button
                    type="button"
                    className="red"
                    onClick={() => removeSub(secIndex, subIndex)}
                  >
                    x
                  </button>
                </div>
              ))}

              {section.options.map((item, optIndex) => (
                <div key={optIndex} className="option-row">
                  <input
                    type="text"
                    value={item}
                    placeholder="Enter Option"
                    onChange={(e) =>
                      handleOptionChange(secIndex, optIndex, e.target.value)
                    }
                  />
                  <button
                    type="button"
                    className="red"
                    onClick={() =>
                      removeOption(secIndex, optIndex)
                    }
                  >
                    x
                  </button>
                </div>
              ))}

            </div>
          ))}

          <button className="green" type="button" onClick={addSection}>
            Add Sub Test
          </button>


          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          ></textarea>


          <div className="row">
            <div>
              <label>Specimen Type</label>
              <select
                name="specimenType"
                value={formData.specimenType}
                onChange={handleChange}>

                <option value="">select </option>
                {Specimenlist.map((item, index) => (
                  <option key={index} value={item.name/* ||item.label */}>
                    {item.name/* ||item.label */}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>Container:</label>
              <select

                name="container"
                value={formData.container}
                onChange={handleChange} >

                <option value="">select </option>
                {Containerlist.map((item, index) => (
                  <option key={index} value={item.name/* ||item.label */}>
                    {item.name/* ||item.lebel */}
                  </option>
                ))}

              </select>
            </div>
          </div>

          <div className="row">
            <div>
              <label>Volume (ml):</label>
              <input type="number"
                name="volume"
                value={formData.volume}
                onChange={handleChange} />
            </div>
            <div>
              <label>Method:</label>
              <input type="text"
                name="method"
                value={formData.method}
                onChange={handleChange} />
            </div>
            <div>
              <label>Instrument:</label>
              <input type="text" name="instrument"
                value={formData.instrument}
                onChange={handleChange} />
            </div>
          </div>

          <div className="row">
            <div>
              <label>Order of Draw:</label>
              <input type="text" name="orderOfDraw"
                value={formData.orderOfDraw}
                onChange={handleChange} />
            </div>
            <div>
              <label>Additive:</label>
              <input type="text"
                name="additive"
                value={formData.additive}
                onChange={handleChange} />
            </div>
            <div>
              <label>Instruction:</label>
              <input type="text"
                name="instruction"
                value={formData.instruction}
                onChange={handleChange} />
            </div>
          </div>

          <div className="row">
            <div>
              <label>Price:</label>
              <input type="number"
                name="price"
                value={formData.price}
                onChange={handleChange} />
            </div>
            <div>
              <label>Reference Range:</label>
              <input type="text"
                name="referenceRange"
                value={formData.referenceRange}
                onChange={handleChange} />
            </div>
            <div>
              <label>Maximum Value:</label>
              <input type="number"
                name="maxValue"
                value={formData.maxValue}
                onChange={handleChange} />
            </div>
          </div>

        </div>

        <div className="modal-footer">
          <button className="close-btn" onClick={closeModal}>Close</button>
          <button className="submit-btn" onClick={handleSubmit}>
            Add Lab Test
          </button>
        </div>

      </div>
    </div>
  );
}

export default AddLabTest;