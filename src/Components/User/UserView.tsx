import React, { useEffect, useState } from "react";
import { getUserCards } from "../../Services/Services";
import Card from "../Admin/Card";  // admin card component use

const UserView: React.FC = () => {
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

  return (
    <div className="container-fluid">
      <h2 className="text-center fw-bold my-3">User View Page</h2>
      <div className="row justify-content-center">
        {UserData.map((item, index) => (
          <div className="col-sm-4 mb-3" key={index}>
            <Card item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserView;
