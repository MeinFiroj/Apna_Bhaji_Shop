import React from "react";

const Settings = () => {
  return (
    <section className="page">
      <h2>Settings</h2>
      <div className="mt-5 text-(--text-clr) flex flex-col items-start gap-2">
        <h3 className="text-xl font-medium bg-(--accent-clr) w-full py-1 px-2 md:py-2 md:px-4 mb-2">Apna Bhaji Shop</h3>
        <p><span className="font-medium">Address : </span> Vallabh Nagar, Pimpri-Chinchwad, Pune, Maharashtra, 411018</p>
        <p>
          <span className="font-medium">Phone :</span> +91 8767221429
        </p>
        <p>
          <span className="font-medium">Email :</span> firojs2108@gmail.com
        </p>
        <p>
          <span className="font-medium">Hours : </span>
          Every Day <span className="font-medium">8 AM to 1 PM</span>
        </p>
        {/* <button>Save</button> */}
      </div>
    </section>
  );
};

export default Settings;
