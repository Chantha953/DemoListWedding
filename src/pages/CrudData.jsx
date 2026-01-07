import { IoSearch } from "react-icons/io5";
import { FiPlusCircle } from "react-icons/fi";
import { FaRegCircleDown } from "react-icons/fa6";
import React, { useContext, useRef, useState } from "react";
import { AuthContext } from "../context/ContextAuth";
import FormRegisterData from "../components/FormData";
import SnowFallBackground from "../components/SnowFallBackground";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Swal from "sweetalert2";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
const khmerToEnglishNumber = (value) => {
  const khmerDigits = {
    "០": "0",
    "១": "1",
    "២": "2",
    "៣": "3",
    "៤": "4",
    "៥": "5",
    "៦": "6",
    "៧": "7",
    "៨": "8",
    "៩": "9",
  };
  return String(value)
    .split("")
    .map((char) => khmerDigits[char] ?? char)
    .join("");
};

const CrudData = () => {
  const {
    isAdd,
    setAdd,
    addMember,
    setMember,
    selectedType,
    setEditingMember,
  } = useContext(AuthContext);
  const [searchText, setSearchText] = useState(""); 
  const tableRef = useRef(null);
  const handleUpdate = (member) => {
    setEditingMember(member);
    setAdd(true);
  };
  const handleRemoveMember = (id) => {
    const memberToDelete = addMember.find((member) => member.ID === id);
    if (!memberToDelete) return;
    Swal.fire({
      title: `តើអ្នកចង់លុបឈ្មោះ​​ ${memberToDelete.name} មែនទេ?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "បោះបង់",
      confirmButtonText: "បាទ/ចាស",
    }).then((result) => {
      if (result.isConfirmed) {
        const newMember = addMember.filter((member) => member.ID !== id);
        Swal.fire({
          title: "លោកអ្នកបានលុបដោយជោគជ័យ",
          icon: "success",
        });
        setMember(newMember);
      }
    });
  };
  const totalKHR = addMember
    .filter((item) => item.selectedType === 1)
    .reduce((sum, item) => {
      const cleaned = khmerToEnglishNumber(item.price).replace(/,/g, "");
      return sum + Number(cleaned || 0);
    }, 0);

  const totalUSD = addMember
    .filter((item) => item.selectedType !== 1)
    .reduce((sum, item) => {
      const cleaned = khmerToEnglishNumber(item.price).replace(/,/g, "");
      return sum + Number(cleaned || 0);
    }, 0);
  const filteredMembers = addMember.filter((member) =>
    member.name.toLowerCase().includes(searchText.toLowerCase())
  );
  const handleDownloadPDF = () => {
  const input = tableRef.current;
  html2canvas(input).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4"); 

    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("List.pdf"); // download file
  });
};
  return (
    <React.Fragment>
      <div className="position-absolute top-0">
        {isAdd && (
          <>
            <SnowFallBackground />
            <FormRegisterData />
          </>
        )}
      </div>
      <div className="container">
        <h1 className="text-center title my-4">បញ្ជីចំណងដៃអាពាហ៍ពិពាហ៍</h1>
        <div className="d-flex justify-content-between align-items-center fontStyle">
          <div className="btnControlData d-flex justify-content-between align-items-center col-12 col-md-5">
            <div>
              <button
                className="btn fw-bold bg-success text-white"
                onClick={() => setAdd(true)}
              >
                <FiPlusCircle className="me-1" style={{ fontSize: "16px" }} />
                <span>ចុះឈ្មោះភ្ញៀវកិត្តិយសថ្មី</span>
              </button>
            </div>
            <button className="btn bg-danger text-white fw-bold" onClick={handleDownloadPDF}>
              <FaRegCircleDown className="me-1" style={{ fontSize: "16px" }} />
              ទាញយក PDF
            </button>
            <button className="btn bg-primary text-white fw-bold">
              <FaRegCircleDown className="me-1" style={{ fontSize: "16px" }} />
              ទាញយក Excel
            </button>
          </div>

          <div className="searchInfo d-flex justify-content-center align-items-center col-12 col-md-5">
            <input
              type="text"
              className="form-control fw-bold"
              placeholder="ស្វែងរកឈ្មោះភ្ញៀវកិត្តិយស ..."
              style={{ fontSize: "14px" }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button
              className="btn d-flex justify-content-center align-items-center ms-2 border fw-bold bg-success text-white"
              style={{ fontSize: "13px", padding: "7px" }}
            >
              <IoSearch className="me-1" style={{ fontSize: "16px" }} />
              <span>ស្វែងរក</span>
            </button>
          </div>
        </div>
        <div className="storeInformation mt-4 fontStyle">
          <table ref={tableRef} className="table table-bordered text-center table-hover">
            <thead className="bg-primary">
              <tr>
                <th scope="col">លេខសម្គាល់</th>
                <th scope="col">ឈ្មោះភ្ញៀវកិត្តិយស</th>
                <th scope="col">ឈ្មោះចំណាំ</th>
                <th scope="col">ចំនួនទឹកប្រាក់</th>
                <th scope="col">អាស័យដ្ឋាន</th>
                <th scope="col">ផ្សេងៗ</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map(
                ({ ID, name, nickName, price, selectedType, address }) => (
                  <tr key={ID} className="py-2 fw-bold">
                    <td style={{ paddingTop: "12px" }}>{ID}</td>
                    <td style={{ paddingTop: "12px" }}>{name}</td>
                    <td style={{ paddingTop: "12px" }}>{nickName}</td>
                    <td style={{ paddingTop: "12px" }}>
                      {khmerToEnglishNumber(price)}{" "}
                      {selectedType === 1 ? "រៀល" : "$"}
                    </td>
                    <td style={{ paddingTop: "12px" }}>{address}</td>
                    <td className="d-flex justify-content-center align-items-center">
                      <div
                        className="d-flex justify-content-center align-items-center py-1 px-3 me-2 rounded bg-success text-white btn"
                        onClick={() =>
                          handleUpdate({
                            ID,
                            name,
                            nickName,
                            price,
                            selectedType,
                            address,
                          })
                        }
                      >
                        <FaRegEdit className="fs-5 mb-1" />
                        <span className="ms-1">កែ</span>
                      </div>
                      <div
                        className="d-flex justify-content-center align-items-center py-1 px-3 bg-danger text-white rounded btn"
                        onClick={() => handleRemoveMember(ID)}
                      >
                        <MdDelete className="fs-5" />
                        <span>លុប</span>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
            <tfoot>
              <tr className="fw-bold bg-light">
                <td colSpan={2}>សរុប</td>
                <td colSpan={2}>
                  ចំនួនទឹកប្រាក់រៀល​ = {totalKHR.toLocaleString()} រៀល
                </td>
                <td colSpan={2}>
                  ចំនួនទឹកប្រាក់ដុល្លា = {totalUSD.toLocaleString()} $
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </React.Fragment>
  );
};

export default CrudData;
