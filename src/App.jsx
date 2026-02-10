import { useEffect, useState } from 'react'
import ProductList from './components/ProductList' // ไม่แน่ใจว่าใช้ไฟล์ไหน ถ้าไม่มีให้ลบออก
import Productitem from './components/ProductItem' // เช็คชื่อไฟล์ดีๆ นะครับ (Item หรือ item)
import Button from './components/button'

export default function App() { 
  // 1. State สำหรับแสดงผล (เปลี่ยนไปตามการ Filter)
  const [Products, setProducts] = useState([])
  
  // 2. State สำหรับเก็บข้อมูลตั้งต้น (Master Data - ห้ามแก้ตัวนี้)
  const [btn, setbtn] = useState([])

  const [category, setcategory] = useState("Show all")

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => { 
          setProducts(data)
          setbtn(data) 
      });
  }, [])

  // สร้าง list หมวดหมู่
  const list = [...new Set(btn.map(el => (el.category))), "Show all"]

  // ฟังก์ชัน Filter
  function Button01(cat) {
    setcategory(cat)
    if (cat === "Show all") {
      setProducts(btn); // คืนค่าทั้งหมดจากตัวสำรอง (btn)
    } else {
      const click = btn.filter(el => el.category === cat);
      console.log(click);
      setProducts(click); // อัปเดตหน้าจอด้วยของที่กรองแล้ว
    }
  } 

  // --- ส่วนแสดงผล (Return) ต้องอยู่ "ก่อน" ปีกกาปิดตัวสุดท้าย ---
  return (
    <div className="p-4"> 
      <h1 className='bg-blue-300 text-5xl flex justify-center border-2'>Product Fetch & Filter</h1>
      <h3>Current Category : {category}, Amount:{Products.length}</h3>
      <hr className="my-4"/>
      
      {/* โซนปุ่ม Filter */}
      <div className="flex gap-2 mb-4 justify-center text-2xl ">
        {list.map((cat, index) => (
            // พี่เติม key={index} ให้ เพื่อไม่ให้ React บ่น warning
            <Button key={index} cat={cat} Button01={Button01} />
        ))}
      </div>

      {/* โซนแสดงสินค้า */}
      <div className="grid grid-cols-2 md:grid-cols-4 ">
        {Products.map((el) => (
            // พี่เติม key={el.id} ให้ อันนี้สำคัญมาก เวลาลบ/กรองข้อมูลจะได้ไม่เพี้ยน
            <Productitem key={el.id} el={el} />
        ))}
      </div>

    </div>
  )
} // <--- ปีกกาปิด App ตัวจริงต้องอยู่ท้ายสุดตรงนี้!