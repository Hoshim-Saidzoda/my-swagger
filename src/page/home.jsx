import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "https://to-dos-api.softclub.tj";

const Home = () => {
  const [data, setData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState(null);
  const [currentTodo, setCurrentTodo] = useState(null);

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState([]);

  const navigate = useNavigate();

   const goToInfo = (todo) => navigate(`/todo/${todo.id}`);

   const getTodos = async () => {
    try {
      const { data } = await axios.get(`${API}/api/to-dos`);
      setData(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

   const openAddModal = () => {
    setCurrentTodo(null);
    setName("");
    setDesc("");
    setFiles([]);
    setPreview([]);
    setModalMode("add");
    setIsModalOpen(true);
  };

  const openEditModal = (todo) => {
    setCurrentTodo(todo);
    setName(todo.name);
    setDesc(todo.description);
    setFiles([]);
    setPreview([]);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentTodo(null);
    setName("");
    setDesc("");
    setFiles([]);
    setPreview([]);
    setModalMode(null);
  };

   const handleFilesChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    setFiles(selectedFiles);

    const promises = selectedFiles.map(file => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then(images => setPreview(images));
  };

   const saveTodo = async () => {
  try {
    if (modalMode === "add") {
      const formData = new FormData();
      formData.append("Name", name);
      formData.append("Description", desc);
      files.forEach(file => formData.append("Images", file));
      await axios.post(`${API}/api/to-dos`, formData);
    } else if (modalMode === "edit") {
      // Отправляем только JSON без файлов
      await axios.put(`${API}/api/to-dos`, {
        id: currentTodo.id,
        Name: name,
        Description: desc
      });
    }

    closeModal();
    getTodos();
  } catch (error) {
    console.log(error);
    alert("Failed to save todo");
  }
};


   const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API}/api/to-dos/?id=${id}`);
      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

   const addImage = async (todoId, filesList) => {
    try {
      const formData = new FormData();
      Array.from(filesList).forEach(file => formData.append("Images", file));
      await axios.post(`${API}/api/to-dos/${todoId}/images`, formData);
      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

   const deleteImage = async (imageId) => {
    try {
      await axios.delete(`${API}/api/to-dos/images/${imageId}`);
      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

   const toggleComplete = async (todo) => {
    try {
      const updatedTodo = { ...todo, isCompleted: !todo.isCompleted };
      await axios.put(`${API}/completed?id=${todo.id}`, updatedTodo);
      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-800 text-white p-6">
      <div className="max-w-5xl mx-auto">
         <div className="flex justify-end mb-10">
          <button
            onClick={openAddModal}
            className="px-6 py-3 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-xl font-bold text-white shadow-lg hover:scale-105 active:scale-95 transition-transform duration-300"
          >
            + Add Todo
          </button>
        </div>

         <div className="flex flex-col gap-8">
          {data.map((todo) => (
            <div
              key={todo.id}
              className="bg-slate-800/70 border border-sky-700 rounded-2xl shadow-lg p-6 hover:shadow-sky-500/40 hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                 {todo.images && todo.images.length > 0 ? (
                  <div className="relative group">
                    <img
                      src={`${API}/images/${todo.images[0].imageName}`}
                      alt={todo.name}
                      className="w-36 h-36 rounded-2xl object-cover ring-2 ring-sky-400 shadow-md"
                    />
                    <button
                      onClick={() => deleteImage(todo.images[0].id)}
                      className="absolute top-1 right-1 bg-rose-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div className="w-36 h-36 flex items-center justify-center bg-slate-700 text-sky-400 rounded-2xl border border-sky-600">
                    No image
                  </div>
                )}

                 <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">
                    {todo.name}
                  </h2>
                  <p className="text-gray-300 text-base mt-2 leading-relaxed">{todo.description}</p>
                </div>
              </div>

               <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 mt-8">
                <label className="px-5 py-2.5 bg-gradient-to-r from-sky-500 to-sky-400 text-white rounded-lg cursor-pointer font-medium shadow-md hover:scale-105 active:scale-95 transition">
                  Add Image
                  <input
                    type="file"
                    multiple
                    hidden
                    onChange={(e) => addImage(todo.id, e.target.files)}
                  />
                </label>

                <button
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-lg shadow-md font-medium hover:scale-105 active:scale-95 transition"
                  onClick={() => goToInfo(todo)}
                >
                  Info
                </button>

                <button
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg shadow-md font-medium hover:scale-105 active:scale-95 transition"
                  onClick={() => openEditModal(todo)}
                >
                  Edit
                </button>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={todo.isCompleted}
                    onChange={() => toggleComplete(todo)}
                    className="w-5 h-5 accent-emerald-400"
                  />
                  {todo.isCompleted ? (
                    <span className="bg-emerald-500/80 px-3 py-1 rounded-lg text-sm font-semibold shadow-sm">
                      Active
                    </span>
                  ) : (
                    <span className="bg-red-500/80 px-3 py-1 rounded-lg text-sm font-semibold shadow-sm">
                      Inactive
                    </span>
                  )}
                </div>

                <button
                  className="px-5 py-2.5 bg-gradient-to-r from-rose-500 to-red-500 rounded-lg shadow-md font-medium hover:scale-105 active:scale-95 transition"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>

               {todo.images && todo.images.length > 1 && (
                <div className="mt-6 flex gap-3 flex-wrap justify-center md:justify-start">
                  {todo.images.slice(1).map((img) => (
                    <div key={img.id} className="relative group">
                      <img
                        src={`${API}/images/${img.imageName}`}
                        alt={todo.name}
                        className="w-28 h-28 rounded-xl object-cover border border-sky-600 shadow-md group-hover:scale-110 transition-transform duration-300"
                      />
                      <button
                        onClick={() => deleteImage(img.id)}
                        className="absolute top-1 right-1 bg-rose-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

       {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-slate-800 text-white p-8 rounded-2xl shadow-2xl w-[90%] max-w-md border border-sky-700">
            <h3 className="text-2xl font-bold text-sky-300 mb-4">
              {modalMode === "edit" ? "Edit Todo" : "Add New Todo"}
            </h3>

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-700 border border-sky-600 rounded-md p-3 mb-3 text-white focus:ring-2 focus:ring-sky-400 outline-none"
            />
            <input
              type="text"
              placeholder="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full bg-slate-700 border border-sky-600 rounded-md p-3 mb-3 text-white focus:ring-2 focus:ring-sky-400 outline-none"
            />

            {modalMode === "add" && (
              <>
                <input
                  type="file"
                  multiple
                  onChange={handleFilesChange}
                  className="block w-full mb-3 text-sm text-gray-300"
                />
                <div className="flex gap-3 mt-3 flex-wrap">
                  {preview.map((src, i) => (
                    <div key={i} className="relative">
                      <img
                        src={src}
                        alt={`preview-${i}`}
                        className="w-24 h-24 rounded-lg object-cover border border-sky-700"
                      />
                      <button
                        onClick={() => {
                          const newFiles = [...files];
                          const newPreview = [...preview];
                          newFiles.splice(i, 1);
                          newPreview.splice(i, 1);
                          setFiles(newFiles);
                          setPreview(newPreview);
                        }}
                        className="absolute -top-2 -right-2 bg-rose-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-rose-700 transition"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeModal}
                className="px-4 py-2 rounded-md bg-slate-700 hover:bg-slate-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={saveTodo}
                className="px-4 py-2 rounded-md bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-semibold hover:scale-105 transition"
              >
                {modalMode === "edit" ? "Save" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
