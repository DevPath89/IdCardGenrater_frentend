import React, { useEffect, useState } from "react";
import html2canvas from "html2canvas";

interface CardProps {
  item: {
    name: string;
    fname: string;
    mname: string;
    email: string;
    contact: string;
    college: string;
    enrollment: string;
    branch: string;
    dob: string;
    img?: string;
  };
}

// Generate initials from college name
const getCollegeInitials = (name: string) =>
  name.split(" ").map((word) => word[0].toUpperCase()).join("");

// Assign a color based on college name
const getCollegeColor = (name: string) => {
  const colors = ["#4a90e2", "#f39c12", "#27ae60", "#8e44ad"];
  const index = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  return colors[index];
};

// Convert image URL to Base64
const toBase64 = (url: string): Promise<string> =>
  fetch(url)
    .then((res) => res.blob())
    .then(
      (blob) =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        })
    );

const Card: React.FC<CardProps> = ({ item }) => {
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const collegeFooter = item?.college || "College Name";

  useEffect(() => {
    if (item.img) {
      const url = `http://localhost:8000/static/${item.img}`;
      toBase64(url)
        .then((data) => setBase64Image(data))
        .catch(() => setBase64Image(null));
    }
  }, [item.img]);

  const handleDownload = () => {
    const cardElement = document.getElementById(`card-${item.enrollment}`);
    if (cardElement) {
      html2canvas(cardElement, { useCORS: true, allowTaint: true }).then((canvas) => {
        const imgData = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = imgData;
        link.download = `${item.name}_IDCard.png`;
        link.click();
      });
    }
  };

  return (
    <div
      id={`card-${item.enrollment}`}
      className="card p-2 position-relative"
      style={{
        borderRadius: "10px",
        border: "2px solid #333",
        background: "linear-gradient(135deg, #ffffff 60%, #e0f7fa 100%)",
        boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
        maxWidth: "100%",
        width: "300px",
        margin: "10px auto",
        cursor: "pointer",
      }}
      onClick={handleDownload}
    >
      {/* Top Row */}
      <div
        className="d-flex align-items-center mb-2"
        style={{
          justifyContent: "space-between",
          backgroundColor: getCollegeColor(item.college),
          padding: "5px",
          borderRadius: "5px",
        }}
      >
        <div className="d-flex align-items-center">
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "10px",
              backgroundColor: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: getCollegeColor(item.college),
              fontWeight: "bold",
              fontSize: "20px",
            }}
          >
            {getCollegeInitials(item.college)}
          </div>
          <div className="ms-3">
            <h5 className="fw-bold mb-1" style={{ fontSize: "14px", color: "#fff" }}>
              {item.college}
            </h5>
            <div style={{ fontSize: "12px", fontWeight: "500", color: "#fff" }}>
              Contact: {item.contact}
            </div>
          </div>
        </div>
        <div style={{ fontSize: "12px", color: "#fff", minWidth: "80px", textAlign: "right" }}>
          Email: {item.email}
        </div>
      </div>

      {/* Middle Row */}
      <div className="d-flex flex-wrap mb-2 mt-1">
        <div style={{ flex: "0 0 100px", textAlign: "center" }}>
          <img
            src={base64Image || "https://via.placeholder.com/80x100?text=No+Image"}
            alt="Student"
            style={{
              width: "80px",
              height: "100px",
              objectFit: "cover",
              border: "1px solid #333",
            }}
          />
          <div style={{ fontSize: "12px", marginTop: "5px" }}>{item.dob}</div>
        </div>

        <div className="ms-3 flex-grow-1" style={{ minWidth: "150px" }}>
          <table style={{ width: "100%", fontSize: "12px" }}>
            <tbody>
              <tr>
                <td>Name:</td>
                <td>{item.name}</td>
              </tr>
              <tr>
                <td>Father's Name:</td>
                <td>{item.fname}</td>
              </tr>
              <tr>
                <td>Mother's Name:</td>
                <td>{item.mname}</td>
              </tr>
              <tr>
                <td>Branch:</td>
                <td>{item.branch}</td>
              </tr>
              <tr>
                <td>Enrollment:</td>
                <td>{item.enrollment}</td>
              </tr>
              <tr>
                <td>Principal:</td>
                <td>
                  <img src="/images/SIGN.jpg" height={30} alt="Sign" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div
        className="text-center fw-bold p-1 mb-1"
        style={{
          backgroundColor: getCollegeColor(item.college),
          color: "#fff",
          borderRadius: "5px",
          fontSize: "13px",
        }}
      >
        {collegeFooter}
      </div>
    </div>
  );
};

export default Card;
