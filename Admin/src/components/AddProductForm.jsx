import { useForm } from "react-hook-form";

const AddProductForm = ({ isActive, setIsActive }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const addProduct = (data) => {
    
    console.log(data)
  };

  return (
    <div
      className={`${isActive ? "block" : "hidden"} h-[70vh] w-[50vw] bg-red-200 fixed top-1/2 left-1/2 translate-[-50%]`}
    >
      <form onSubmit={handleSubmit(addProduct)}>
        <div>
          <input type="text" {...register("name", { required: true })} />
          {errors.name && <span className="block text-sm text-orange-500">This field is required</span>}
        </div>
      <button onClick={() => setIsActive(false)} type="button">Cancel</button>
      <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AddProductForm;
