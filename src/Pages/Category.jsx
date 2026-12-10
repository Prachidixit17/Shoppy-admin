import React, { useEffect, useState } from 'react'
import './CSS/Category.css'
import { IoAdd, IoClose } from "react-icons/io5";
import axios from 'axios';
import DashboardLayout from '../Components/Dashboardlayout';

const Category = () => {

  const [showModal, setShowModal] = useState(false)
  const [categoryName, setCategoryName] = useState('')
  const [image,setImage]=useState(null)

  const [category,setCategory]=useState([])

  const formData = new FormData
  formData.append('categoryName',categoryName)
  formData.append('image',image)


  const handleAddCategory = async(e) => {
    e.preventDefault()

    try{
        const res = await axios.post('http://localhost:4000/api/category/add',formData,{
            headers:{
                "Authorization":localStorage.getItem('token')
            }
        })

    }catch(error){
        console.log(error)
    }

    if (!categoryName.trim()) {
      alert("Please enter category name")
      return
    }

    console.log("Category Name:", categoryName)

    setCategoryName('')
    setShowModal(false)
  }

  const fetchCategory = async()=>{
    try{
      const res = await axios.get('http://localhost:4000/api/category/get-all',{
        headers:{
        'Authorization':localStorage.getItem('token')
        }
      })
      console.log(res)
      setCategory(res.data.category)

    }catch(error){
      console.log(error)
    }
  }
  useEffect(()=>{
    if(!localStorage.getItem('token')){
      window.location.href='/'
    }else{
      fetchCategory()
    }
  },[])

  return (
    <>
    <DashboardLayout>
    
    <div className="category-page">

      {/* Header */}
      <div className="category-header">

        <div>
          <h2>All Categories</h2>
          <p>Manage and organize your categories</p>
        </div>

        <button
          className="add-category-btn"
          onClick={() => setShowModal(true)}
        >
          <IoAdd />
          Add Category
        </button>

      </div>

      {/* Modal */}
      {showModal && (
        <div className="category-modal-overlay">

          <div className="category-modal">

            {/* Modal Header */}
            <div className="modal-header">

              <div>
                <h3>Add Category</h3>
                <p>Create a new category</p>
              </div>

              <button
                className="modal-close-btn"
                onClick={() => setShowModal(false)}
              >
                <IoClose />
              </button>

            </div>

            {/* Modal Form */}
            <form onSubmit={handleAddCategory}>

              <div className="form-group">
                <label>Category Name</label>

                <input
                  type="text"
                  placeholder="Enter category name"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                />

                <input
                  type="file"
                  placeholder="Enter category name"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              {/* Modal Footer */}
              <div className="modal-footer">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="modal-add-btn">
                  <IoAdd />
                  Add Category
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      
<div className="category-table-container">
  <table className="category-table">

    <thead>
      <tr>
        <th>Sr No.</th>
        <th>Category Name</th>
        <th>Category Image</th>
        <th colSpan={2}>Action</th>
      </tr>
    </thead>

    <tbody>
      {category.map((data, i) => (
        <tr key={i}>
          <td>{i + 1}</td>
          <td>{data.categoryName}</td>
          <td>
            <img src={data.image} alt={data.categoryName} />
          </td>
          <td>
            <button>Edit</button>
            <button>Delete</button>
          </td>
        </tr>
      ))}
    </tbody>

  </table>
</div>

    </div>
    </DashboardLayout>
    </>
  )
}

export default Category
