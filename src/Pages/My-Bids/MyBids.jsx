import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../Auth/AuthContext";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = use(AuthContext);
  const [bids, setBids] = useState([]);
  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/bids?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          console.log("my all bids here", data);
          setBids(data);
        });
    }
  }, [user?.email]);
  const handleDeleteBids = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            // console.log('delete data',data)
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your bid has been deleted.",
                icon: "success",
              });
              const filterredBids = bids.filter((bid) => bid._id !== _id);
              setBids(filterredBids);
            }
          });
        // Swal.fire({
        // //   title: "Deleted!",
        // //   text: "Your file has been deleted.",
        // //   icon: "success"
        // });
      }
    });
  };
  return (
    <div>
      my bids :{bids.length}
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>SL No</th>
              <th>Buyer name</th>
              <th>seller</th>

              <th>bid price</th>
              <th>status</th>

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
                <td>{bid.status}</td>
                <th>
                  <button
                    onClick={() => handleDeleteBids(bid._id)}
                    className="btn btn-ghost btn-xs"
                  >
                    Remove Bids
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;
