import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/ContextAuth";

const FormRegisterData = () => {
  const { isAdd, setAdd, addMember, setMember, selectedType, setselectedType, editingMember, setEditingMember } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [nickName, setNickName] = useState("");
  const [price, setPrice] = useState("");
  const [address, setAddress] = useState("");

  const TypeofPrice = [
    { id: 1, type: "រៀល" },
    { id: 2, type: "ដុល្លា" },
  ];
  useEffect(() => {
    if (editingMember) {
      setName(editingMember.name);
      setNickName(editingMember.nickName);
      setPrice(editingMember.price);
      setselectedType(editingMember.selectedType);
      setAddress(editingMember.address);
    } else {
      setName("");
      setNickName("");
      setPrice("");
      setselectedType(null);
      setAddress("");
    }
  }, [editingMember, setselectedType]);

  const handleSubmit = () => {
    if (!name || !nickName || !price || !address || !selectedType) {
      alert("សូមបញ្ចូលព័ត៍មានអោយបានគ្រប់");
      return;
    }
    if (editingMember) {
      const updatedMembers = addMember.map((m) =>
        m.ID === editingMember.ID
          ? { ...m, name, nickName, price, selectedType, address }
          : m
      );
      setMember(updatedMembers);
      setEditingMember(null); 
    } else {
      const ID = addMember.length + 1; 
      const newMember = { ID, name, nickName, price, selectedType, address };
      setMember([...addMember, newMember]);
    }
    setAdd(false);
    setName("");
    setNickName("");
    setPrice("");
    setselectedType(null);
    setAddress("");
  };

  return (
    <div
      className="bg-FormData d-flex justify-content-center align-items-center"
      style={{ height: "100vh", width: "100vw" }}
    >
      <div
        className={`formData rounded-2 fontStyle p-3 bg-white position-relative ${
          isAdd ? "scaleOut" : ""
        }`}
        style={{ width: "450px" }}
      >
        <h4 className="titleFormData mt-3">
          {editingMember ? "កែប្រែព័ត៌មានភ្ញៀវកិត្តិយស" : "ចុះឈ្មោះភ្ញៀវកិត្តិយសថ្មី"}
        </h4>

        <input
          type="text"
          value={name}
          className="form-control bg-transparent fw-bold mt-4"
          onChange={(e) => setName(e.target.value)}
          placeholder="ឈ្មោះភ្ញៀវកិត្តិយស"
        />

        <input
          type="text"
          value={nickName}
          className="form-control bg-transparent fw-bold mt-4"
          onChange={(e) => setNickName(e.target.value)}
          placeholder="ឈ្មោះចំណាំ"
        />

        <div className="input-group mt-4">
          <input
            type="text"
            value={price}
            className="form-control bg-transparent fw-bold me-1"
            onChange={(e) => setPrice(e.target.value)}
            placeholder="ចំនួនទឹកប្រាក់"
          />
          {TypeofPrice.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`btn btn-outline-info text-black border fw-bolder ${
                selectedType === p.id ? "bg-info" : ""
              }`}
              style={{ fontSize: "12px" }}
              onClick={() => setselectedType(p.id)}
            >
              {p.type}
            </button>
          ))}
        </div>

        <textarea
          value={address}
          className="form-control bg-transparent fw-bold mt-4"
          rows={3}
          placeholder="អាស័យដ្ឋាន"
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="btnFormData text-end mt-3">
          <button
            className="btn rounded-3 me-3 bg-danger text-white fw-bold"
            style={{ fontSize: "15px" }}
            onClick={() => {
              setAdd(false);
              setEditingMember(null); 
            }}
          >
            បោះបង់
          </button>

          <button
            className="btn rounded-3 bg-success text-white fw-bold"
            style={{ fontSize: "15px" }}
            onClick={handleSubmit}
          >
            {editingMember ? "រក្សាទុក" : "ចុះឈ្មោះ"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormRegisterData;
