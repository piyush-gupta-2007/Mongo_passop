import { useEffect, useState, useRef } from "react";
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);
  
  // New State: Explicitly handles visibility status to solve the image toggle bug safely
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);



// ... inside your component definition ...

const getPasswords = async () => {
    try {
      let req = await fetch("/");
        if (!req.ok) throw new Error(`HTTP error! Status: ${req.status}`);
        
        let passwords = await req.json();
        setPasswordArray(passwords);
    } catch (error) {
        console.error("Failed to fetch passwords from backend:", error);
    }
};

useEffect(() => {
    // 1. Inject the Lordicon core player library safely
    const scriptExists = document.querySelector('script[src="https://cdn.lordicon.com/lordicon.js"]');
    if (!scriptExists) {
        const script = document.createElement("script");
        script.src = "https://cdn.lordicon.com/lordicon.js";
        script.async = true;
        document.head.appendChild(script);
    }
    
    // 2. Initial data fetch
    getPasswords();
    
    // Explicit empty dependency array ensures this runs EXACTLY ONCE on mount
}, []); 

  const copyText = (text) => {
    toast.success('Copied to clipboard!', {
      position: "top-right",
      autoClose: 3000,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  const savePassword = async () => {
  if (!form.site || !form.username || !form.password) {
    toast.error("Please fill all fields");
    return;
  }

  // 1. Create the single new entry object
  const newPasswordEntry = { ...form, id: uuidv4() };

  try {
    // 2. Send ONLY the new password entry to the database
    let res = await fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json" // Fixed the 'p' spelling typo
      },
      body: JSON.stringify(newPasswordEntry) // Send the object, NOT the whole array
    });

    if (!res.ok) throw new Error("Server error while saving");
    const data = await res.json();

    if (data.success) {
      // 3. Update local state array with the saved document
      // We use data.result.insertedId if we want to sync MongoDB's native _id
      const updatedArray = [...passwordArray, { ...newPasswordEntry, _id: data.result.insertedId }];
      setPasswordArray(updatedArray);

      // 4. Reset your form states
      setform({ site: "", username: "", password: "" });
      setIsPasswordVisible(false); 
      toast.success("Password saved successfully!");
    } else {
      toast.error("Failed to save password on server");
    }

  } catch (error) {
    console.error("Save error:", error);
    toast.error("Network error: Could not connect to server");
  }
};



  const deletePassword = async(id) => {
    const updatedArray = passwordArray.filter(item => item.id !== id);
    setPasswordArray(updatedArray);
    let res = await fetch("/",{method:"DELETE",headers:{"Content-type":"aplication/json"},body:JSON.stringify(updatedArray)})
    // localStorage.setItem("passwords", JSON.stringify(updatedArray));
    toast.error("Password deleted!");
  };

  const editPassword = (id) => {
    const itemToEdit = passwordArray.find(i => i.id === id);
    if (itemToEdit) {
      setform(itemToEdit);
      const updatedArray = passwordArray.filter(item => item.id !== id);
      setPasswordArray(updatedArray);
    }
  };

  // Fixed: Toggle simple state variable boolean instead of evaluating fragile DOM source paths
  const showPassword = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

const formatUrl = (url) => {
  if (!url) return "#";
  return url.startsWith("http://") || url.startsWith("https://") 
    ? url 
    : `https://${url}`;
};

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
      
      {/* Background Graphic Layer - Swapped w-screen to w-full & overflow-x-hidden to fully eliminate horizontal shifting */}
      <div className="absolute top-0 left-0 z-[-2] min-h-screen w-full overflow-x-hidden bg-slate-50 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.22),rgba(255,255,255,0))]"></div>

      {/* Main Container - Responsive layout constraints prevent compression on small devices */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12 w-full box-border overflow-x-hidden">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center tracking-tight text-gray-900 drop-shadow-sm">
          <span className="text-green-600">&lt;</span>
          <span>Pass</span>
          <span className="text-green-600">OP/&gt;</span>
        </h1>
        <p className="text-green-800 text-center text-base sm:text-lg font-medium mt-2 mb-10">
          Your own Premium Password Vault
        </p>

        {/* Form Console Block Card Grid Container */}
        <div className="flex flex-col p-5 sm:p-8 gap-5 items-center bg-white border border-slate-200/80 rounded-2xl shadow-xl max-w-4xl mx-auto transition-all hover:shadow-2xl">
          <input
            value={form.site}
            className="rounded-xl border border-slate-300 w-full text-slate-800 p-4 py-3 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all placeholder-slate-400 font-medium text-sm sm:text-base"
            type="text"
            name="site"
            placeholder="Enter website URL"
            onChange={handleChange}
          />

          <div className="flex flex-col sm:flex-row w-full justify-between gap-5">
            <input
              value={form.username}
              className="rounded-xl border border-slate-300 w-full sm:w-[65%] text-slate-800 p-4 py-3 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all placeholder-slate-400 font-medium text-sm sm:text-base"
              name="username"
              type="text"
              placeholder="Enter Username"
              onChange={handleChange}
            />

            <div className="relative w-full sm:w-[32%] flex items-center">
              <input
                value={form.password}
                className="rounded-xl border border-slate-300 w-full text-slate-800 p-4 pr-12 py-3 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all placeholder-slate-400 font-medium text-sm sm:text-base"
                name="password"
                type={isPasswordVisible ? "text" : "password"}
                placeholder="Enter Password"
                onChange={handleChange}
              />

              <span className="absolute right-[14px] top-1/2 -translate-y-1/2 cursor-pointer flex items-center p-1 hover:scale-110 transition-transform" onClick={showPassword}>
                <img 
                  className="w-5 h-5 opacity-60 hover:opacity-100 transition-all" 
                  src={isPasswordVisible ? "/public/view-stroke-rounded.svg" : "/public/eye-off-stroke-rounded.svg"} 
                  alt="toggle view" 
                />
              </span>
            </div>
          </div>
          
          <button
            onClick={savePassword}
            className="text-slate-900 text-base sm:text-lg flex justify-center items-center bg-green-400 rounded-xl px-8 py-3 w-fit hover:bg-green-500 gap-3 font-bold transition-all shadow-md active:scale-95 border border-green-300"
          >

             <lord-icon src="https://cdn.lordicon.com/jgnvfzqg.json" trigger="hover" ></lord-icon>
            Save Password
          </button>
        </div>

        {/* Database Grid Content Section */}
        <div className="passwords mt-14 max-w-5xl mx-auto w-full">
          <h2 className="font-extrabold text-xl sm:text-2xl py-4 text-slate-800 tracking-tight">Your Secured Credentials</h2>
          {passwordArray.length === 0 && <div className="text-gray-400 italic text-center p-8 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200 text-sm sm:text-base">No passwords inside vault to display...</div>} 
          
          {passwordArray.length !== 0 && (
            /* Overflow configuration confines horizontal scrolling strictly within the table border box context */
            <div className="w-full overflow-x-auto rounded-xl shadow-xl border border-slate-200 bg-white">
              <table className="table-auto w-full min-w-[650px] border-collapse">
                <thead className="bg-slate-900 text-slate-200 font-bold uppercase tracking-wider text-xs">
                  <tr>
                    <th className="py-4 px-5 text-left">Website URL</th>
                    <th className="py-4 px-5 text-left">Username</th>
                    <th className="py-4 px-5 text-left">Password</th>
                    <th className="py-4 px-5 text-center">Actions</th>
                  </tr>
                </thead>
                
                <tbody className="divide-y divide-slate-100 text-sm">
                  {passwordArray.map((item) => {
                    return (
                      <tr key={item.id} className="bg-white hover:bg-slate-50/60 transition-colors group">
                        
                        {/* URL Segment */}
                        <td className="py-3.5 px-5 text-left font-medium text-green-700 max-w-[200px]">
                          <div className="flex items-center gap-2">
                            <a href={formatUrl(item.site)} target="_blank" rel="noreferrer" className="truncate hover:underline font-semibold block">{item.site}</a>
                            
          
                            <button className="cursor-pointer opacity-30 group-hover:opacity-100 active:scale-90 transition-all flex items-center shrink-0 ml-auto" onClick={() => copyText(item.site)}>

                              <lord-icon
                                  style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                            </button>
                          </div>
                        </td>
                        
                        {/* Username Segment */}
                        <td className="py-3.5 px-5 text-left font-medium text-slate-700 max-w-[180px]">
                          <div className="flex items-center gap-2">
                            <span className="truncate block">{item.username}</span>
                            <button className="cursor-pointer
                          opacity-30 group-hover:opacity-100 active:scale-90 transition-all flex items-center shrink-0 ml-auto" onClick={() => copyText(item.username)}>
                              <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                            </button>
                          </div>
                        </td>

                        {/* Masked Password Row Text Fields string mapping component descriptor block */}
                        <td className="py-3.5 px-5 text-left max-w-[150px]">
                          <div className="flex items-center gap-2">
                            <span className="truncate select-none font-bold text-slate-400 tracking-wider">{"*".repeat(item.password.length)}</span>
                            <button className="cursor-pointer opacity-30 group-hover:opacity-100 active:scale-90 transition-all flex items-center shrink-0 ml-auto" onClick={() => copyText(item.password)}>
                             <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                            </button>
                          </div>
                        </td>

                        {/* Controls */}
                        <td className="py-3.5 px-5 text-center whitespace-nowrap w-24">
                          <div className="flex items-center justify-center gap-3.5">
                            <button className="cursor-pointer text-slate-500 hover:text-blue-600 active:scale-90 transition-all" onClick={() => editPassword(item.id)}>
                              <lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{"width":"25px", "height":"25px"}}>
                                            </lord-icon>
                            </button>
                            <button className="cursor-pointer text-slate-500 hover:text-red-600 active:scale-90 transition-all" onClick={() => deletePassword(item.id)}>
                            <lord-icon
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{"width":"25px", "height":"25px"}}>
                                            </lord-icon>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;


//  "scripts": {
//     "dev": "vite",
//     "build": "vite build",
//     "lint": "eslint .",
//     "preview": "vite preview"
//   }