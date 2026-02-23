import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
type FormValues = {
  id: number;
  title: string;
  price: number;
  category: string;
  year: number;
};

function ListPage() {
  const [courses, setCourses] = useState<FormValues[]>([]);

  useEffect(() => {
    try {
      const getAll = async () => {
        const { data } = await axios.get("http://localhost:3000/courses");
        setCourses(data);
      };
      getAll();
    } catch (error) {
      console.log(error);
      toast.error("Thất bại" + (error as AxiosError).message);
    }
  }, []);

  const handleDelete = async (id: number) => {
    if (!id) return;
    if (window.confirm("Bạn có chắc chắn muốn xóa không?")) {
      await axios.delete(`http://localhost:3000/courses/${id}`);
      toast.success("Xóa thành công");

      setCourses((prev) => prev.filter((item) => item.id != id));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">ID</th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Title
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Price
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Category
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Year
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {courses.map((item) => (
              <tr className="hover:bg-gray-50" key={item.id}>
                <td className="px-4 py-2 border border-gray-300">{item.id}</td>
                <td className="px-4 py-2 border border-gray-300">
                  {item.title}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {item.price}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {item.category}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {item.year}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <Link to={`/edit/${item.id}`} className="bg-yellow-600 text-white px-3 py-1 rounded">Sửa</Link>
                  <button
                    onClick={() => {
                      handleDelete(item.id);
                    }}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListPage;
