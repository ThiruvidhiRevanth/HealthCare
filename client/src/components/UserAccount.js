
// import React, { useState, useEffect } from 'react';
// import Web3 from 'web3';
// import PersonalDetailsContract from '../contracts/PersonalDetails.json';
// import "../UApp.css";

// const UserAccount = () => {
//   const [web3, setWeb3] = useState(null);
//   const [account, setAccount] = useState(null);
//   const [contract, setContract] = useState(null);
//   const [formData, setFormData] = useState({
   
//     age: '',
//     bloodPressure: '',
//     sex: '',
//     cp: '',
//     thalach: '',
//     oldpeak: '',
//     chol:'',
//     slp:'',
//     caa:'',
//     fbs:'',
//     thall:'',
//     name:'',
//     dob:'',
//     phone:'',
//     email:'',
//     hno:'',
//     street:'',
//     city:'',
//     postcode:'',
//     state:'',
//     country:''
//   });
//   const [predictions, setPredictions] = useState([]);
//   const [fetchMessage, setFetchMessage] = useState('');

//   useEffect(() => {
//     const init = async () => {
//       try {
//         const web3Instance = new Web3(Web3.givenProvider || 'http://127.0.0.1:7545');
//         setWeb3(web3Instance);

//         const accounts = await web3Instance.eth.getAccounts();
//         setAccount(accounts[0]);

//         const networkId = await web3Instance.eth.net.getId();
//         const deployedNetwork = PersonalDetailsContract.networks[networkId];
//         const contractInstance = new web3Instance.eth.Contract(
//           PersonalDetailsContract.abi,
//           deployedNetwork && deployedNetwork.address,
//         );
//         setContract(contractInstance);
//       } catch (error) {
//         console.error('Error loading web3 or contract:', error);
//       }
//     };
//     init();
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const saveRecord = async () => {
//     if (contract && account) {
//       try {
//         const recordExists = await contract.methods.recordExists().call({ from: account });
//         if (recordExists) {
//           alert("You have already saved your record. Only one record per account is allowed.");
//           return;
//         }
//         await contract.methods
//           .setRecord(
//             Number(formData.age),
//             Number(formData.bloodPressure),
//             Number(formData.sex),
//             Number(formData.cp),
//             Number(formData.thalach),
//             Number(formData.oldpeak),
//             Number(formData.caa),
//             Number(formData.name),
//             Number(formData.phone),
//             Number(formData.dob),
//             Number(formData.email),
//             Number(formData.hno),
//             Number(formData.street),
//             Number(formData.city),
//             Number(formData.postcode),
//             Number(formData.state),
//             Number(formData.country),
//             Number(formData.chol),
//             Number(formData.slp),
//             Number(formData.fbs),
//             Number(formData.thall),
//           )
//           .send({ from: account });
//         alert("Record saved successfully!");
//       } catch (error) {
        
//         alert("Failed to save the record.");
//       }
//     } else {
//       alert("Contract or account not found!");
//     }
//   };

//   const fetchRecord = async () => {
//     if (contract && account) {
//       try {
//         const record = await contract.methods.getRecord().call({ from: account });
//         setFormData({
//           age: record[0],
//           bloodPressure: record[1],
//           sex: record[2],
//           cp: record[3],
//           thalach: record[4],
//           oldpeak: record[5],
//           caa:record[6],
//           name:record[7],
//           phone:record[8],
//           dob:record[9],
//           email:record[10],
//           hno:record[11],
//           street:record[12],
//           city:record[13],
//           postcode:record[14],
//           state:record[15],
//           country:record[16],
//           chol:record[17],
//           slp:record[18],
//           fbs:record[19],
//           thall:record[20]

//         });
//         const message = `
//           Record fetched successfully!
//           Age: ${record[0]}
//           Blood Pressure: ${record[1]}
//           Sex: ${record[2]}
//           Chest Pain: ${record[3]}
//           Thalach: ${record[4]}
//           Oldpeak: ${record[5]}
//           caa:${record[6]}
//           name:${record[7]}
//           phone:${record[8]}
//           dob:${record[9]}
//           email:${record[10]}
//           hno:${record[11]}
//           street:${record[12]}
//           city:${record[13]}
//           postcode:${record[14]}
//           state:${record[15]}
//           country:${record[16]}
//           chol:${record[17]}
//           slp:${record[18]}
//           fbs:${record[19]}
//           thall:${record[20]}
          
//         `;
//         setFetchMessage(message);
//       } catch (error) {
//         alert("Error fetching the record");
//         setFetchMessage("No data available.");
//       }
//     } else {
//       setFetchMessage("Contract or account not found!");
//     }
//   };

//   const deleteRecord = async () => {
//     if (contract && account) {
//       try {
//         await contract.methods.deleteRecord().send({ from: account });
//         alert("Record deleted successfully!");
//         setFormData({
//           age: '',
//           bloodPressure: '',
//           sex: '',
//           cp: '',
//           thalach: '',
//           oldpeak: '',
//           chol:'',
//           slp:'',
//           caa:'',
//           fbs:'',
//           thall:'',
//           name:'',
//           dob:'',
//           phone:'',
//           email:'',
//           hno:'',
//           street:'',
//           city:'',
//           postcode:'',
//           state:'',
//           country:''
//         });
//       } catch (error) {
//         alert("Error deleting the record:")
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch('http://127.0.0.1:5000/predict', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           age: Number(formData.age),
//           sex: Number(formData.sex),
//           cp: Number(formData.cp),
//           trtbps: Number(formData.bloodPressure),
//           thalachh: Number(formData.thalach),
//           oldpeak: Number(formData.oldpeak),
          
//         }),
//       });
//       const result = await response.json();
//       if (response.ok) {
//         setPredictions(result);
//       } else {
//         throw new Error('Failed to fetch predictions');
//       }
//     } catch (error) {
//       console.error('Error during prediction:', error);
//       alert('An error occurred while making the prediction. Please try again.');
//     }
//   };

//   return (
//     <div >
      
     
//     <div >
//         <h2 style={{ marginLeft: '22%',justifyContent: 'center',marginTop :'3%'}}><b>Submit Health Details for Heart Attack Risk Prediction</b></h2>
 
//     <div
//     style={{
//           backgroundColor: '#f0f2f5',
//           marginLeft: '15%',
//           marginRight: '15%',
//           borderRadius: '10px',
//           marginTop :'1%',
//           float:'right',

//           minHeight: '640px',
//           maxHeight: '100vh',
//           overflowY:"auto", // Allow vertical scrolling
//          paddingRight:"50px", // Hide horizontal scrollbars
//           padding: '20px', // Add space to move text to the right
//         }}
//       >
        
      
    
      
//       <div>
//         <form onSubmit={handleSubmit} style={{paddingLeft:'50px'}}>
//         <h2><b>Personal  Details</b></h2>
//         <div className="form-column">
//   <label htmlFor="Full Name" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     Full Name<span>*</span>
  
//   <input style={{ fontWeight:'400'}}
//     type="decimal"
//     name="Full Name"
//     id="Full Name"
//     placeholder="Full Name"
//     required
//     onChange={handleInputChange}
    
//   />
//    </label> 
// </div>
//         <div className="form-column">
//   <label htmlFor="age" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     Age<span>*</span>
  
//   <input
//     type="decimal"
//     name="age"
//     id="age"
//     placeholder="Age"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   />
//   </label>
// </div>

// <div className="form-column">
//   <label htmlFor="sex" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     Gender<span>*</span>
//   <input
//     type="decimal"
//     name="sex"
//     id="sex"
//     placeholder="Male for 1 0r Female for 0"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div>
// <div className="form-column">
//   <label htmlFor="Date of Birth" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   Date of Birth<span>*</span>
//   <input
//     type="decimal"
//     name="Date of Birth"
//     id="Date of Birth"
//     placeholder="Date of Birth"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div>
// <div className="form-column">
//   <label htmlFor="Phone Number" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   Phone Number<span>*</span>
//   <input
//     type="decimal"
//     name="sex"
//     id="sex"
//     placeholder="Phone Number"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div>
// <div className="form-column">
//   <label htmlFor="Email" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   Email<span>*</span>
//   <input
//     type="decimal"
//     name="Email"
//     id="Email"
//     placeholder="Email"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div>
// <br />
// <br />
// <br />
// <br />
// <br />
// <br />
// <br />
// <br />
// <h2 style={{fontSize:16}}> <b> Address :</b></h2>
// <div className="form-column">
//   <label htmlFor="House No:" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   House No:<span>*</span>
//   <input
//     type="decimal"
//     name="House No:"
//     id="House No:"
//     placeholder="House No:"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div>
// <div className="form-column">
//   <label htmlFor="Street" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   Street<span>*</span>
//   <input
//     type="decimal"
//     name="Street"
//     id="Street"
//     placeholder="Street"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div><div className="form-column">
//   <label htmlFor="City" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   City<span>*</span>
//   <input
//     type="decimal"
//     name="City"
//     id="City"
//     placeholder="City"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div >
// <div className="form-column">
//   <label htmlFor="Postcode" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   Postcode<span>*</span>
//   <input
//     type="decimal"
//     name="Postcode"
//     id="Postcode"
//     placeholder="Postcode"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div>
// <div className="form-column">
//   <label htmlFor="State" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   State<span>*</span>
//   <input
//     type="decimal"
//     name="State"
//     id="State"
//     placeholder="State"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div>
// <div className="form-column">
//   <label htmlFor="Country" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//   Country<span>*</span>
//   <input
//     type="decimal"
//     name="Country"
//     id="Country"
//     placeholder="Country"
//     required
//     onChange={handleInputChange}
//     style={{fontWeight:'400' }}
//   />
//   </label>
// </div>


// <br /><br /><br /><br />
// <h2 style={{paddingTop:'20px'}}><b> Medical History</b></h2>
// <div className="form-column">
//   <label htmlFor="cp" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     Chest Pain type<span>*</span>

//   <input
//     type="decimal"
//     name="cp"
//     id="cp"
//     placeholder="Chest Pain type"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   /></label>
// </div>

// <div className="form-column">
//   <label htmlFor="bloodPressure" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     Blood Pressure<span>*</span>
  
//   <input
//     type="decimal"
//     name="bloodPressure"
//     id="bloodPressure"
//     placeholder="Blood Pressure"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400'}}
//   /></label>
// </div>

// <div className="form-column">
//   <label htmlFor="thalach" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     Thalach<span>*</span>
 
//   <input
//     type="decimal"
//     name="thalach"
//     id="thalach"
//     placeholder="Thalach"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   /></label>
// </div>

// <div className="form-column">
//   <label htmlFor="oldpeak" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     Oldpeak<span>*</span>
  
//   <input
//     type="decimal"
//     name="oldpeak"
//     id="oldpeak"
//     placeholder="Oldpeak"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   /></label>
// </div> 

// <div className="form-column">
//   <label htmlFor="chol" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     chol<span>*</span>
  
//   <input
//     type="decimal"
//     name="chol"
//     id="chol"
//     placeholder="chol"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   /></label>
// </div> 
// <div className="form-column">
//   <label htmlFor="caa" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     caa<span>*</span>
  
//   <input
//     type="decimal"
//     name="caa"
//     id="caa"
//     placeholder="caa"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   /></label>
// </div> 
// <div className="form-column">
//   <label htmlFor="slp" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     slp<span>*</span>
  
//   <input
//     type="decimal"
//     name="slp"
//     id="slp"
//     placeholder="slp"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   /></label>
// </div> 
// <div className="form-column">
//   <label htmlFor="fbs" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     fbs<span>*</span>
  
//   <input
//     type="decimal"
//     name="fbs"
//     id="fbs"
//     placeholder="fbs"
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   /></label>
// </div> 
// <div className="form-column">
//   <label htmlFor="thall " style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
//     thall <span>*</span>
  
//   <input
//     type="decimal"
//     name="thall "
//     id="thall "
//     placeholder="thall "
//     required
//     onChange={handleInputChange}
//     style={{ fontWeight:'400' }}
//   /></label>
// </div> 
// <button type="submit" style={{ marginRight: '50px', marginLeft: '100px',marginTop: '80px', marginBottom: '20px',}}>Submit</button>
//         </form>
//         <button type="button"  style= {{marginLeft: '200px',marginBottom: '50px',}}onClick={saveRecord}>Save to Blockchain</button>
//         <button type="button" onClick={fetchRecord}>Fetch from Blockchain</button>
//         <button type="button" onClick={deleteRecord}>Delete from Blockchain</button>
//         {fetchMessage && (
//           <div style={{ marginTop: '20px',marginBottom: '200px', padding: '10px', backgroundColor: 'white', borderRadius: '5px' }}>
//             <p style={{ color: 'black', fontSize: '16px', whiteSpace: 'pre-line' }}>{fetchMessage}</p>
//           </div>
//         )}
//       </div>
//       {predictions.length > 0 ? (
//         <div>
//           <h3>Heart Disease Predictions for the Next 5 Years:</h3>
//           <ul style={{ color: 'black', fontSize: '16px',backgroundColor: 'white', padding: '10px',marginBottom: '200px' }}>
//             {predictions.map((pred, index) => (
//               <li key={index}>
//                 {pred.year}: {pred.risk === 1 ? 'Heart disease' : 'No heart disease'}
//               </li>
//             ))}
//           </ul>
//         </div>
//       ) : (
//         <p>No predictions available yet.</p>
//       )}
      
//     <br />
//     <br />
//     <br />
//     <br />
//     <br />
//     <br />
//     <br />
//     <br />
//     <br />
//     </div>
//     </div>
//     </div>

    

//   );
// };

// export default UserAccount;



import React, { useState, useEffect } from 'react';
import Web3 from 'web3';
import PersonalDetailsContract from '../contracts/PersonalDetails.json';
import "../UApp.css";
const UserAccount = () => {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  

  const [formData, setFormData] = useState({
    age: '',
    bloodPressure: '',
    sex: '',
    cp: '',
    thalach: '',
    oldpeak: '',
    chol: '',
    slp: '',
    caa: '',
    fbs: '',
    thall: '',
    name: '',
    dob: '',
    phone: '',
    email: '',
    hno: '',
    street: '',
    city: '',
    postcode: '',
    state: '',
    country: ''
  });
    const [predictions, setPredictions] = useState([]);

  const [fetchMessage, setFetchMessage] = useState('');

  useEffect(() => {
    const init = async () => {
      try {
        const web3Instance = new Web3(Web3.givenProvider || 'http://127.0.0.1:7545');
        setWeb3(web3Instance);

        const accounts = await web3Instance.eth.getAccounts();
        setAccount(accounts[0]);

        const networkId = await web3Instance.eth.net.getId();
        const deployedNetwork = PersonalDetailsContract.networks[networkId];
        const contractInstance = new web3Instance.eth.Contract(
          PersonalDetailsContract.abi,
          deployedNetwork && deployedNetwork.address
        );
        setContract(contractInstance);
      } catch (error) {
        console.error('Error loading web3 or contract:', error);
      }
    };
    init();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const saveHealthRecord = async () => {
    if (contract && account) {
      try {
                const recordExists = await contract.methods.recordExists().call({ from: account });
                if (recordExists) {
                  alert("You have already saved your record. Only one record per account is allowed.");
                  return;
                }
                await contract.methods
          .setBasicHealthData(
            Number(formData.age),
            Number(formData.bloodPressure),
            Number(formData.sex),
            Number(formData.cp),
            Number(formData.thalach),
            Number(formData.oldpeak),
            Number(formData.caa),
            Number(formData.chol),
            Number(formData.slp),
            Number(formData.fbs),
            Number(formData.thall)
          )
          .send({ from: account });
        alert("Health data saved successfully!");
      } catch (error) {
        alert("Failed to save health data.");
      }
    } else {
      alert("Contract or account not found!");
    }
  };

  const savePersonalData = async () => {
    if (contract && account) {
      try {
                const recordExists = await contract.methods.recordExists().call({ from: account });
                if (recordExists) {
                  alert("You have already saved your record. Only one record per account is allowed.");
                  return;
                }
                await contract.methods
          .setPersonalData(
            formData.name,
            formData.phone,
            formData.dob,
            formData.email,
            formData.hno,
            formData.street,
            formData.city,
            formData.postcode,
            formData.state,
            formData.country
          )
          .send({ from: account });
        alert("Personal data saved successfully!");
      } catch (error) {
        alert("Failed to save personal data.");
      }
    } else {
      alert("Contract or account not found!");
    }
  };

  const fetchRecord = async () => {
    if (contract && account) {
      try {
        const record = await contract.methods.getRecord().call({ from: account });
        setFormData({
          age: record.age,
          bloodPressure: record.bloodPressure,
          sex: record.sex,
          cp: record.cp,
          thalach: record.thalach,
          oldpeak: record.oldpeak,
          caa: record.caa,
          chol: record.chol,
          slp: record.slp,
          fbs: record.fbs,
          thall: record.thall,
          name: record.name,
          dob: record.dob,
          phone: record.phone,
          email: record.email,
          hno: record.hno,
          street: record.street,
          city: record.city,
          postcode: record.postcode,
          state: record.state,
          country: record.country
        });

        setFetchMessage(`
          Record fetched successfully!
          Age: ${record.age}
          Blood Pressure: ${record.bloodPressure}
          Sex: ${record.sex}
          Chest Pain: ${record.cp}
          Thalach: ${record.thalach}
          Oldpeak: ${record.oldpeak}
          CAA: ${record.caa}
          Cholesterol: ${record.chol}
          SLP: ${record.slp}
          FBS: ${record.fbs}
          Thall: ${record.thall}
          Name: ${record.name}
          DOB: ${record.dob}
          Phone: ${record.phone}
          Email: ${record.email}
          Address: ${record.hno}, ${record.street}, ${record.city}, ${record.postcode}, ${record.state}, ${record.country}
        `);
      } catch (error) {
        alert("Error fetching the record");
        setFetchMessage("No data available.");
      }
    } else {
      setFetchMessage("Contract or account not found!");
    }
  };

  const deleteRecord = async () => {
    if (contract && account) {
      try {
        await contract.methods.deleteRecord().send({ from: account });
        alert("Record deleted successfully!");
        setFormData({
          age: '',
          bloodPressure: '',
          sex: '',
          cp: '',
          thalach: '',
          oldpeak: '',
          chol: '',
          slp: '',
          caa: '',
          fbs: '',
          thall: '',
          name: '',
          dob: '',
          phone: '',
          email: '',
          hno: '',
          street: '',
          city: '',
          postcode: '',
          state: '',
          country: ''
        });
      } catch (error) {
        alert("Error deleting the record.");
      }
    }
  };

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          age: Number(formData.age),
          sex: Number(formData.sex),
          cp: Number(formData.cp),
          trtbps: Number(formData.bloodPressure),
          thalachh: Number(formData.thalach),
          oldpeak: Number(formData.oldpeak),
          
        }),
      });
      const result = await response.json();
      if (response.ok) {
        setPredictions(result);
      } else {
        throw new Error('Failed to fetch predictions');
      }
    } catch (error) {
      console.error('Error during prediction:', error);
      alert('An error occurred while making the prediction. Please try again.');
    }
  };

  return (
    <div >
      
     
    <div >
        <h2 style={{ marginLeft: '22%',justifyContent: 'center',marginTop :'3%'}}><b>Submit Health Details for Heart Attack Risk Prediction</b></h2>
 
    <div
    style={{
          backgroundColor: '#f0f2f5',
          marginLeft: '15%',
          marginRight: '15%',
          borderRadius: '10px',
          marginTop :'1%',
          float:'right',

          minHeight: '640px',
          maxHeight: '100vh',
          overflowY:"auto", // Allow vertical scrolling
         paddingRight:"50px", // Hide horizontal scrollbars
          padding: '20px', // Add space to move text to the right
        }}
      >
        
      
    
      
      <div>
        <form onSubmit={handleSubmit} style={{paddingLeft:'50px'}}>
        <h2><b>Personal  Details</b></h2>
        <div className="form-column">
  <label htmlFor="name" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    Full Name<span>*</span>
  
  <input style={{ fontWeight:'400'}}
    type="decimal"
    name="name"
    id="name"
    placeholder="Full Name"
    required
    onChange={handleInputChange}
    
  />
   </label> 
</div>
        <div className="form-column">
  <label htmlFor="age" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    Age<span>*</span>
  
  <input
    type="decimal"
    name="age"
    id="age"
    placeholder="Age"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  />
  </label>
</div>

<div className="form-column">
  <label htmlFor="sex" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    Gender<span>*</span>
  <input
    type="decimal"
    name="sex"
    id="sex"
    placeholder="Male for 1 0r Female for 0"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div>
<div className="form-column">
  <label htmlFor="dob" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  Date of Birth<span>*</span>
  <input
    type="decimal"
    name="dob"
    id="dob"
    placeholder="Date of Birth"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div>
<div className="form-column">
  <label htmlFor="phone" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  Phone Number<span>*</span>
  <input
    type="decimal"
    name="phone"
    id="phone"
    placeholder="Phone Number"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div>
<div className="form-column">
  <label htmlFor="email" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  Email<span>*</span>
  <input
    type="decimal"
    name="email"
    id="email"
    placeholder="Email"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div>
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<br />
<h2 style={{fontSize:16}}> <b> Address :</b></h2>
<div className="form-column">
  <label htmlFor="hno" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  House No<span>*</span>
  <input
    type="decimal"
    name="hno"
    id="hno"
    placeholder="House No"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div>
<div className="form-column">
  <label htmlFor="street" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  Street<span>*</span>
  <input
    type="decimal"
    name="street"
    id="street"
    placeholder="Street"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div><div className="form-column">
  <label htmlFor="city" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  City<span>*</span>
  <input
    type="decimal"
    name="city"
    id="city"
    placeholder="city"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div >
<div className="form-column">
  <label htmlFor="postcode" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  Postcode<span>*</span>
  <input
    type="decimal"
    name="postcode"
    id="postcode"
    placeholder="Postcode"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div>
<div className="form-column">
  <label htmlFor="state" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  State<span>*</span>
  <input
    type="decimal"
    name="state"
    id="state"
    placeholder="State"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div>
<div className="form-column">
  <label htmlFor="country" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
  Country<span>*</span>
  <input
    type="decimal"
    name="country"
    id="country"
    placeholder="Country"
    required
    onChange={handleInputChange}
    style={{fontWeight:'400' }}
  />
  </label>
</div>


<br /><br /><br /><br />
<h2 style={{paddingTop:'20px'}}><b> Medical History</b></h2>
<div className="form-column">
  <label htmlFor="cp" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    Chest Pain type<span>*</span>

  <input
    type="decimal"
    name="cp"
    id="cp"
    placeholder="Chest Pain type"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  /></label>
</div>

<div className="form-column">
  <label htmlFor="bloodPressure" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    Blood Pressure<span>*</span>
  
  <input
    type="decimal"
    name="bloodPressure"
    id="bloodPressure"
    placeholder="Blood Pressure"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400'}}
  /></label>
</div>

<div className="form-column">
  <label htmlFor="thalach" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    Thalach<span>*</span>
 
  <input
    type="decimal"
    name="thalach"
    id="thalach"
    placeholder="Thalach"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  /></label>
</div>

<div className="form-column">
  <label htmlFor="oldpeak" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    Oldpeak<span>*</span>
  
  <input
    type="decimal"
    name="oldpeak"
    id="oldpeak"
    placeholder="Oldpeak"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  /></label>
</div> 

<div className="form-column">
  <label htmlFor="chol" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    chol<span>*</span>
  
  <input
    type="decimal"
    name="chol"
    id="chol"
    placeholder="chol"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  /></label>
</div> 
<div className="form-column">
  <label htmlFor="caa" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    caa<span>*</span>
  
  <input
    type="decimal"
    name="caa"
    id="caa"
    placeholder="caa"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  /></label>
</div> 
<div className="form-column">
  <label htmlFor="slp" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    slp<span>*</span>
  
  <input
    type="decimal"
    name="slp"
    id="slp"
    placeholder="slp"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  /></label>
</div> 
<div className="form-column">
  <label htmlFor="fbs" style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    fbs<span>*</span>
  
  <input
    type="decimal"
    name="fbs"
    id="fbs"
    placeholder="fbs"
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  /></label>
</div> 
<div className="form-column">
  <label htmlFor="thall " style={{ fontSize:14,fontWeight:'600',display: 'block', marginBottom: '5px' }}>
    thall <span>*</span>
  
  <input
    type="decimal"
    name="thall "
    id="thall "
    placeholder="thall "
    required
    onChange={handleInputChange}
    style={{ fontWeight:'400' }}
  /></label>
</div> 
<button type="submit" style={{ marginRight: '50px', marginLeft: '100px',marginTop: '80px', marginBottom: '20px',}}>Submit</button>
        </form>
        <button type="button"  style= {{marginLeft: '200px',marginBottom: '50px',}}  onClick={() => {
    saveHealthRecord();
    savePersonalData();
  }}
>Save to Blockchain</button>
        <button type="button" onClick={fetchRecord}>Fetch from Blockchain</button>
        <button type="button" onClick={deleteRecord}>Delete from Blockchain</button>
        {fetchMessage && (
          <div style={{ marginTop: '20px',marginBottom: '200px', padding: '10px', backgroundColor: 'white', borderRadius: '5px' }}>
            <p style={{ color: 'black', fontSize: '16px', whiteSpace: 'pre-line' }}>{fetchMessage}</p>
          </div>
        )}
      </div>
      {predictions.length > 0 ? (
        <div>
          <h3>Heart Disease Predictions for the Next 5 Years:</h3>
          <ul style={{ color: 'black', fontSize: '16px',backgroundColor: 'white', padding: '10px',marginBottom: '200px' }}>
            {predictions.map((pred, index) => (
              <li key={index}>
                {pred.year}: {pred.risk === 1 ? 'Heart disease' : 'No heart disease'}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>No predictions available yet.</p>
      )}
      
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    </div>
    </div>
    </div>

    

  );
};

export default UserAccount;