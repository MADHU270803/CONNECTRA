import axios from 'axios';
import { useState, useEffect } from 'react';

export default function ContactList({ setContacts, contacts }) {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);

      const query = `?status=${filter}&search=${search}`;

      const fetchPromise = axios
        .get(`https://connectra-1.onrender.com/contacts${query}`)
        .then((res) => setContacts(res.data))
        .catch((err) => console.log(err));

      const delay = new Promise((resolve) =>
        setTimeout(resolve, 1000)
      );

      await Promise.all([fetchPromise, delay]);
      setLoading(false);
    };

    fetchContacts();
  }, [filter, search, setContacts]);

  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(`https://connectra-1.onrender.com/contacts/${id}`, { status });
      setContacts((prev) =>
        prev.map((c) =>
          c._id === id ? { ...c, status } : c
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete?")) {
      try {
                await axios.delete(`https://connectra-1.onrender.com/contacts/${id}`);
        setContacts((prev) =>
          prev.filter((c) => c._id !== id)
        );
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <>
      <div className="flex gap-10">
        <select
          className="p-2 rounded bg-[#00277a] text-white cursor-pointer outline-0"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Interested">Interested</option>
          <option value="Follow-up">Follow-up</option>
          <option value="Closed">Closed</option>
        </select>

        <input
          type="text"
          placeholder="Search by name or company"
          className="p-3 rounded w-full bg-[#eff4ff] outline-0"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="w-full h-[415px] flex flex-col items-center justify-center rounded-[5px] p-[20px] mt-10 gap-4">
          <img src="/loading.gif" alt="" width={60} height={60} />
          <p className="text-[#00277a] text-2xl font-semibold">
            Loading...
          </p>
        </div>
      ) : (
        <>
          {contacts.length === 0 && (
            <div className="w-full h-[415px] flex flex-col items-center justify-center rounded-[5px] p-[20px] mt-10 gap-4 bg-[#eff4ff]">
              <img src="/no-contacts.png" alt="" width={200} height={200} className="mix-blend-multiply" />
              <p className="text-[#00277a] text-2xl font-semibold">
                No Contacts Found
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mt-10">
            {contacts.map((c) => (
              <div key={c._id}>
                <div className="bg-[#eff4ff] shadow-md rounded p-4 flex flex-col justify-between hover:shadow-lg transition">
                  <div>
                    <div className="text-gray-500 text-sm flex gap-2 mb-5 justify-between items-center">
                      <h3 className="font-bold text-2xl text-[#00277a]">
                        {c.name}
                      </h3>
                      <p className="text-[#00277a] p-2 px-4 rounded bg-[#d3e6ff] font-medium">
                        {c.company}
                      </p>
                    </div>

                    <div className="text-[16px] flex gap-2 my-3 justify-between border-2 border-[#00277a21] px-3 rounded">
                      <p>📧 {c.email}</p>
                      <p>📞 {c.phone}</p>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <select
                        value={c.status}
                        className="p-1 rounded cursor-pointer outline-0 shadow"
                        onChange={(e) =>
                          handleStatusChange(c._id, e.target.value)
                        }
                      >
                        <option value="Interested">Interested</option>
                        <option value="Follow-up">Follow-up</option>
                        <option value="Closed">Closed</option>
                      </select>

                      <button
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer"
                        onClick={() => handleDelete(c._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
