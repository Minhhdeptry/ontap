import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import Joi from "joi";
import { joiResolver } from "@hookform/resolvers/joi";
import { useEffect } from "react";

type FormValues = {
  title: string;
  price: number;
  category: string;
  year: number;
};

const validate = Joi.object({
  title: Joi.string().required().messages({}),
  price: Joi.number().required().messages({}),
  category: Joi.string().required().messages({}),
  year: Joi.number().required().messages({}),
});

function AddPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: joiResolver(validate),
  });

  useEffect(() => {
    if (!id) return;
    const getById = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/courses/${id}`);
        console.log(data);

        // reset(data);
        const {id: _, ...formData } = data;
        // console.log(formData);
        
        reset(formData);
      } catch (error) {
        console.log(error);
        toast.error("Thất bại" + (error as AxiosError).message);
      }
    };
    getById();
  }, [id, reset]);

  const onSubmit = async (values: FormValues) => {
    if (id) {
      await axios.put(`http://localhost:3000/courses/${id}`, values);
      toast.success("Cập nhật thành công");
    } else {
      await axios.post(`http://localhost:3000/courses`, values);
      toast.success("Thêm mới thành công");
    }

    nav("/");
  };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Thêm mới</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Text input */}
        <div>
          <label htmlFor="title" className="block font-medium mb-1">
            Title
          </label>
          <input
            {...register("title")}
            type="text"
            id="title"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.title && (
            <span className="text-red-500">{errors.title.message}</span>
          )}
        </div>

        {/* Text input */}
        <div>
          <label htmlFor="price" className="block font-medium mb-1">
            Price
          </label>
          <input
            {...register("price", { valueAsNumber: true })}
            type="number"
            id="price"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.price && (
            <span className="text-red-500">{errors.price.message}</span>
          )}
        </div>

        {/* Select */}
        <div>
          <label htmlFor="category" className="block font-medium mb-1">
            Category
          </label>
          <select
            {...register("category")}
            id="category"
            className="w-full border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="JavaScript">JavaScript</option>
            <option value="TypeScript">TypeScript</option>
          </select>
          {errors.category && (
            <span className="text-red-500">{errors.category.message}</span>
          )}
        </div>

        {/* Text input */}
        <div>
          <label htmlFor="year" className="block font-medium mb-1">
            Year
          </label>
          <input
            {...register("year", { valueAsNumber: true })}
            type="number"
            id="year"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.year && (
            <span className="text-red-500">{errors.year.message}</span>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddPage;
