import React, { useEffect, useState } from "react";
import { getUserCards, deleteUserCard } from "../../Services/Services";
import Card from "./Card";

const AdminView: React.FC = () => {
  const [UserData, setUserData] = useState<any[]>([]);

  const fetchData = async () => {
    try {
      const response = await getUserCards();
      if (response?.data?.success) setUserData(response.data.result);
      else setUserData([]);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (enrollment: string) => {
    if (!window.confirm("Are you sure you want to delete this ID card?")) return;
    try {
      const response = await deleteUserCard(enrollment);
      if (response?.data?.success) {
        setUserData((prev) => prev.filter((item) => item.enrollment !== enrollment));
      } else {
        alert("Failed to delete ID card");
      }
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Error deleting ID card");
    }
  };

  return (
    <div className="container-fluid">
      <h2 className="text-center fw-bold my-3">Admin View Page</h2>
      <div className="row">
        {UserData.map((item, index) => (
          <div className="col-sm-4 mb-3" key={index}>
            <div className="position-relative">
              <Card item={item} />
              {/* Top-right delete button */}
              <button
                onClick={() => handleDelete(item.enrollment)}
                style={{
                  position: "absolute",
                  top: "5px",
                  right: "5px",
                  border: "none",
                  background: "red",
                  color: "#fff",
                  borderRadius: "50%",
                  width: "22px",
                  height: "22px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminView;
