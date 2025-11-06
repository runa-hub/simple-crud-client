import React from "react";
const handleCreatbook = (event) => {
  event.preventDefault();
};
const CreatBook = () => {
  return (
    <div class="max-w-md mx-auto mt-10 bg-white p-6 shadow-lg rounded-xl">
      <h2 class="text-2xl font-bold text-center mb-5">Add Books</h2>

      <form onSubmit={handleCreatbook}>
        <label class="block mb-2 font-medium">Book Name</label>
        <input
          type="text"
          name="name"
          class="w-full p-2 border rounded-lg mb-4"
          placeholder="Enter product name"
          required
        />

        <label class="block mb-2 font-medium">Price</label>
        <input
          type="number"
          name="price"
          class="w-full p-2 border rounded-lg mb-4"
          placeholder="Enter price"
          required
        />

        <label class="block mb-2 font-medium">Image URL</label>
        <input
          type="text"
          name="photoURL"
          class="w-full p-2 border rounded-lg mb-4"
          placeholder="Enter image link"
          required
        />

        <label class="block mb-2 font-medium">Category</label>
        <select class="w-full p-2 border rounded-lg mb-4" required>
          <option value="">Select category</option>
          <option value="electronics">History</option>
          <option value="fashion">Goyenda</option>
          <option value="books">Himu</option>
          <option value="home">Book</option>
        </select>

        <label class="block mb-2 font-medium">Description</label>
        <textarea
          rows="3"
          class="w-full p-2 border rounded-lg mb-4"
          placeholder="Write product description"
          required
        ></textarea>

        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Creat A Book
        </button>
      </form>
    </div>
  );
};

export default CreatBook;
