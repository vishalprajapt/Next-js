import React from 'react'
import { useRouter } from 'next/router'

function Qrcode() {


  const aadhaarData = [
  {
    id: "1",
    name: "Vishal Kumar",
    dob: "12-08-1998",
    gender: "Male",
    aadhaarNo: "1234 5678 9012",
    address: "New Delhi, India",
  },
  {
    id: "2",
    name: "Rahul Sharma",
    dob: "05-03-1996",
    gender: "Male",
    aadhaarNo: "2345 6789 0123",
    address: "Jaipur, Rajasthan",
  },
];
    const router=useRouter()

  const {Qrcode}=router.query;
      if (!router.isReady) return;


  const user=aadhaarData.find((item)=>item.id==Qrcode)

   if(!user) return <h2>user not found</h2>
   return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.header}>Government of India</h3>

        <div style={styles.body}>
          <div>
            <p><b>Name:</b> {user.name}</p>
            <p><b>DOB:</b> {user.dob}</p>
            <p><b>Gender:</b> {user.gender}</p>
          </div>

          <div style={styles.photo}>
            PHOTO
          </div>
        </div>

        <p style={styles.aadhaar}>{user.aadhaarNo}</p>
        <p style={styles.address}><b>Address:</b> {user.address}</p>
      </div>
    </div>
  );
}

export default Qrcode;

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f4f4",
  },
  card: {
    width: "380px",
    background: "#fff",
    padding: "16px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  header: {
    textAlign: "center",
    color: "#ff6600",
    marginBottom: "10px",
  },
  body: {
    display: "flex",
    justifyContent: "space-between",
  },
  photo: {
    width: "80px",
    height: "90px",
    border: "1px solid #000",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
  },
  aadhaar: {
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "bold",
    letterSpacing: "2px",
    margin: "10px 0",
  },
  address: {
    fontSize: "13px",
  },
};

