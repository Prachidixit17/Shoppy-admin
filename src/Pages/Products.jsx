import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/Dashboardlayout'
import { IoMdAdd, IoMdClose } from "react-icons/io";
import { FaCloudUploadAlt } from "react-icons/fa";
import './CSS/Products.css'

const Products = () => {

  const [showModal, setShowModal] = useState(false)
  const [categories, setCategories] = useState([])

  const [formData, setFormData] = useState({
    productName: '',
    productDescription: '',
    productPrice: '',
    category: '',
    images: []
  })

  // Fetch Categories From API
  const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/category/get-all',{
          headers: {
            'Authorization': localStorage.getItem('token')
          }
        })
        setCategories(res.data.category || res.data)
      } catch (error) {
        console.log(error)
      }
    }

  useEffect(() => {
    fetchCategories()
  }, [])

  // Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  // Handle Multiple Images
  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      images: Array.from(e.target.files)
    })
  }

  // Add Product
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const data = new FormData();
    data.append("productName", formData.productName);
    data.append("productDescription", formData.productDescription);
    data.append("productPrice", formData.productPrice);
    data.append("productCategory", formData.category);

    formData.images.forEach((img) => {
      data.append("productImage", img);
    });

    const res = await axios.post(
      "http://localhost:4000/api/product/add",
      data,
      {
        headers: {
          'Authorization': localStorage.getItem("token"),
        },
      }
    );

    console.log("Saved to MongoDB:", res.data);

    // Reset form and close modal only after a successful save
    setFormData({
      productName: "",
      productDescription: "",
      productPrice: "",
      category: "",
      images: [],
    });
    setShowModal(false);
  } catch (error) {
    console.error("Error saving product:", error.response?.data || error.message);
  }
};

  return (
    <>
    <DashboardLayout>

      <div className="products-page">

        {/* Header */}
        <div className="products-header">
          <div>
            <h2>All Products</h2>
            <p>Manage and organize your products</p>
          </div>

          <button
            className="add-product-btn"
            onClick={() => setShowModal(true)}
          >
            <IoMdAdd /> Add Product
          </button>
        </div>

        {/* Product Modal */}
        {showModal && (
          <div
            className="product-modal-overlay"
            onClick={() => setShowModal(false)}
          >

            <div
              className="product-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="product-modal-header">
                <div>
                  <h2>Add New Product</h2>
                  <p>Enter product details below</p>
                </div>

                <button
                  className="close-modal-btn"
                  onClick={() => setShowModal(false)}
                >
                  <IoMdClose />
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                {/* Product Name */}
                <div className="product-form-group">
                  <label>Product Name</label>
                  <input
                    type="text"
                    name="productName"
                    placeholder="Enter product name"
                    value={formData.productName}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Description */}
                <div className="product-form-group">
                  <label>Product Description</label>
                  <textarea
                    name="productDescription"
                    placeholder="Enter product description"
                    value={formData.productDescription}
                    onChange={handleChange}
                    rows="3"
                    required
                  />
                </div>

                {/* Price and Category */}
                <div className="product-form-row">

                  <div className="product-form-group">
                    <label>Product Price (₹)</label>
                    <input
                      type="number"
                      name="productPrice"
                      placeholder="Enter price"
                      value={formData.productPrice}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>

                  <div className="product-form-group">
                    <label>Category</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Category</option>

                      {categories.map((cat) => (
                        <option
                          key={cat._id}
                          value={cat._id}
                        >
                          {cat.categoryName}
                        </option>
                      ))}

                    </select>
                  </div>

                </div>

                {/* Multiple Images */}
                <div className="product-form-group">
                  <label>Product Images</label>

                  <label className="image-upload-box">
                    <FaCloudUploadAlt />

                    <span>Click to upload images</span>
                    <small>Upload multiple product images</small>

                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                    />
                  </label>

                  {formData.images.length > 0 && (
                    <p className="selected-images">
                      {formData.images.length} images selected
                    </p>
                  )}

                </div>

                {/* Submit */}
                <div className="product-modal-footer">

                  <button
                    type="button"
                    className="cancel-product-btn"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="save-product-btn"
                  >
                    <IoMdAdd /> Add Product
                  </button>

                </div>

              </form>

            </div>

          </div>
        )}

      </div>

    </DashboardLayout>
    </>
  )
}

export default Products
