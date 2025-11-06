import React, { use, useEffect, useRef, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../../../Auth/AuthContext";
import Swal from "sweetalert2";

const BookDetails = () => {
  const book = useLoaderData();
  const { _id } = book;
  const { user } = use(AuthContext);

  const bidModalRef = useRef(null);
  const [bids, setBids] = useState([]);
  const handleModalOpen = () => {
    bidModalRef.current.showModal();
  };
  const handleBidmodal = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const bid = event.target.bid.value;
    const number = event.target.number.value;
    console.log(name, email, bid, number, _id);
    const newBid = {
      book_id: _id,

      bidder_name: name,

      bidder_email: email,
      bidder_image: user?.photoURL,
      bid_amount: bid,

      bidder_contact: number,
      status: "panding",
    };
    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your bids has been placed",
            showConfirmButton: false,
            timer: 1500,
          });
          // add the new bid to the state //
          newBid._id = data.insertedId;
          const newBids = [...bids, newBid];
          setBids(newBids);
        }
      });
  };
  useEffect(() => {
    fetch(`http://localhost:3000/books/bids/${_id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("bids product", data);
        setBids(data);
      });
  }, [_id]);
  return (
    <div>
      {/* //BookDetails */}
      <div>
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-md rounded-2xl">
          {book.image && (
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-96 object-cover rounded-xl mb-6"
            />
          )}
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {book.title}
          </h1>
          {book.author && (
            <p className="text-lg text-gray-700 mb-2">
              <strong>Author:</strong> {book.author}
            </p>
          )}
          <p className="text-lg text-gray-700 mb-2">
            <strong>Price:</strong> ${book.price_min}
          </p>
          {book.description && (
            <p className="text-gray-600 mt-4">{book.description}</p>
          )}

          <Link
            to="/books"
            className="inline-block mt-6 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            back to book
          </Link>
          <button onClick={handleModalOpen} className="btn ">
            {" "}
            I Want Buy this book
          </button>
        </div>
      </div>
      {/* biid */}
      <div>
        {/* Open the modal using document.getElementById('ID').showModal() method */}

        <dialog
          ref={bidModalRef}
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <p className="py-4">give seller your offer price</p>

            <div className="modal-action">
              <form onSubmit={handleBidmodal} className="w-full">
                <fieldset className="fieldset">
                  <label className="label">Buyer name</label>
                  <input
                    type="text"
                    name="name"
                    className="input"
                    readOnly
                    defaultValue={user?.displayName}
                  />
                  <label className="label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="input"
                    readOnly
                    defaultValue={user?.email}
                  />
                  {/* <label className="label">Img URl</label>
          <input type="text" className="input" defaultValue={}/> */}
                  <label className="label">Bid</label>
                  <input
                    type="text"
                    name="bid"
                    className="input"
                    placeholder="Price"
                  />
                  <label className="label">Contact Info</label>
                  <input
                    type="number"
                    name="number"
                    className="input"
                    placeholder="Contact Info"
                  />

                  <button className="btn btn-neutral mt-4">submit Bid</button>
                </fieldset>
              </form>
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn">Cancel</button>
              </form>
            </div>
          </div>
        </dialog>
      </div>
      <div>
        <h1>Bids Product:{bids.length}</h1>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL No</th>
                <th>Buyer name</th>
                <th>Buyer email</th>

                <th>bid price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}

              {bids.map((bid, index) => (
                <tr>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.bidder_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.bidder_email}</td>
                  <td>{bid.bid_amount}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
