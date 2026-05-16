import { useState } from "react";
import "./App.css";

function App() {
  const initialUser = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      address: {
        street: "123 Main St",
        city: "New York",
        state: "NY",
        zip: "10001",
      },
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      address: {
        street: "456 Oak Ave",
        city: "Los Angeles",
        state: "CA",
        zip: "90001",
      },
    },
    {
      id: 3,
      name: "Alice Johnson",
      email: "alice.johnson@example.com",
      address: {
        street: "789 Pine Rd",
        city: "Chicago",
        state: "IL",
        zip: "60601",
      },
    },
  ];

  const [users, setUsers] = useState(initialUser);
  
  const newUser = {
    name: "",
    email: "",
    address: { street: "", city: "", state: "", zip: "" },
  };
  
  const [Form, setForm] = useState(newUser);

  const handelInput = (e) => {
    const { name, value } = e.target;
    if (
      name === "street" ||
      name === "city" ||
      name === "state" ||
      name === "zip"
    ) {
      setForm({ ...Form, address: { ...Form.address, [name]: value } });
    } else {
      setForm({ ...Form, [name]: value });
    }
  };

  const savetoTable = () => {
    
    if (!Form.name || !Form.email) {
      alert("Please enter at least a name and email!");
      return;
    }

    const id = users.length + 1;
    const user = { id, ...Form };
    setUsers([...users, user]);
    
    setForm(newUser);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
      
<div>
  <h1 className="text-3xl font-extrabold text-slate-900">User Management Dashboard</h1>
  <p className="text-sm text-slate-500 mt-1">Add new users and manage existing records dynamically.</p>
</div>

        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Add New User</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={Form.name}
                placeholder="John Doe"
                onChange={handelInput}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Email Address</label>
              <input
                type="text"
                name="email"
                value={Form.email}
                placeholder="john@example.com"
                onChange={handelInput}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Street</label>
              <input
                type="text"
                name="street"
                value={Form.address.street}
                placeholder="123 Main St"
                onChange={handelInput}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">City</label>
              <input
                type="text"
                name="city"
                value={Form.address.city}
                placeholder="New York"
                onChange={handelInput}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">State</label>
              <input
                type="text"
                name="state"
                value={Form.address.state}
                placeholder="NY"
                onChange={handelInput}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Zip Code</label>
              <input
                type="text"
                name="zip"
                value={Form.address.zip}
                placeholder="10001"
                onChange={handelInput}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          
          <div className="mt-6 flex justify-end">
            <button 
              onClick={savetoTable}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all cursor-pointer"
            >
              Save to Table
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-semibold text-slate-800">User Records ({users.length})</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600 border-collapse">
              <thead className="bg-slate-50 text-xs uppercase font-bold text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3.5">ID</th>
                  <th className="px-6 py-3.5">Name</th>
                  <th className="px-6 py-3.5">Email</th>
                  <th className="px-6 py-3.5">Street</th>
                  <th className="px-6 py-3.5">City</th>
                  <th className="px-6 py-3.5">State</th>
                  <th className="px-6 py-3.5">Zip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/70 odd:bg-white even:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-slate-400">{user.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{user.name}</td>
                    <td className="px-6 py-4 text-slate-600">{user.email}</td>
                    <td className="px-6 py-4 text-slate-600">{user.address.street || "—"}</td>
                    <td className="px-6 py-4 text-slate-600">{user.address.city || "—"}</td>
                    <td className="px-6 py-4 text-slate-600">{user.address.state || "—"}</td>
                    <td className="px-6 py-4 text-slate-600">{user.address.zip || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;